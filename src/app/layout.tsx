import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Diciembre, contigo",
  description: "Veinticinco días para abrir una carta, una foto o un recuerdo.",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es-MX">
      <body>{children}</body>
    </html>
  );
}
