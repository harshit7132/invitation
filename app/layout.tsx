import type { Metadata, Viewport } from "next";
import { Tiro_Devanagari_Hindi, Yatra_One } from "next/font/google";
import "./globals.css";

const yatraOne = Yatra_One({
  weight: "400",
  subsets: ["devanagari", "latin"],
  variable: "--font-display",
  display: "swap",
});

const tiroDevanagari = Tiro_Devanagari_Hindi({
  weight: "400",
  subsets: ["devanagari", "latin"],
  variable: "--font-body",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://radha-gopal-ras-mahotsav.vercel.app"),
  title: "श्री राधा गोपाल रस महोत्सव – निमंत्रण",
  description:
    "26 दिसम्बर 2026 से 1 जनवरी 2027 · गांधी मैदान, सरदारपुरा, जोधपुर (राज.)",
  openGraph: {
    title: "श्री राधा गोपाल रस महोत्सव",
    description: "26 दिसम्बर 2026 से 1 जनवरी 2027 · गांधी मैदान, सरदारपुरा, जोधपुर",
    type: "website",
    locale: "hi_IN",
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 675,
        alt: "श्री राधा गोपाल रस महोत्सव – निमंत्रण",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="hi"
      className={`${yatraOne.variable} ${tiroDevanagari.variable}`}
    >
      <body className="antialiased">{children}</body>
    </html>
  );
}
