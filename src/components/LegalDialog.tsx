import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import './LegalDialog.css';
import { useTranslation, Trans } from 'react-i18next'

export type LegalDocType = 'impressum' | 'datenschutz' | null;

interface LegalDialogProps {
  docType: LegalDocType;
  onClose: () => void;
}

export function LegalDialog({ docType, onClose }: LegalDialogProps) {
  const { t } = useTranslation()
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!docType) return;
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [docType, onClose]);

  if (!docType) return null;

  const isImpressum = docType === 'impressum';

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
          <h2 id="legal-dialog-title" className="display-heading legal-dialog-title">
            {isImpressum ? t('impressum', 'IMPRESSUM') : t('datenschutz', 'DATENSCHUTZ')}
          </h2>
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

        <div className="legal-dialog-body">
          {isImpressum ? (
            <>
              <p>
                <strong>{t('platzhalterFurGesetzlicheAngabenGema5Ddg', 'Platzhalter für gesetzliche Angaben gemäß § 5 DDG')}</strong>
              </p>
              <p>
                <Trans i18nKey="ryzonePrivatesProjektUndHobbyportalvor">
                  RYZONE, privates Projekt- und Hobby-Portal
                  <br />
                  [Vor- und Nachname ergänzen]
                  <br />
                  [Straße und Hausnummer ergänzen]
                  <br />
                  [PLZ und Ort ergänzen]
                </Trans>
              </p>
              <p>
                <Trans i18nKey="kontaktemailHiryzonedewebsite">
                  <strong>Kontakt</strong>
                  <br />
                  E-Mail: hi@ryzone.de
                  <br />
                  Website: https://ryzone.de
                </Trans>
              </p>
            </>
          ) : (
            <>
              <p>
                <strong>{t('platzhalterFurDatenschutzhinweiseDsgvo', 'Platzhalter für Datenschutzhinweise (DSGVO)')}</strong>
              </p>
              <p>
                {t('dieseWebsiteFungiertAlsStatischer', 'Diese Website fungiert als statischer Projekt-Hub ohne eigene Tracking-Cookies oder Analyse-Skripte. Beim Aufruf können durch den Webserver technisch notwendige Zugriffsdaten (z. B. IP-Adresse, Zeitpunkt, User-Agent) temporär in Server-Logfiles gespeichert werden.')}
              </p>
              <p>
                {t('bitteErganzeHierVorDerVeroffentlichung', 'Bitte ergänze hier vor der Veröffentlichung den vollständigen Verantwortlichen, Hosting-Anbieter sowie Hinweise zu Betroffenenrechten gemäß Art. 13 DSGVO.')}
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
