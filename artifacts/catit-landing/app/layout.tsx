import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CAtiT.ai — Software a medida, apps y agentes de IA",
  description:
    "Diseñamos y desarrollamos aplicaciones, soluciones digitales y agentes de IA a medida. Explora tu idea con TARKY y cotiza sin tecnicismos.",
  applicationName: "CAtiT.ai",
  metadataBase: new URL("https://catit-ai.vercel.app/"),
  icons: {
    icon: "/logo.png",
    apple: "/logo.png",
  },
  openGraph: {
    type: "website",
    url: "https://catit-ai.vercel.app/",
    title: "CAtiT.ai — Software a medida, apps y agentes de IA",
    description:
      "Diseñamos y desarrollamos aplicaciones, soluciones digitales y agentes de IA a medida. Explora tu idea con TARKY y cotiza sin tecnicismos.",
    siteName: "CAtiT.ai",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "CAtiT.ai — Software a medida, apps y agentes de IA",
    description:
      "Diseñamos y desarrollamos aplicaciones, soluciones digitales y agentes de IA a medida.",
    images: ["/og-image.png"],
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
