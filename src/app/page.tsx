import AdventCalendar from "@/components/advent-calendar";
import { getUnlockedDay } from "@/lib/advent-date";

export const dynamic = "force-dynamic";

export default function Home() {
  const unlockedDay = getUnlockedDay();

  return (
    <main className="page-shell">
      <header className="masthead">
        <p className="masthead__brand"><span aria-hidden="true">♡</span> Calendario de adviento</p>
        <p className="masthead__edition">Diciembre <span>2026</span></p>
      </header>

      <section className="intro" aria-labelledby="page-title" data-enter>
        <div className="intro__copy">
          <p className="eyebrow">Para ti, con cariño</p>
          <h1 id="page-title">Un diciembre <em>contigo.</em></h1>
          <p className="intro__text">Veinticinco días. Cada uno guarda una carta, una foto o un recuerdo nuestro.</p>
        </div>
        <div className="intro__seal" aria-hidden="true">
          <svg viewBox="0 0 112 112" fill="none">
            <circle cx="56" cy="56" r="52" stroke="currentColor" strokeDasharray="1 5" />
            <path d="M56 78S31 64 31 47c0-13 17-18 25-5 8-13 25-8 25 5 0 17-25 31-25 31Z" stroke="currentColor" strokeWidth="1.4" />
            <path d="M56 18v7m0 62v7M18 56h7m62 0h7M29 29l5 5m44 44 5 5m0-54-5 5m-44 44-5 5" stroke="currentColor" strokeWidth="1.2" />
          </svg>
          <span>25<br />sobres</span>
        </div>
      </section>

      <AdventCalendar unlockedDay={unlockedDay} />

      <footer className="page-footer">
        <span>Del 1 al 25 de diciembre</span>
        <span aria-hidden="true">✳</span>
        <span>Abre uno cada día</span>
      </footer>
    </main>
  );
}
