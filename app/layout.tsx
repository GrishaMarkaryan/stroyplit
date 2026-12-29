import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

import Header from "./_components/header";
import Footer from "./_components/footer";
import Analytics from "./_components/analytics";
import JsonLd from "./_components/json-ld";
import { company } from "./_data/company";
import { organizationLd } from "./_lib/seo";

// Golos Text: лежит в проекте, с чужих серверов ничего не загружается
const golos = localFont({
  src: "./_fonts/golos-text.woff2",
  weight: "400 900",
  variable: "--font-golos",
});

export const metadata: Metadata = {
  metadataBase: new URL(company.site),
  title: company.shortName,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // data-scroll-behavior: при переходе на другую страницу Next.js открывает её сразу сверху, без прокрутки
    <html lang="ru" className={golos.variable} data-scroll-behavior="smooth">
      <body className="bg-gray-100 font-sans">
        <Header />
        <main>{children}</main>
        <Footer />
        <Analytics />
        <JsonLd data={organizationLd} />
      </body>
    </html>
  );
}
