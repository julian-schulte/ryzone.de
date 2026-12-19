import { useEffect, useMemo, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { LEGAL_CONFIG, decodeProtectedText } from '../config/legal';
import './LegalDialog.css';

export type LegalDocType = 'impressum' | 'datenschutz' | null;

interface LegalDialogProps {
  docType: LegalDocType;
  onClose: () => void;
  onSwitchDoc?: (doc: Exclude<LegalDocType, null>) => void;
}

interface ProtectedAddressCanvasProps {
  encoded: string;
  inline?: boolean;
  ariaLabel: string;
}

function ProtectedAddressCanvas({
  encoded,
  inline = false,
  ariaLabel,
}: ProtectedAddressCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const draw = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;

      let lines: string[] = [];
      try {
        const parsed = JSON.parse(decodeProtectedText(encoded));
        if (Array.isArray(parsed)) {
          lines = parsed.filter((l): l is string => typeof l === 'string' && l.length > 0);
        }
      } catch {
        return;
      }
      if (!lines.length) return;

      const styles = window.getComputedStyle(document.documentElement);
      const primaryInk = styles.getPropertyValue('--ry-ink-primary').trim() || '#ffffff';
      const secondaryInk = styles.getPropertyValue('--ry-ink-secondary').trim() || '#c4cac4';
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const fontSize = 13.5;
      const lineHeight = 22;
      const fontFamily = '"Inter", system-ui, -apple-system, sans-serif';
      const boldFont = `600 ${fontSize}px ${fontFamily}`;
      const normalFont = `400 ${fontSize}px ${fontFamily}`;

      const renderLines = inline ? [lines.join(', ')] : lines;

      let maxWidth = 220;
      renderLines.forEach((line, idx) => {
        ctx.font = !inline && idx === 0 ? boldFont : normalFont;
        const measured = Math.ceil(ctx.measureText(line).width) + 6;
        if (measured > maxWidth) maxWidth = measured;
      });

      const cssWidth = Math.min(maxWidth, 680);
      const cssHeight = renderLines.length * lineHeight + 2;
      const dpr = Math.min(window.devicePixelRatio || 1, 3);

      canvas.style.width = `${cssWidth}px`;
      canvas.style.height = `${cssHeight}px`;
      canvas.width = Math.ceil(cssWidth * dpr);
      canvas.height = Math.ceil(cssHeight * dpr);

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, cssWidth, cssHeight);
      ctx.textBaseline = 'middle';

      renderLines.forEach((line, idx) => {
        ctx.font = !inline && idx === 0 ? boldFont : normalFont;
        ctx.fillStyle = !inline && idx === 0 ? primaryInk : secondaryInk;
        ctx.fillText(line, 0, idx * lineHeight + lineHeight / 2);
      });
    };

    draw();
    if ('fonts' in document) {
      document.fonts.ready.then(draw).catch(() => {});
    }
  }, [encoded, inline]);

  return (
    <canvas
      ref={canvasRef}
      className="legal-protected-canvas"
      role="img"
      aria-label={ariaLabel}
    />
  );
}

interface ProtectedEmailButtonProps {
  encoded: string;
  label: string;
  variant?: 'pill' | 'inline';
}

function ProtectedEmailButton({
  encoded,
  label,
  variant = 'pill',
}: ProtectedEmailButtonProps) {
  const [revealed, setRevealed] = useState<string | null>(null);

  if (revealed) {
    return (
      <a href={`mailto:${revealed}`} className="legal-revealed-email">
        {revealed}
      </a>
    );
  }

  return (
    <button
      type="button"
      className={variant === 'inline' ? 'legal-reveal-inline' : 'legal-reveal-btn'}
      onClick={() => {
        const decoded = decodeProtectedText(encoded);
        if (decoded) setRevealed(decoded);
      }}
    >
      {label}
    </button>
  );
}

