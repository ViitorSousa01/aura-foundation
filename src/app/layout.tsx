import type { Metadata } from "next";
import "../styles/globals.css";
import Header from "../components/Header";
import Footer from "../components/Footer";

export const metadata: Metadata = {
  title: {
    default: "Aura Soluções | Tecnologia com propósito",
    template: "%s | Aura Soluções",
  },
  description:
    "A Aura Soluções conecta estratégia e tecnologia para criar experiências digitais úteis, seguras e preparadas para crescer.",
  applicationName: "Aura Soluções",
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
