"use client";

import Image from "next/image";
import { useRef, useState } from "react";

type AdventContent = {
  day: number;
  title: string;
  letter: string;
  photoAlt: string;
  hasPhoto: boolean;
};

type LoadState = "loading" | "ready" | "empty" | "locked" | "error";

const LAYOUTS = [
  "feature", "medium", "medium", "medium", "medium", "wide", "medium", "medium",
  "tall", "medium", "medium", "medium", "wide", "medium", "feature", "medium",
  "medium", "wide", "medium", "medium", "wide", "tall", "medium", "medium", "medium",
] as const;

const DAYS = Array.from({ length: 25 }, (_, index) => index + 1);

export default function AdventCalendar({ unlockedDay }: { unlockedDay: number }) {
  const [selectedDay, setSelectedDay] = useState<number | null>(null);
  const [content, setContent] = useState<AdventContent | null>(null);
  const [loadState, setLoadState] = useState<LoadState>("loading");
  const [photoVisible, setPhotoVisible] = useState(true);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const requestRef = useRef<AbortController | null>(null);

  async function openDay(day: number) {
    requestRef.current?.abort();
    const controller = new AbortController();
    requestRef.current = controller;
    setSelectedDay(day);
    setContent(null);
    setPhotoVisible(true);
    setLoadState("loading");

    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();

    try {
      const response = await fetch(`/api/days/${day}`, {
        cache: "no-store",
        signal: controller.signal,
      });

      if (response.status === 404) return setLoadState("empty");
      if (response.status === 423) return setLoadState("locked");
      if (!response.ok) throw new Error("No se pudo abrir el sobre.");

      setContent((await response.json()) as AdventContent);
      setLoadState("ready");
    } catch {
      if (!controller.signal.aborted) setLoadState("error");
    }
  }

  function closeDialog() {
    requestRef.current?.abort();
    requestRef.current = null;
    setSelectedDay(null);
  }

  return (
    <section className="calendar" aria-labelledby="calendar-heading">
      <div className="calendar__heading">
        <div>
          <p className="eyebrow">01 — 25 <span aria-hidden="true">/</span> diciembre</p>
          <h2 id="calendar-heading">Los sobres</h2>
        </div>
        <p className="calendar__availability" aria-live="polite">
          {unlockedDay === 0
            ? "El primero se abre el 1 de diciembre."
            : `${unlockedDay} de 25 disponibles`}
        </p>
      </div>

      <div className="calendar-grid">
        {DAYS.map((day) => {
          const isLocked = day > unlockedDay;
          const label = isLocked
            ? `Día ${day}, se abre el ${day} de diciembre`
            : `Abrir el sobre del día ${day}`;

          return (
            <button
              key={day}
              type="button"
              className={`day-card${isLocked ? " day-card--locked" : " day-card--available"}`}
              data-layout={LAYOUTS[day - 1]}
              disabled={isLocked}
              aria-label={label}
              aria-haspopup={isLocked ? undefined : "dialog"}
              onClick={() => void openDay(day)}
            >
              <span className="day-card__top">
                <span className="day-card__number">{String(day).padStart(2, "0")}</span>
                <span className="day-card__ornament" aria-hidden="true">{isLocked ? "✳" : "♡"}</span>
              </span>
              <span className="day-card__bottom">
                <span>{isLocked ? "En espera" : "Para ti"}</span>
                <span className="day-card__date">DIC</span>
              </span>
            </button>
          );
        })}
      </div>

      <dialog
        ref={dialogRef}
        className="reader-dialog"
        aria-labelledby="reader-title"
        onClose={closeDialog}
      >
        <div className="reader-sheet">
          <header className="reader-sheet__header">
            <div>
              <p className="eyebrow">Un recuerdo para hoy</p>
              <h2 id="reader-title">{content?.title ?? `Día ${selectedDay ?? ""}`}</h2>
            </div>
            <form method="dialog">
              <button className="reader-close" aria-label="Cerrar carta">×</button>
            </form>
          </header>

          <div className="reader-sheet__body" aria-live="polite">
            {loadState === "loading" && <p className="reader-message">Abriendo el sobre…</p>}
            {loadState === "empty" && <p className="reader-message">La sorpresa de este día aún está por preparar.</p>}
            {loadState === "locked" && <p className="reader-message">Este sobre todavía espera su fecha.</p>}
            {loadState === "error" && <p className="reader-message">No pudimos abrir el sobre. Inténtalo de nuevo.</p>}
            {loadState === "ready" && content && (
              <div className={`memory${content.hasPhoto && photoVisible ? " memory--with-photo" : ""}`}>
                {content.letter && <p className="memory__letter">{content.letter}</p>}
                {content.hasPhoto && photoVisible && (
                  <Image
                    className="memory__photo"
                    src={`/api/days/${content.day}/photo`}
                    alt={content.photoAlt}
                    width={1200}
                    height={900}
                    sizes="(max-width: 560px) 100vw, 420px"
                    unoptimized
                    onError={() => setPhotoVisible(false)}
                  />
                )}
              </div>
            )}
          </div>
          <span className="reader-sheet__heart" aria-hidden="true">♡</span>
        </div>
      </dialog>
    </section>
  );
}
