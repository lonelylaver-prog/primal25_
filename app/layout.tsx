import './globals.css';
import type { Metadata, Viewport } from "next";
import { AppNav } from "./components/AppNav";
import { SwRegistration } from "./components/SwRegistration";

export const metadata: Metadata = {
  title: "PRIMAL 25 — До 25",
  description: "Чеклист на день, тренировки А/Б и отсчёт до 25 лет.",
  manifest: "/manifest.json",
  appleWebApp: { capable: true, statusBarStyle: "black-translucent", title: "PRIMAL 25" },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className="dark" suppressHydrationWarning>
      <body className="bg-black text-white min-h-screen">
        <SwRegistration />
        <main className="min-h-screen bg-black text-white pb-32">
          <div className="mx-auto max-w-lg">{children}</div>
        </main>
        <AppNav />
      </body>
    </html>
  );
}
