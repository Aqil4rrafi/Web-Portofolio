import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { portfolio, WEBSITE_URL } from "@/src/data/portfolio";
import { siteDescription, siteTitle } from "@/src/data/seo";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const prefsInitScript = `(() => {
  try {
    const savedTheme = localStorage.getItem("portfolio-theme");
    document.documentElement.dataset.theme = savedTheme === "light" ? "light" : "dark";
    const savedMotion = localStorage.getItem("portfolio-motion");
    document.documentElement.dataset.motion = savedMotion === "paused" ? "paused" : "running";
  } catch {
    document.documentElement.dataset.theme = "dark";
    document.documentElement.dataset.motion = "running";
  }
})();`;

export const metadata: Metadata = {
  metadataBase: new URL(WEBSITE_URL),
  title: siteTitle,
  description: siteDescription,
  alternates: { canonical: WEBSITE_URL },
  authors: [{ name: portfolio.profile.name, url: WEBSITE_URL }],
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION,
  },
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    url: WEBSITE_URL,
    siteName: portfolio.profile.name,
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/og.png",
        width: 1733,
        height: 907,
        alt: "Aqila Kresna Arrafi: Electrical Engineering, IoT & AI Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: ["/og.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="dark"
      data-motion="running"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: prefsInitScript }} />
      </head>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
