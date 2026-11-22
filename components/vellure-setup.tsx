import { Download, ExternalLink } from "lucide-react";
import {
  buildShortcutRunUrl,
  SHORTCUT_NAME_VELLURE,
} from "@/lib/live-activity";

export function VellureSetup({
  summary,
  onSelect,
}: {
  summary: string;
  onSelect: () => void;
}) {
  return (
    <>
      <ol className="island-steps">
        <li>
          Installiere und öffne die kostenlose App einmal. Erlaube
          Live-Aktivitäten, falls iOS danach fragt.{" "}
          <a
            href="https://apps.apple.com/ch/app/id6806074181"
            target="_blank"
            rel="noopener noreferrer"
          >
            Vellure im Schweizer App Store
          </a>
        </li>
        <li>
          Lade den fertigen Kurzbefehl. Die Aktion für Vellure und die Übergabe
          der Fahrtdaten sind bereits eingerichtet.
          <div className="copy-chip-row">
            <a
              className="button primary"
              href={`/shortcuts/${encodeURIComponent(SHORTCUT_NAME_VELLURE)}.shortcut`}
              onClick={onSelect}
              download
            >
              <Download size={16} aria-hidden="true" /> {SHORTCUT_NAME_VELLURE}{" "}
              herunterladen
            </a>
          </div>
        </li>
        <li>
          Öffne die Datei unter «Downloads» und tippe einmal auf «Kurzbefehl
          hinzufügen». Behalte den Namen <code>{SHORTCUT_NAME_VELLURE}</code>{" "}
          bei. Wechsle zurück zu Dott-Minuten und tippe auf «Start testen». Der
          Kurzbefehl öffnet Vellure und übergibt die Fahrt als Notiz. Bestätige
          eine allfällige Freigabe auf dem iPhone.
        </li>
      </ol>
      <div className="island-test-actions">
        <a
          href={buildShortcutRunUrl(SHORTCUT_NAME_VELLURE, summary)}
          className="button secondary"
          onClick={onSelect}
        >
          <ExternalLink size={16} /> Start testen
        </a>
      </div>
      <p>
        Sperre das iPhone, um die Fahrtdaten vom Zeitpunkt des Starts zu sehen.
        Zum Ausblenden wische die Notiz auf dem Sperrbildschirm nach links.
      </p>
    </>
  );
}
