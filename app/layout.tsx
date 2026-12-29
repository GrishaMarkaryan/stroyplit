import type { Metadata } from "next";
import "./globals.css";

import Header from "./_components/header";
import Footer from "./_components/footer";
import Analytics from "./_components/analytics";
import JsonLd from "./_components/json-ld";
import { company } from "./_data/company";
import { organizationLd } from "./_lib/seo";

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
    <html lang="ru">
      <body className="bg-gray-100">
        <Header />
        <main>{children}</main>
        <Footer />
        <Analytics />
        <JsonLd data={organizationLd} />
      </body>
    </html>
  );
}
