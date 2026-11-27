# Calendario de adviento: plan de implementación

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Crear una web personal de adviento con 25 tarjetas que revelan cartas y fotos al llegar su fecha.

**Architecture:** Next.js App Router en Vercel. Una página de servidor calcula qué días están disponibles en `America/Mexico_City`; la interfaz solicita el contenido de cada tarjeta a rutas de servidor que vuelven a validar la fecha. Cartas y fotos se mantienen en archivos privados del proyecto y no se envían antes del desbloqueo.

**Tech Stack:** Next.js, React, TypeScript, CSS propio, Node.js; sin base de datos ni dependencias de interfaz/animación.

**Spec:** `docs/superpowers/specs/2026-11-27-calendario-adviento-design.md`

## Global Constraints

- Hay 25 tarjetas, del 1 al 25 de diciembre de 2026.
- Los desbloqueos usan `America/Mexico_City`; días pasados siguen abiertos.
- El contenido y las imágenes se sirven desde rutas de servidor sólo después de validar la fecha.
- Las cartas y fotos se editan en archivos del proyecto; los cambios requieren un nuevo despliegue.
- No se añade autenticación, base de datos, panel de contenido ni telemetría.
- La interfaz debe funcionar en móvil, ser accesible por teclado y respetar movimiento reducido.
- El calendario usa un bento grid navideño y romántico, minimalista, con tarjetas rectangulares de varios tamaños.
- La animación se limita a entrada, hover/press y apertura; `prefers-reduced-motion` elimina el movimiento no esencial.
- No se añaden ni ejecutan pruebas automatizadas en este plan.

## Review Focus

- Solicitudes con un día fuera del intervalo 1–25 nunca devuelven contenido.
- Las solicitudes de días futuros no revelan textos, rutas de imagen ni bytes de imagen.
- El estado cambia al llegar la medianoche de Ciudad de México, aunque Vercel ejecute el servidor en otra zona.
- Las tarjetas abiertas siguen disponibles después del 25 de diciembre y en visitas posteriores.
- Una foto faltante no rompe la apertura ni oculta el texto de la carta.

---

## Files and Responsibilities

- `package.json`, `package-lock.json`, `tsconfig.json`, `next.config.ts`, `eslint.config.mjs`: aplicación, scripts, TypeScript, lint y despliegue Next.js.
- `README.md`: edición de cartas/fotos, nombres permitidos y ejecución local.
- `src/app/layout.tsx`: idioma español, metadatos y CSS global.
- `src/app/page.tsx`: página dinámica del calendario y estado inicial de desbloqueo.
- `src/app/globals.css`: paleta romántica de invierno, tipografía, bento grid responsive, estados, lector/modal y movimiento accesible.
- `src/lib/advent-date.ts`: cálculo de la fecha y el último día desbloqueado en la zona indicada.
- `src/data/advent-days.ts`: contenido por día; sólo importado por rutas de servidor.
- `content/advent/photos/`: fotos opcionales privadas, nombradas `01.ext` a `25.ext`.
- `src/app/api/days/[day]/route.ts`: devuelve carta y metadatos sólo si el día está desbloqueado.
- `src/app/api/days/[day]/photo/route.ts`: entrega bytes de la foto sólo si el día está desbloqueado.
- `src/components/advent-calendar.tsx`: cuadrícula interactiva, estados y lectura de contenido.

## Tarea 1: Inicializar Next.js y las reglas de fecha

**Files:**
- Create: `package.json`, `package-lock.json`, `tsconfig.json`, `next.config.ts`, `eslint.config.mjs`, `next-env.d.ts`
- Create: `src/app/layout.tsx`, `src/app/page.tsx`, `src/app/globals.css`
- Create: `src/lib/advent-date.ts`

**Interfaces:**
- `getMexicoCityDate(now: Date): { year: number; month: number; day: number }`
- `getUnlockedDay(now: Date): number`: return `0` before December 1, 2026; day 1–25 during December 2026; `25` from December 25 onward.

- [ ] Scaffold the empty repository with TypeScript, ESLint, App Router, `src/`, and npm; use CSS rather than Tailwind or a UI package.
- [ ] Implement the date helpers using `Intl.DateTimeFormat` with `timeZone: 'America/Mexico_City'`; handle years before 2026, dates before December 1, December 1–25, and dates after December 25 explicitly.
- [ ] Add a server-rendered home page that computes the unlocked day for each request and passes only that number to the client calendar.
- [ ] Mark the page as request-dynamic so the unlocked state cannot remain cached across a date boundary.

## Tarea 2: Añadir contenido privado y rutas con validación de fecha

**Files:**
- Create: `src/data/advent-days.ts`
- Create: `src/app/api/days/[day]/route.ts`
- Create: `src/app/api/days/[day]/photo/route.ts`
- Create: `content/advent/photos/` when supplied photos are available
- Modify: `next.config.ts`

**Interfaces:**
- `AdventDay`: `{ day: number; title: string; letter?: string; photo?: string }`
- `getAdventDay(day: number): AdventDay | undefined`: server-only lookup; the optional `photo` is a private filename, never a public URL.
- `GET /api/days/{day}`: JSON card content on success; `400` for invalid day, `404` for missing content, `423` for a future day.
- `GET /api/days/{day}/photo`: photo bytes on success; same day validation and non-success status behavior.

- [ ] Define the 25 content records in one source file, with empty optional letter/photo fields allowed until the user fills them.
- [ ] Implement both routes with strict integer/range validation before lookup and the server date check before returning any content or reading a photo.
- [ ] Use non-cacheable responses so a locked response cannot stay stale after the day opens.
- [ ] Read photos from outside `public/` and narrowly include `content/advent/photos/**/*` in the server trace for the photo route, so future images have no direct public URL on Vercel.
- [ ] Return an accessible error state to the UI for missing content or media; do not expose a future day’s content in errors.

## Tarea 3: Construir el calendario y terminar el diseño visual

**Files:**
- Create: `src/components/advent-calendar.tsx`
- Modify: `src/app/page.tsx`, `src/app/globals.css`, `src/app/layout.tsx`

**Interfaces:**
- `AdventCalendar({ unlockedDay }: { unlockedDay: number })`: renders 25 dated cards and fetches card data only after a user opens an available day.
- Card states: `locked`, `available`, `open`, and `unavailable` when content has not yet been supplied.

- [ ] Render the 25 rectangular cards in a responsive bento grid with several sizes, future cards visibly closed, available cards clearly actionable, and earlier cards remaining actionable.
- [ ] Fetch `/api/days/{day}` on open and show the letter and optional image in a focused reader; use `/api/days/{day}/photo` for the gated image.
- [ ] Give every interactive card a keyboard-accessible name and focus state; support Escape/close and restore focus to the opened card.
- [ ] Apply the approved minimalist romantic Christmas direction: warm ivory, deep cherry, pine green, restrained gold, expressive type, small heart/winter ornaments, and restrained motion; disable nonessential motion for `prefers-reduced-motion`.
- [ ] Add Spanish document metadata and ensure no letter, filename, or image URL is embedded in the initial page for a locked day.

## Scope boundary

This implementation creates the calendar and its content slots. The user’s personal letters and photos are not yet available; adding them later means editing `src/data/advent-days.ts` and adding the matching files under `content/advent/photos/`, then redeploying. This plan does not configure a Vercel account or deploy without a later explicit request.
