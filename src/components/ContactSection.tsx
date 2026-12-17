import { type FormEvent, useCallback, useRef, useState } from 'react';
import { CheckCircle2, Mail, RefreshCw, Send, ShieldCheck } from 'lucide-react';
import { useReveal } from '../hooks/useReveal';
import './ContactSection.css';
import { useTranslation } from 'react-i18next'

interface CaptchaChallenge {
  a: number;
  b: number;
  op: '+' | '-';
  answer: number;
  rotA: number;
  rotB: number;
}

function createChallenge(): CaptchaChallenge {
  const useSub = Math.random() < 0.35;
  const a = Math.floor(Math.random() * 9) + 6; // 6..14
  const b = Math.floor(Math.random() * 5) + 2; // 2..6
  const op: '+' | '-' = useSub ? '-' : '+';
  return {
    a,
    b,
    op,
    answer: op === '+' ? a + b : a - b,
    rotA: Math.round((Math.random() - 0.5) * 14),
    rotB: Math.round((Math.random() - 0.5) * 14),
  };
}

type SubmitState = 'idle' | 'sending' | 'success' | 'fallback' | 'error';

const CONTACT_EMAIL = 'hi@ryzone.de';

export function ContactSection() {
  const { t } = useTranslation()
  const { ref, ready, visible } = useReveal<HTMLElement>(0.15);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [captchaInput, setCaptchaInput] = useState('');
  const [challenge, setChallenge] = useState<CaptchaChallenge>(() => createChallenge());
  const [status, setStatus] = useState<SubmitState>('idle');
  const [feedback, setFeedback] = useState('');
  const mountedAtRef = useRef<number>(Date.now());

  const refreshCaptcha = useCallback(() => {
    setChallenge(createChallenge());
    setCaptchaInput('');
  }, []);

  const buildMailtoHref = () => {
    const mailSubject =
      subject.trim() ||
      t('mailtoDefaultSubject', 'Kontaktanfrage über ryzone.de von {{name}}', {
        name: name.trim(),
      });
    const mailBody = `${t('name', 'Name')}: ${name.trim()}\n${t('email', 'E-Mail')}: ${email.trim()}\n\n${message.trim()}`;
    return `mailto:hi@ryzone.de?subject=${encodeURIComponent(mailSubject)}&body=${encodeURIComponent(mailBody)}`;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFeedback('');

    if (honeypot.trim() !== '') {
      setStatus('success');
      setFeedback(t('nachrichtGesendet', 'Nachricht gesendet.'));
      return;
    }

    const elapsedMs = Date.now() - mountedAtRef.current;
    if (elapsedMs < 1500) {
      setStatus('error');
      setFeedback(t('bitteNimmDirKurzEinenMomentUndPrufeDeine', 'Bitte nimm dir kurz einen Moment und prüfe deine Eingabe.'));
      return;
    }

    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatus('error');
      setFeedback(t('bitteFulleNameEmailUndNachrichtAus', 'Bitte fülle Name, E-Mail und Nachricht aus.'));
      return;
    }

    if (Number.parseInt(captchaInput.trim(), 10) !== challenge.answer) {
      setStatus('error');
      setFeedback(t('dieSicherheitsaufgabeStimmtNochNicht', 'Die Sicherheitsaufgabe stimmt noch nicht. Bitte prüfe das Ergebnis.'));
      refreshCaptcha();
      return;
    }

    setStatus('sending');

    try {
      const response = await fetch('./api/contact.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          subject: subject.trim(),
          message: message.trim(),
          website: honeypot,
          captchaA: challenge.a,
          captchaB: challenge.b,
          captchaOp: challenge.op,
          captchaAnswer: captchaInput.trim(),
        }),
      });

      const contentType = response.headers.get('content-type') || '';
      if (!contentType.includes('application/json')) {
        setStatus('fallback');
        setFeedback(
          t('derMailendpunktIstInDieserLokalen', 'Der Mail-Endpunkt ist in dieser lokalen Vorschau nicht aktiv. Du kannst die Nachricht direkt über dein E-Mail-Programm an hi@ryzone.de senden.'),
        );
        return;
      }

      const data = (await response.json()) as { ok?: boolean; error?: string };
      if (!response.ok || !data.ok) {
        setStatus('error');
        setFeedback(data.error || t('sendenFehlgeschlagenBitteVersucheEs', 'Senden fehlgeschlagen. Bitte versuche es erneut.'));
        refreshCaptcha();
        return;
      }

      setStatus('success');
      setFeedback(t('dankeFurDeineNachrichtSieWurde', 'Danke für deine Nachricht! Sie wurde erfolgreich an hi@ryzone.de gesendet.'));
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
      refreshCaptcha();
    } catch {
      setStatus('fallback');
      setFeedback(
        t('derServermailversandKonnteGeradeNicht', 'Der Server-Mailversand konnte gerade nicht erreicht werden. Über den Button unten kannst du deine Nachricht direkt per E-Mail an hi@ryzone.de abschicken.'),
      );
    }
  };

  return (
    <section
      id="kontakt"
      ref={ref}
      className="contact-section reveal"
      data-reveal-ready={ready || undefined}
      data-visible={visible || undefined}
      aria-labelledby="contact-heading"
    >
      <div className="container contact-grid">
        <div className="contact-intro">
          <h2 id="contact-heading" className="display-heading contact-title">
            {t('kontakt2', 'KONTAKT')}
          </h2>

          <p className="contact-lead">
            {t('fragenZuEinemProjektFeedbackOderEinfach', 'Fragen zu einem Projekt, Feedback oder einfach kurz schreiben? Über das Formular geht deine Nachricht direkt an hi@ryzone.de.')}
          </p>

          <a href="mailto:hi@ryzone.de" className="contact-direct-card glass-panel">
            <span className="contact-direct-icon">
              <Mail size={20} strokeWidth={1.75} aria-hidden="true" />
            </span>
            <span className="contact-direct-text">
              <span className="contact-direct-label">{t('direktPerEmail', 'Direkt per E-Mail')}</span>
              <span className="contact-direct-mail">{CONTACT_EMAIL}</span>
            </span>
          </a>
        </div>

        <form
          className="contact-form glass-panel"
          onSubmit={handleSubmit}
          noValidate
          aria-label={t('kontaktformularAnHiryzonede', 'Kontaktformular an hi@ryzone.de')}
        >
          {/* Unsichtbares Honeypot-Feld gegen Bots */}
          <div className="contact-honeypot" aria-hidden="true">
            <label htmlFor="contact-website">{t('website', 'Website')}</label>
            <input
              id="contact-website"
              name="website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
            />
          </div>

          <div className="contact-row-two">
            <div className="contact-field">
              <label htmlFor="contact-name" className="contact-label">
                {t('name2', 'Name *')}
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                required
                autoComplete="name"
                placeholder={t('deinName', 'Dein Name')}
                className="contact-input"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div className="contact-field">
              <label htmlFor="contact-email" className="contact-label">
                {t('email2', 'E-Mail *')}
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                required
                autoComplete="email"
                placeholder="name@beispiel.de"
                className="contact-input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          <div className="contact-field">
            <label htmlFor="contact-subject" className="contact-label">
              {t('betreff', 'Betreff')}
            </label>
            <input
              id="contact-subject"
              name="subject"
              type="text"
              placeholder={t('worumGehtEs', 'Worum geht es?')}
              className="contact-input"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
            />
          </div>

          <div className="contact-field">
            <label htmlFor="contact-message" className="contact-label">
              {t('nachricht', 'Nachricht *')}
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows={5}
              required
              placeholder={t('schreibMirKurzDeinAnliegen', 'Schreib mir kurz dein Anliegen...')}
              className="contact-input contact-textarea"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
          </div>

          {/* DSGVO-freundliches visuelles Sicherheits-Captcha */}
          <div className="captcha-box">
            <div className="captcha-top">
              <span className="captcha-badge">
                <ShieldCheck size={15} strokeWidth={2} aria-hidden="true" />
                <span>{t('sicherheitsprufungCaptcha', 'Sicherheitsprüfung (Captcha) *')}</span>
              </span>
              <button
                type="button"
                className="captcha-refresh-btn"
                onClick={refreshCaptcha}
                aria-label={t('neueCaptchaaufgabeErzeugen', 'Neue Captcha-Aufgabe erzeugen')}
              >
                <RefreshCw size={14} strokeWidth={2} aria-hidden="true" />
                <span>{t('neu', 'Neu')}</span>
              </button>
            </div>

            <div className="captcha-row">
              <div
                className="captcha-visual"
                aria-label={t('rechenaufgabeAValB', 'Rechenaufgabe: {{a}} {{val}} {{b}}', { a: challenge.a, val: challenge.op === '+' ? t('plus', 'plus') : t('minus', 'minus'), b: challenge.b })}
              >
                <svg viewBox="0 0 180 46" className="captcha-svg" aria-hidden="true">
                  <g stroke="#ffffff" strokeOpacity="0.1" strokeWidth="1">
                    <line x1="0" y1="15" x2="180" y2="15" />
                    <line x1="0" y1="31" x2="180" y2="31" />
                    <line x1="45" y1="0" x2="45" y2="46" />
                    <line x1="90" y1="0" x2="90" y2="46" />
                    <line x1="135" y1="0" x2="135" y2="46" />
                  </g>
                  <path
                    d="M10 34 Q 58 8, 108 28 T 172 14"
                    stroke="#00FE00"
                    strokeOpacity="0.28"
                    strokeWidth="1.2"
                    fill="none"
                  />
                  <text
                    x="36"
                    y="32"
                    fill="#FFFFFF"
                    fontFamily="Teko, sans-serif"
                    fontSize="28"
                    fontWeight="700"
                    transform={`rotate(${challenge.rotA} 36 24)`}
                  >
                    {challenge.a}
                  </text>
                  <text
                    x="74"
                    y="31"
                    fill="#00FE00"
                    fontFamily="Inter, sans-serif"
                    fontSize="20"
                    fontWeight="700"
                  >
                    {challenge.op}
                  </text>
                  <text
                    x="104"
                    y="32"
                    fill="#FFFFFF"
                    fontFamily="Teko, sans-serif"
                    fontSize="28"
                    fontWeight="700"
                    transform={`rotate(${challenge.rotB} 104 24)`}
                  >
                    {challenge.b}
                  </text>
                  <text
                    x="140"
                    y="30"
                    fill="#8F988F"
                    fontFamily="Inter, sans-serif"
                    fontSize="18"
                    fontWeight="600"
                  >
                    = ?
                  </text>
                </svg>
              </div>

              <input
                id="contact-captcha"
                name="captcha"
                type="text"
                inputMode="numeric"
                required
                placeholder={t('ergebnis', 'Ergebnis')}
                aria-label={t('ergebnisDerSicherheitsaufgabe', 'Ergebnis der Sicherheitsaufgabe')}
                className="contact-input captcha-input"
                value={captchaInput}
                onChange={(e) => setCaptchaInput(e.target.value)}
              />
            </div>
          </div>

          {feedback && (
            <div
              role="status"
              className={`contact-feedback is-${status}`}
            >
              {status === 'success' && <CheckCircle2 size={17} aria-hidden="true" />}
              <span>{feedback}</span>
            </div>
          )}

          <div className="contact-actions">
            <button
              type="submit"
              className="btn-primary contact-submit-btn"
              disabled={status === 'sending'}
            >
              <Send size={16} strokeWidth={2.1} aria-hidden="true" />
              <span>{status === 'sending' ? t('wirdGesendet', 'Wird gesendet...') : t('nachrichtSenden', 'Nachricht senden')}</span>
            </button>

            {status === 'fallback' && (
              <a href={buildMailtoHref()} className="btn-glass">
                <Mail size={16} strokeWidth={1.9} aria-hidden="true" />
                <span>{t('inMailappOffnen', 'In Mail-App öffnen')}</span>
              </a>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
