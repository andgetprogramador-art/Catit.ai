import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CAtiT.ai | Tu idea. Nuestra ingeniería.",
  description:
    "Diseñamos y desarrollamos aplicaciones, soluciones web y productos tecnológicos a medida.",
  applicationName: "CAtiT.ai",
  metadataBase: new URL("https://catit.ai"),
  openGraph: {
    title: "CAtiT.ai | Tu idea. Nuestra ingeniería.",
    description:
      "Desarrollo tecnológico a medida. Ideas que se convierten en soluciones reales.",
    siteName: "CAtiT.ai",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
