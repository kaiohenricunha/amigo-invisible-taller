import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Amigo invisible",
  description: "Organizá el amigo invisible de tu equipo en 1 minuto.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
