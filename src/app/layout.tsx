import type { Metadata } from "next";
import { DM_Sans, Cormorant_Garamond } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Lianas Palamós — Cuina d'Autor Mediterrània-Asiàtica",
  description:
    "Restaurant de cuina d'autor a Palamós inspirat en sabors asiàtics amb producte mediterrani. Descubriu l'experiència umami a la Costa Brava.",
  keywords: "restaurant palamós, cuina fusió, mediterrànea asiàtica, umami, costa brava, gastronomia",
  openGraph: {
    title: "Lianas Palamós — Cuina d'Autor",
    description:
      "Cuina d'autor inspirada en sabors asiàtics amb producte mediterrani a Palamós.",
    url: "https://www.lianaspalamos.com",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ca"
      className={`${dmSans.variable} ${cormorant.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col" suppressHydrationWarning>{children}</body>
    </html>
  );
}
