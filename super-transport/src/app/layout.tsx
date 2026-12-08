import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Noto_Sans_Sinhala } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";
import { AuthProvider } from "@/context/AuthContext";
import { AppShell } from "@/components/AppShell";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const notoSinhala = Noto_Sans_Sinhala({
  variable: "--font-noto-sinhala",
  subsets: ["sinhala"],
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://supertransport.vercel.app"),
  title: {
    default: "Super Transport – Sri Lanka Live Lorry Tracking & Island-wide Logistics",
    template: "%s | Super Transport",
  },
  description:
    "Track every Super Transport lorry live on the map of Sri Lanka. Find empty lorries near you or book an individual vehicle island-wide for your cargo load.",
  keywords: [
    "Super Transport",
    "Sri Lanka lorry transport",
    "island-wide lorry hire",
    "live lorry tracking",
    "empty lorries Sri Lanka",
    "book lorry Sri Lanka",
    "cargo transport Sri Lanka",
    "logistics Sri Lanka",
    "සුපර් ට්‍රාන්ස්පෝර්ට්",
  ],
  authors: [{ name: "Super Transport" }],
  creator: "Super Transport",
  publisher: "Super Transport",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Super Transport – Sri Lanka Live Lorry Tracking & Island-wide Logistics",
    description:
      "Track lorries live island-wide across Sri Lanka, find empty lorries, and book a vehicle for your cargo load.",
    url: "https://supertransport.vercel.app",
    siteName: "Super Transport",
    type: "website",
    locale: "en_LK",
  },
  twitter: {
    card: "summary_large_image",
    title: "Super Transport – Sri Lanka Live Lorry Tracking",
    description:
      "Island-wide lorry hire, live GPS fleet tracking, and reliable cargo transport across Sri Lanka.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#FFC20E",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="light"
      style={{ colorScheme: "light" }}
      suppressHydrationWarning
      className={`${plusJakarta.variable} ${notoSinhala.variable}`}
    >
      <body
        suppressHydrationWarning
        className={`${plusJakarta.variable} ${notoSinhala.variable} antialiased bg-[var(--bg)] text-[var(--ink)] min-h-screen flex flex-col`}
      >
        <LanguageProvider>
          <AuthProvider>
            <AppShell>{children}</AppShell>
          </AuthProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}