export function LegalDialog({ docType, onClose, onSwitchDoc }: LegalDialogProps) {
  const { t, i18n } = useTranslation();
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const bodyRef = useRef<HTMLDivElement | null>(null);

  const isEn = (i18n.resolvedLanguage || i18n.language || 'de')
    .toLowerCase()
    .startsWith('en');
  const [lang, setLang] = useState<'de' | 'en'>(isEn ? 'en' : 'de');

  useEffect(() => {
    setLang(isEn ? 'en' : 'de');
  }, [isEn, docType]);

  useEffect(() => {
    if (!docType) return;
    closeBtnRef.current?.focus();
    if (bodyRef.current) bodyRef.current.scrollTop = 0;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [docType, onClose]);

  const authorityText = useMemo(() => {
    return decodeProtectedText(
      lang === 'en' ? LEGAL_CONFIG.encodedAuthorityEn : LEGAL_CONFIG.encodedAuthorityDe,
    );
  }, [lang]);

  if (!docType) return null;

  const isImpressum = docType === 'impressum';
  const encodedAddress =
    lang === 'en' ? LEGAL_CONFIG.encodedAddressEn : LEGAL_CONFIG.encodedAddressDe;

  return (
    <div
      className="legal-backdrop"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="legal-dialog-title"
        className="legal-dialog glass-panel"
      >
        <div className="legal-dialog-head">
          <div className="legal-dialog-head-left">
            <h2 id="legal-dialog-title" className="display-heading legal-dialog-title">
              {isImpressum
                ? lang === 'en'
                  ? 'IMPRINT'
                  : 'IMPRESSUM'
                : lang === 'en'
                  ? 'PRIVACY POLICY'
                  : 'DATENSCHUTZ'}
            </h2>
            <span className="legal-dialog-meta">
              {isImpressum
                ? '§ 5 DDG · § 18 Abs. 2 MStV · § 36 VSBG'
                : 'DSGVO / GDPR · TDDDG · IONOS SE'}
            </span>
          </div>

          <div className="legal-dialog-head-actions">
            <div
              className="legal-lang-switch"
              role="group"
              aria-label={t('spracheWahlen', 'Sprache wählen')}
            >
              <button
                type="button"
                className={`legal-lang-btn${lang === 'de' ? ' is-active' : ''}`}
                aria-pressed={lang === 'de'}
                onClick={() => setLang('de')}
              >
                DE
              </button>
              <button
                type="button"
                className={`legal-lang-btn${lang === 'en' ? ' is-active' : ''}`}
                aria-pressed={lang === 'en'}
                onClick={() => setLang('en')}
              >
                EN
              </button>
            </div>

            <button
              ref={closeBtnRef}
              type="button"
              className="legal-close-btn"
              aria-label={t('dialogSchlieen', 'Dialog schließen')}
              onClick={onClose}
            >
              <X size={18} strokeWidth={2} />
            </button>
          </div>
        </div>

        <div ref={bodyRef} className="legal-dialog-body" lang={lang}>
          {isImpressum ? (
            lang === 'de' ? (
              <>
                <section className="legal-card">
                  <div className="legal-card-header">
                    <h3 className="display-heading legal-section-title">Angaben gemäß § 5 DDG</h3>
                    <span className="legal-badge">§ 5 DDG</span>
                  </div>

                  <div className="legal-grid-2">
                    <div className="legal-subbox">
                      <span className="legal-subbox-label">Diensteanbieter</span>
                      <ProtectedAddressCanvas
                        encoded={encodedAddress}
                        ariaLabel="Anschrift des Diensteanbieters (gegen automatisiertes Auslesen geschützt)"
                      />
                    </div>

                    <div className="legal-subbox">
                      <span className="legal-subbox-label">Kontakt</span>
                      <p className="legal-inline-row">
                        <strong>E-Mail:</strong>
                        <ProtectedEmailButton
                          encoded={LEGAL_CONFIG.encodedEmail}
                          label="E-Mail-Adresse anzeigen"
                        />
                      </p>
                      <p>
                        <strong>Website:</strong>{' '}
                        <a
                          href={LEGAL_CONFIG.hostUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="legal-link"
                        >
                          {LEGAL_CONFIG.hostDomain}
                        </a>
                      </p>
                    </div>
                  </div>

                  <div className="legal-subbox">
                    <span className="legal-subbox-label">
                      Redaktionell verantwortlich gemäß § 18 Abs. 2 MStV
                    </span>
                    <ProtectedAddressCanvas
                      encoded={encodedAddress}
                      inline
                      ariaLabel="Angaben zum Verantwortlichen (gegen automatisiertes Auslesen geschützt)"
                    />
                  </div>
                </section>

                <div className="legal-grid-2">
                  <section className="legal-card">
                    <h3 className="display-heading legal-section-title">Haftung für Inhalte</h3>
                    <p>
                      Als Diensteanbieter sind wir für eigene Inhalte auf diesen Seiten nach den
                      allgemeinen Gesetzen verantwortlich. Wir sind jedoch nicht verpflichtet,
                      übermittelte oder gespeicherte fremde Informationen zu überwachen oder nach
                      Umständen zu forschen, die auf eine rechtswidrige Tätigkeit hinweisen.
                      Verpflichtungen zur Entfernung oder Sperrung der Nutzung von Informationen
                      nach den allgemeinen Gesetzen bleiben hiervon unberührt; eine diesbezügliche
                      Haftung ist jedoch erst ab dem Zeitpunkt der Kenntnis einer konkreten
                      Rechtsverletzung möglich.
                    </p>
                  </section>

                  <section className="legal-card">
                    <h3 className="display-heading legal-section-title">Haftung für Links</h3>
                    <p>
                      Unser Angebot enthält Links zu externen Websites Dritter (insbesondere zu
                      GitHub-Repositories und verlinkten Projekt- und Plattformseiten), auf deren
                      Inhalte wir keinen Einfluss haben. Deshalb können wir für diese fremden
                      Inhalte auch keine Gewähr übernehmen. Für die Inhalte der verlinkten Seiten
                      ist stets der jeweilige Anbieter oder Betreiber der Seiten verantwortlich. Bei
                      Bekanntwerden von Rechtsverletzungen werden wir derartige Links umgehend
                      entfernen.
                    </p>
                  </section>
                </div>

                <section className="legal-card">
                  <h3 className="display-heading legal-section-title">
                    Urheberrecht &amp; Verbraucherstreitbeilegung
                  </h3>
                  <p>
                    Die durch den Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten
                    unterliegen dem deutschen Urheberrecht. Beiträge Dritter sind als solche
                    gekennzeichnet.
                  </p>
                  <p>
                    <strong>Verbraucherstreitbeilegung (§ 36 VSBG):</strong> Wir sind nicht bereit
                    oder verpflichtet, an Streitbeilegungsverfahren vor einer
                    Verbraucherschlichtungsstelle teilzunehmen.
                  </p>
                  {onSwitchDoc && (
                    <p className="legal-muted">
                      Informationen zur Verarbeitung personenbezogener Daten finden Sie in unserer{' '}
                      <button
                        type="button"
                        className="legal-switch-link"
                        onClick={() => onSwitchDoc('datenschutz')}
                      >
                        Datenschutzerklärung
                      </button>
                      .
                    </p>
                  )}
                </section>
              </>
            ) : (
              <>
                <section className="legal-card">
                  <div className="legal-card-header">
                    <h3 className="display-heading legal-section-title">
                      Information Pursuant to § 5 DDG
                    </h3>
                    <span className="legal-badge">§ 5 DDG</span>
                  </div>

                  <div className="legal-grid-2">
                    <div className="legal-subbox">
                      <span className="legal-subbox-label">Service Provider</span>
                      <ProtectedAddressCanvas
                        encoded={encodedAddress}
                        ariaLabel="Service provider address (protected against automated scraping)"
                      />
                    </div>

                    <div className="legal-subbox">
                      <span className="legal-subbox-label">Contact</span>
                      <p className="legal-inline-row">
                        <strong>Email:</strong>
                        <ProtectedEmailButton
                          encoded={LEGAL_CONFIG.encodedEmail}
                          label="Reveal email address"
                        />
                      </p>
                      <p>
                        <strong>Website:</strong>{' '}
                        <a
                          href={LEGAL_CONFIG.hostUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="legal-link"
                        >
                          {LEGAL_CONFIG.hostDomain}
                        </a>
                      </p>
                    </div>
                  </div>

                  <div className="legal-subbox">
                    <span className="legal-subbox-label">
                      Person Responsible for Content (§ 18 (2) MStV)
                    </span>
                    <ProtectedAddressCanvas
                      encoded={encodedAddress}
                      inline
                      ariaLabel="Responsible person details (protected against automated scraping)"
                    />
                  </div>
                </section>

                <div className="legal-grid-2">
                  <section className="legal-card">
                    <h3 className="display-heading legal-section-title">Liability for Content</h3>
                    <p>
                      As a service provider, we are responsible for our own content on these pages
                      in accordance with general statutory laws. However, we are not obligated to
                      monitor transmitted or stored third-party information or to investigate
                      circumstances indicating illegal activity. Obligations to remove or block the
                      use of information under general law remain unaffected; liability in this
                      respect is only possible from the time of knowledge of a specific
                      infringement.
                    </p>
                  </section>

                  <section className="legal-card">
                    <h3 className="display-heading legal-section-title">
                      Liability for External Links
                    </h3>
                    <p>
                      This website contains links to external third-party websites (including GitHub
                      repositories and external project pages) over whose content we have no
                      influence. Therefore, we cannot assume any liability for such external
                      content. The respective provider or operator of the linked pages is always
                      responsible for their content. Upon notification of legal violations, we will
                      remove affected links immediately.
                    </p>
                  </section>
                </div>

                <section className="legal-card">
                  <h3 className="display-heading legal-section-title">
                    Copyright &amp; Dispute Resolution
                  </h3>
                  <p>
                    The content and works created by the site operator on these pages are subject to
                    German copyright law. Third-party contributions are marked as such.
                  </p>
                  <p>
                    <strong>Consumer Dispute Resolution (§ 36 VSBG):</strong> We are neither willing
                    nor obligated to participate in dispute resolution proceedings before a consumer
                    arbitration board.
                  </p>
                  <p className="legal-muted">
                    {onSwitchDoc && (
                      <>
                        For information on how personal data is processed on this website, see our{' '}
                        <button
                          type="button"
                          className="legal-switch-link"
                          onClick={() => onSwitchDoc('datenschutz')}
                        >
                          Privacy Policy
                        </button>
                        .{' '}
                      </>
                    )}
                    In the event of any discrepancy between the English translation and the German
                    text, the German version shall prevail under German law.
                  </p>
                </section>
              </>
            )
          ) : lang === 'de' ? (
            <>
              <section className="legal-card">
                <div className="legal-card-header">
                  <h3 className="display-heading legal-section-title">
                    1. Verantwortlicher (Art. 4 Nr. 7 DSGVO)
                  </h3>
                  <span className="legal-badge">DSGVO / TDDDG</span>
                </div>
                <p>
                  Verantwortliche Stelle für die Datenverarbeitung auf dieser Website im Sinne der
                  Datenschutz-Grundverordnung (DSGVO) ist:
                </p>
                <div className="legal-subbox">
                  <ProtectedAddressCanvas
                    encoded={encodedAddress}
                    ariaLabel="Anschrift des Verantwortlichen (gegen automatisiertes Auslesen geschützt)"
                  />
                  <p className="legal-inline-row">
                    <span>E-Mail:</span>
                    <ProtectedEmailButton
                      encoded={LEGAL_CONFIG.encodedEmail}
                      label="E-Mail-Adresse anzeigen"
                    />
                  </p>
                  {onSwitchDoc && (
                    <p className="legal-muted">
                      Weitere Anbieterangaben finden Sie im{' '}
                      <button
                        type="button"
                        className="legal-switch-link"
                        onClick={() => onSwitchDoc('impressum')}
                      >
                        Impressum
                      </button>
                      .
                    </p>
                  )}
                </div>
              </section>

              <section className="legal-card">
                <h3 className="display-heading legal-section-title">
                  2. Hosting &amp; Server-Logfiles (IONOS SE)
                </h3>
                <p>
                  Diese Website wird bei der <strong>{LEGAL_CONFIG.hostProvider}</strong>,{' '}
                  {LEGAL_CONFIG.hostAddressDe}, gehostet. Beim Aufruf unserer Seiten erfasst und
                  speichert IONOS automatisch technische Server-Logfiles, die für die sichere
                  Auslieferung und Abwehr von Störungen oder Angriffen erforderlich sind (u. a.
                  IP-Adresse — im IONOS-Standard regelmäßig anonymisiert/gekürzt — Datum und Uhrzeit
                  des Abrufs, aufgerufene URL/Datei, HTTP-Statuscode, Referrer-URL,
                  Browsertyp/-version und Betriebssystem).
                </p>
                <p>
                  <strong>Rechtsgrundlage &amp; Auftragsverarbeitung:</strong> Die Verarbeitung
                  erfolgt auf Grundlage unseres berechtigten Interesses an einer sicheren, stabilen
                  und technisch fehlerfreien Bereitstellung der Website gemäß{' '}
                  <strong>Art. 6 Abs. 1 lit. f DSGVO</strong>. Die Einbindung erfolgt im Rahmen
                  eines Vertrags über Auftragsverarbeitung (AVV) gemäß{' '}
                  <strong>Art. 28 DSGVO</strong> mit der IONOS SE. Eine Zusammenführung dieser Daten
                  mit anderen Datenquellen erfolgt nicht; die Löschung erfolgt automatisch nach den
                  Aufbewahrungsfristen von IONOS.
                </p>
                <p className="legal-muted">
                  Datenschutzerklärung von IONOS:{' '}
                  <a
                    href={LEGAL_CONFIG.hostPrivacyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="legal-link"
                  >
                    {LEGAL_CONFIG.hostPrivacyUrl}
                  </a>
                </p>
              </section>

              <section className="legal-card">
                <h3 className="display-heading legal-section-title">
                  3. Lokale Schriftarten (kein Google Fonts)
                </h3>
                <p>
                  Alle auf dieser Website verwendeten Schriftarten (<code>Teko</code> und{' '}
                  <code>Inter</code>) sind <strong>lokal</strong> eingebunden und werden direkt von
                  unserem eigenen IONOS-Webserver ausgeliefert. Es wird keine Verbindung zu Servern
                  von Google aufgebaut und es werden keine personenbezogenen Daten an Google
                  übermittelt.
                </p>
              </section>

              <section className="legal-card">
                <h3 className="display-heading legal-section-title">
                  4. Keine Tracking-Cookies — nur lokaler Browser-Speicher
                </h3>
                <p>
                  Diese Website verwendet <strong>keine</strong> Werbe-Cookies, keine
                  Tracking-Pixel, keine Benutzerkonten und keine externen Analyse-Tools. Um Ihre
                  gewählte Spracheinstellung bereitzustellen, speichert die Website einen Eintrag
                  ausschließlich lokal im <code>localStorage</code> Ihres Browsers gemäß{' '}
                  <strong>§ 25 Abs. 2 Nr. 2 TDDDG</strong> (unbedingt erforderlich für die von Ihnen
                  gewünschte Funktion). Diese Daten verbleiben auf Ihrem Endgerät und werden nicht
                  an unseren Server übermittelt.
                </p>
                <div className="legal-table-wrap">
                  <table className="legal-table">
                    <thead>
                      <tr>
                        <th>Speicher-Schlüssel</th>
                        <th>Zweck</th>
                        <th>Speicherdauer</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="legal-mono-key">i18nextLng</td>
                        <td>Speichert Ihre gewählte Sprache (Deutsch / Englisch) lokal im Browser.</td>
                        <td>Bis zur Löschung im Browser</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </section>

              <section className="legal-card">
                <h3 className="display-heading legal-section-title">
                  5. Kontaktformular, E-Mail-Kontakt &amp; TLS-Verschlüsselung
                </h3>
                <p>
                  Wenn Sie uns über das Kontaktformular oder per E-Mail (
                  <ProtectedEmailButton
                    encoded={LEGAL_CONFIG.encodedEmail}
                    label="E-Mail anzeigen"
                    variant="inline"
                  />
                  ) kontaktieren, werden Ihre Angaben (Name, E-Mail-Adresse, optionaler Betreff und
                  Nachricht) ausschließlich zur Bearbeitung Ihrer Anfrage gemäß{' '}
                  <strong>Art. 6 Abs. 1 lit. b</strong> (vorvertraglich/vertraglich) bzw.{' '}
                  <strong>Art. 6 Abs. 1 lit. f DSGVO</strong> per E-Mail übermittelt und nicht in
                  einer Datenbank auf dem Webserver gespeichert. Nachrichten werden gelöscht, sobald
                  der Zweck entfällt und keine gesetzlichen Aufbewahrungspflichten bestehen.
                </p>
                <p className="legal-muted">
                  <strong>SSL-/TLS-Verschlüsselung:</strong> Diese Website nutzt aus
                  Sicherheitsgründen eine HTTPS-Verschlüsselung (SSL/TLS) zum Schutz der
                  Datenübertragung.
                </p>
              </section>

              <section className="legal-card">
                <h3 className="display-heading legal-section-title">
                  6. Ihre Rechte als betroffene Person
                </h3>
                <p>
                  Ihnen stehen nach der DSGVO folgende Rechte gegenüber dem Verantwortlichen zu:
                </p>
                <ul className="legal-rights-list">
                  <li>Recht auf Auskunft (Art. 15 DSGVO)</li>
                  <li>Recht auf Berichtigung (Art. 16 DSGVO)</li>
                  <li>Recht auf Löschung (Art. 17 DSGVO)</li>
                  <li>Recht auf Einschränkung der Verarbeitung (Art. 18 DSGVO)</li>
                  <li>Recht auf Datenübertragbarkeit (Art. 20 DSGVO)</li>
                  <li>Recht auf Widerruf erteilter Einwilligungen (Art. 7 Abs. 3 DSGVO)</li>
                </ul>
                <div className="legal-callout">
                  <strong>Widerspruchsrecht (Art. 21 DSGVO):</strong> Soweit personenbezogene Daten
                  auf Grundlage berechtigter Interessen gemäß Art. 6 Abs. 1 lit. f DSGVO verarbeitet
                  werden, haben Sie das Recht, aus Gründen, die sich aus Ihrer besonderen Situation
                  ergeben, jederzeit Widerspruch gegen die Verarbeitung einzulegen. Wenden Sie sich
                  hierzu einfach per E-Mail an uns:{' '}
                  <ProtectedEmailButton
                    encoded={LEGAL_CONFIG.encodedEmail}
                    label="E-Mail anzeigen"
                    variant="inline"
                  />
                  .
                </div>
                <p className="legal-muted">
                  <strong>Beschwerderecht bei einer Aufsichtsbehörde (Art. 77 DSGVO):</strong> Sie
                  haben das Recht, sich bei einer Datenschutz-Aufsichtsbehörde zu beschweren,
                  insbesondere in dem Mitgliedstaat Ihres gewöhnlichen Aufenthaltsorts, Ihres
                  Arbeitsplatzes oder des Orts des mutmaßlichen Verstoßes.
                  {authorityText
                    ? ` Zuständige Aufsichtsbehörde an unserem Sitz ist ${authorityText}.`
                    : ''}
                </p>
              </section>
            </>
          ) : (
            <>
              <section className="legal-card">
                <div className="legal-card-header">
                  <h3 className="display-heading legal-section-title">
                    1. Data Controller (Art. 4(7) GDPR)
                  </h3>
                  <span className="legal-badge">GDPR / DSGVO</span>
                </div>
                <p>The natural person responsible for data processing on this website is:</p>
                <div className="legal-subbox">
                  <ProtectedAddressCanvas
                    encoded={encodedAddress}
                    ariaLabel="Data controller address (protected against automated scraping)"
                  />
                  <p className="legal-inline-row">
                    <span>Email:</span>
                    <ProtectedEmailButton
                      encoded={LEGAL_CONFIG.encodedEmail}
                      label="Reveal email address"
                    />
                  </p>
                  {onSwitchDoc && (
                    <p className="legal-muted">
                      See our{' '}
                      <button
                        type="button"
                        className="legal-switch-link"
                        onClick={() => onSwitchDoc('impressum')}
                      >
                        Imprint
                      </button>{' '}
                      for full provider identification.
                    </p>
                  )}
                </div>
              </section>

              <section className="legal-card">
                <h3 className="display-heading legal-section-title">
                  2. Hosting &amp; Server Log Files (IONOS SE)
                </h3>
                <p>
                  This website is hosted by <strong>{LEGAL_CONFIG.hostProvider}</strong>,{' '}
                  {LEGAL_CONFIG.hostAddressEn}. When you access pages on this website, IONOS
                  automatically collects and stores technical server log files required to deliver
                  the site reliably and protect against cyberattacks and technical faults (including
                  IP address — typically anonymized/truncated in standard IONOS web logs — date and
                  time of request, requested URL/file, HTTP status code, referrer URL, browser
                  type/version, and operating system).
                </p>
                <p>
                  <strong>Legal basis &amp; Data Processing Agreement:</strong> Processing is based
                  on our legitimate interest in the secure, reliable, and technically error-free
                  provision of this website pursuant to <strong>Art. 6(1)(f) GDPR</strong>. Hosting
                  is carried out under a Data Processing Agreement (DPA) with IONOS SE pursuant to{' '}
                  <strong>Art. 28 GDPR</strong>. Server log files are automatically deleted
                  according to IONOS retention rules and are not combined with other data sources.
                </p>
                <p className="legal-muted">
                  IONOS Privacy Policy:{' '}
                  <a
                    href={LEGAL_CONFIG.hostPrivacyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="legal-link"
                  >
                    {LEGAL_CONFIG.hostPrivacyUrl}
                  </a>
                </p>
              </section>

              <section className="legal-card">
                <h3 className="display-heading legal-section-title">
                  3. Locally Hosted Web Fonts (No Google Fonts)
                </h3>
                <p>
                  All fonts used on this website (<code>Teko</code> and <code>Inter</code>) are
                  bundled and served <strong>locally</strong> from our own IONOS web server. No
                  requests are sent to Google servers, and no personal data is transmitted to Google
                  for font delivery.
                </p>
              </section>

              <section className="legal-card">
                <h3 className="display-heading legal-section-title">
                  4. No Tracking Cookies — Local Browser Storage Only
                </h3>
                <p>
                  This website uses <strong>no</strong> advertising cookies, tracking pixels, user
                  accounts, or third-party web analytics. To remember your selected interface
                  language, it stores a single entry strictly in your browser&apos;s{' '}
                  <code>localStorage</code> pursuant to <strong>§ 25(2) No. 2 TDDDG</strong>{' '}
                  (strictly necessary for the functionality explicitly requested by the user). This
                  data remains solely on your device and is never sent to our server.
                </p>
                <div className="legal-table-wrap">
                  <table className="legal-table">
                    <thead>
                      <tr>
                        <th>Storage Key</th>
                        <th>Purpose</th>
                        <th>Retention</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="legal-mono-key">i18nextLng</td>
                        <td>Stores your selected language preference (German / English) locally.</td>
                        <td>Until cleared in browser settings</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </section>

              <section className="legal-card">
                <h3 className="display-heading legal-section-title">
                  5. Contact Form, Email Contact &amp; TLS Encryption
                </h3>
                <p>
                  If you contact us using the contact form or by email (
                  <ProtectedEmailButton
                    encoded={LEGAL_CONFIG.encodedEmail}
                    label="reveal email"
                    variant="inline"
                  />
                  ), we process your details (name, email address, optional subject, and message)
                  solely to handle your inquiry pursuant to <strong>Art. 6(1)(b)</strong>{' '}
                  (pre-contractual/contractual) or <strong>Art. 6(1)(f) GDPR</strong>. Form
                  submissions are forwarded via email and are not stored in a server database.
                  Messages are deleted once no longer required and no statutory retention duties
                  apply.
                </p>
                <p className="legal-muted">
                  <strong>SSL/TLS Encryption:</strong> This website uses HTTPS (SSL/TLS) encryption
                  to protect data transmitted between your browser and the server.
                </p>
              </section>

              <section className="legal-card">
                <h3 className="display-heading legal-section-title">
                  6. Your Rights Under the GDPR
                </h3>
                <p>You have the following rights regarding personal data concerning you:</p>
                <ul className="legal-rights-list">
                  <li>Right of access (Art. 15 GDPR)</li>
                  <li>Right to rectification (Art. 16 GDPR)</li>
                  <li>Right to erasure (Art. 17 GDPR)</li>
                  <li>Right to restriction of processing (Art. 18 GDPR)</li>
                  <li>Right to data portability (Art. 20 GDPR)</li>
                  <li>Right to withdraw consent at any time (Art. 7(3) GDPR)</li>
                </ul>
                <div className="legal-callout">
                  <strong>Right to Object (Art. 21 GDPR):</strong> Where personal data is processed
                  on the basis of legitimate interests pursuant to Art. 6(1)(f) GDPR, you have the
                  right to object at any time on grounds relating to your particular situation. To
                  exercise your rights, simply contact us via email:{' '}
                  <ProtectedEmailButton
                    encoded={LEGAL_CONFIG.encodedEmail}
                    label="reveal email"
                    variant="inline"
                  />
                  .
                </div>
                <p className="legal-muted">
                  <strong>Right to Lodge a Complaint (Art. 77 GDPR):</strong> You have the right to
                  lodge a complaint with a data protection supervisory authority, in particular in
                  the Member State of your habitual residence, workplace, or the place of the
                  alleged infringement.
                  {authorityText
                    ? ` The competent authority at our place of establishment is ${authorityText}.`
                    : ''}
                </p>
              </section>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
