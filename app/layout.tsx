import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { CarsProvider } from "@/lib/store";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

const inter = Inter({ subsets: ["latin", "latin-ext"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: "Jaman-car Kft. — Minőségi használtautó kereskedés | Kecskemét",
  description:
    "Megbízható, ellenőrzött használt autók Kecskeméten. Szervizkönyves, garanciális autók, korrekt árak. Jaman-car Kft. — ahol az autóvásárlás bizalom kérdése.",
  keywords: [
    "használtautó",
    "Kecskemét",
    "autókereskedés",
    "Jaman-car",
    "autó",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="hu" className={inter.variable}>
      <body className="flex min-h-screen flex-col">
        <CarsProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </CarsProvider>
      </body>
    </html>
  );
}
