import type { Metadata } from "next";

const SITE_URL = "https://supertransport.vercel.app";

export const metadata: Metadata = {
    metadataBase: new URL(SITE_URL),
    title: "About Super Transport | Island-Wide Lorry Hire & Cargo Transport in Sri Lanka",
    description:
        "Super Transport provides reliable 24/7 island-wide lorry hire, cargo transport, house and office moving, refrigerated trucks, and passenger transport across all 9 provinces of Sri Lanka. Book your vehicle online now.",
    keywords: [
        "Super Transport",
        "island wide lorry service sri lanka",
        "islandwide cargo transport sri lanka",
        "book lorry online sri lanka",
        "lorry hire sri lanka",
        "house moving sri lanka",
        "office moving sri lanka",
        "cargo transport sri lanka",
        "freezer lorry sri lanka",
        "live lorry tracking sri lanka",
        "සුපර් ට්‍රාන්ස්පෝර්ට්",
        "දිවයින පුරා ලොරි සේවය",
        "භාණ්ඩ ප්‍රවාහන සේවා",
    ],
    alternates: {
        canonical: "/about",
    },
    openGraph: {
        type: "website",
        url: `${SITE_URL}/about`,
        siteName: "Super Transport",
        title: "About Super Transport | Island-Wide Lorry & Cargo Service in Sri Lanka",
        description:
            "24/7 island-wide lorry hire, cargo transport, house & office moving, refrigerated trucks, and passenger transport across Sri Lanka. Book a vehicle now.",
        locale: "en_LK",
    },
    twitter: {
        card: "summary_large_image",
        title: "About Super Transport | Island-Wide Lorry & Cargo Service",
        description:
            "24/7 island-wide lorry hire, cargo transport, house & office moving across all 9 provinces of Sri Lanka. Book your vehicle now.",
    },
    robots: { index: true, follow: true },
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}