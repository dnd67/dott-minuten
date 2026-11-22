"use client";

import { useLayoutEffect, useRef } from "react";
import { Download, Smartphone, X } from "lucide-react";
import {
  SHORTCUT_NAME_START,
  SHORTCUT_NAME_STOP,
  buildStartLiveActivityUrl,
  buildStopLiveActivityUrl,
  type LiveActivityMode,
  type LiveRidePayload,
} from "@/lib/live-activity";

import { VellureSetup } from "./vellure-setup";

type Props = {
  motion: boolean;
  samplePayload: LiveRidePayload;
  mode: LiveActivityMode;
  onChangeMode: (mode: LiveActivityMode) => void;
  autoShortcut: boolean;
  onToggleAutoShortcut: (next: boolean) => void;
  onClose: () => void;
};

export function DynamicIslandDialog({
  motion,
  samplePayload,
  mode,
  onChangeMode,
  autoShortcut,
  onToggleAutoShortcut,
  onClose,
}: Props) {
  const dialog = useRef<HTMLDialogElement>(null);

  useLayoutEffect(() => {
    dialog.current?.showModal();
    const node = dialog.current;
    return () => node?.close();
  }, []);

  async function dismiss(animate: boolean) {
    const node = dialog.current;
    if (!node || node.dataset.closing) return;
    node.dataset.closing = "true";
    if (animate && motion) {
      await Promise.allSettled(
        node.getAnimations().map((animation) => animation.finished),
      );
    }
    if (node.isConnected) onClose();
  }

  return (
    <dialog
      ref={dialog}
      className="entry-dialog island-dialog"
      data-motion={motion || undefined}
      aria-labelledby="island-dialog-title"
      onCancel={(e) => {
        e.preventDefault();
        void dismiss(false);
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) void dismiss(e.detail > 0);
      }}
    >
      <div className="dialog-inner">
        <button
          className="icon-button dialog-close"
          type="button"
          aria-label="Schliessen"
          onClick={(e) => void dismiss(e.detail > 0)}
        >
          <X size={22} />
        </button>

        <span className="dialog-icon">
          <Smartphone size={24} />
        </span>
        <h2 id="island-dialog-title">Dynamic Island &amp; Sperrbildschirm</h2>
        <p>
          Mit Vellure (ab iOS 17) erscheint die Fahrtzusammenfassung als
          Live-Aktivität auf dem Sperrbildschirm und auf unterstützten iPhones
          in der Dynamic Island.
        </p>
        <VellureSetup
          summary={samplePayload.summary}
          onSelect={() => onChangeMode("vellure")}
        />
        <details>
          <summary>Stoppuhr ohne Vellure (ab iOS 18)</summary>
          <p>
            Für die reine Fahrzeit lade beide Dateien und füge sie in
            «Kurzbefehle» hinzu. Beim Download oder Starttest wird die Stoppuhr
            für deine Fahrten ausgewählt.
          </p>
          <div className="copy-chip-row">
            {[SHORTCUT_NAME_START, SHORTCUT_NAME_STOP].map((name) => (
              <a
                key={name}
                className="button secondary compact-btn"
                href={`/shortcuts/${encodeURIComponent(name)}.shortcut`}
                download
                onClick={() => onChangeMode("native")}
              >
                <Download size={14} /> {name} herunterladen
              </a>
            ))}
          </div>
          <div className="island-test-actions">
            <a
              href={buildStartLiveActivityUrl(samplePayload, "native")}
              className="button secondary"
              onClick={() => onChangeMode("native")}
            >
              Stoppuhr testen
            </a>
            <a href={buildStopLiveActivityUrl()} className="button secondary">
              Stopp testen
            </a>
          </div>
        </details>
        {mode === "rich" && (
          <a
            className="text-link"
            href={buildStartLiveActivityUrl(samplePayload, "rich")}
          >
            Bisherigen Fahrtdaten-Kurzbefehl testen
          </a>
        )}
        <label className="legal-consent island-auto-toggle">
          <input
            type="checkbox"
            checked={autoShortcut}
            onChange={(e) => onToggleAutoShortcut(e.target.checked)}
          />
          <span>
            <strong>Beim Fahrtstart automatisch öffnen.</strong> Aktiviere dies
            nach einem erfolgreichen Test. Beim Tippen auf «Fahrt starten»
            öffnet Dott-Minuten den Kurzbefehl.
          </span>
        </label>
      </div>
    </dialog>
  );
}
