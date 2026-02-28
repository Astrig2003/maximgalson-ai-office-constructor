import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "OpenClaw Content Factory — Live",
  description: "Виртуальный пиксельный офис с AI-агентами. Смотри как работает контент-фабрика в реальном времени.",
  icons: {
    icon: "/favicon.svg",
  },
  openGraph: {
    title: "OpenClaw Content Factory — AI Office",
    description: "Виртуальный пиксельный офис с AI-агентами. Смотри как работает контент-фабрика в реальном времени.",
    type: "website",
    locale: "ru_RU",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru" className="dark">
      <body className="antialiased min-h-screen bg-[#0f1117] text-[#e4e6f0]">
        {children}
      </body>
    </html>
  );
}
