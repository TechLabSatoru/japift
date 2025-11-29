import type { Metadata } from "next";
import Image from "next/image";
import "./globals.css";

export const metadata: Metadata = {
  title: "Japift | Borderless Logistics OS",
  description:
    "Japift unifies demand forecasting, customs, and fulfillment into one dashboard so cross-border merchants can scale with confidence."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <header className="site-header">
          <div className="site-brand">
            <Image src="/img/logo.png" alt="Japift logo" width={48} height={48} priority />
            <span>Japift</span>
          </div>
          <span className="site-tagline">Washi letters & curated boxes from Japan</span>
        </header>
        {children}
      </body>
    </html>
  );
}
