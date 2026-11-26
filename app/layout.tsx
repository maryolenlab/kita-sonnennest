import type { Metadata } from "next";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kita SonnenNest | Portfolio-Demo",
  description:
    "Website-Konzept für eine fiktive Kita ohne echtes Betreuungsangebot."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de">
      <body className="paper-texture">
        <div className="flex min-h-screen flex-col">
          <Header />
          <p className="bg-[#EDF7EC] px-5 py-2 text-center text-sm font-semibold">
            Portfolio-Demo: Fiktive Kita ohne Betreuungsangebot. Besichtigungen und Anmeldungen sind Beispiele.
          </p>
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
