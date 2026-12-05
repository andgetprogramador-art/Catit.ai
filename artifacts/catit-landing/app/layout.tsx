import type { Metadata } from "next";
import { Mascot } from "../components/Mascot";
import "./globals.css";

export const metadata: Metadata = {
  title: "CAtiT Landing",
  description: "El punto de partida para tu sitio Catit.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>
        {children}
        <Mascot />
      </body>
    </html>
  );
}
