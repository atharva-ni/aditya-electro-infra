import "./globals.css";
import { IBM_Plex_Sans, IBM_Plex_Sans_Condensed, IBM_Plex_Mono } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollProgress from "@/components/ScrollProgress";
import FloatingActions from "@/components/FloatingActions";
import { company } from "@/lib/data";

/* IBM Plex was drawn for IBM's engineering and technical documentation -
   the condensed cut for headings, the mono for every technical value. */
const plexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
  variable: "--font-plex-sans",
});

const plexCondensed = IBM_Plex_Sans_Condensed({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
  variable: "--font-plex-condensed",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
  variable: "--font-plex-mono",
});

// TODO: swap in the real domain once the site is live.
const SITE = "https://www.adityaelectroinfra.com";

export const metadata = {
  metadataBase: new URL(SITE),
  title: {
    default: "Solar EPC & Electrical Infrastructure | Aditya Electro Infra",
    template: "%s | Aditya Electro Infra",
  },
  description:
    "Solar EPC and Electrical Infrastructure company specialising in high-voltage electrical works, transformer installation, substation bay works, utility-scale solar farms, microgrids and BESS. Serving Maharashtra, Gujarat & Madhya Pradesh.",
  keywords: [
    "solar EPC",
    "electrical infrastructure",
    "substation contractor",
    "transformer installation",
    "HT LT transmission lines",
    "solar park EPC",
    "BESS integration",
    "open access solar",
    "MSEDCL contractor",
    "Nashik electrical contractor",
    "Aditya Electro Infra",
    "Aditya Electroinfra",
  ],
  authors: [{ name: company.name }],
  creator: company.name,
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE,
    siteName: company.name,
    title: "Solar EPC & Electrical Infrastructure | Aditya Electro Infra",
    description:
      "Solar EPC and Electrical Infrastructure - substations, transformers, HT/LT lines, solar parks, BESS. Serving Maharashtra, Gujarat & Madhya Pradesh.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport = {
  themeColor: "#2563eb",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${plexSans.variable} ${plexCondensed.variable} ${plexMono.variable}`}
    >
      <body className="bg-paper antialiased">
        {/* Without JS the reveal animations never run, so force their resting
            state visible - the page must be complete at rest. */}
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}`}</style>
        </noscript>

        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-primary-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to content
        </a>

        <ScrollProgress />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <FloatingActions />
      </body>
    </html>
  );
}
