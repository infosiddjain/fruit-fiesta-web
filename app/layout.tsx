import type { Metadata, Viewport } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { ToastProvider } from "./components/Toast";
import { SITE } from "./lib/site";

const playfair = Playfair_Display({ variable: "--font-playfair", subsets: ["latin"], weight: ["500", "600", "700"] });
const jakarta = Plus_Jakarta_Sans({ variable: "--font-jakarta", subsets: ["latin"] });

const description =
  "Six bite-sized fruit games across brain, arcade and word categories. No ads, no accounts, no tracking. Download Fruit Fiesta for iOS and Android.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: "Fruit Fiesta — Juicy mini games for sharp minds", template: "%s — Fruit Fiesta" },
  description,
  applicationName: SITE.name,
  authors: [{ name: SITE.developer }],
  creator: SITE.developer,
  publisher: SITE.developer,
  category: "games",
  keywords: [
    "fruit games", "mini games", "brain games", "memory match", "word scramble", "fruit quiz",
    "arcade games", "casual games", "puzzle games", "no ads games", "kids games", "iOS games", "Android games",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: SITE.name,
    locale: "en_US",
    url: "/",
    title: "Fruit Fiesta — Juicy mini games for sharp minds",
    description,
  },
  twitter: {
    card: "summary_large_image",
    title: "Fruit Fiesta — Juicy mini games for sharp minds",
    description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
};

export const viewport: Viewport = { themeColor: "#722f37" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${playfair.variable} ${jakarta.variable} h-full`}>
      <body className="min-h-full flex flex-col font-sans">
        <ToastProvider>{children}</ToastProvider>
      </body>
    </html>
  );
}
