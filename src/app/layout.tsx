import type { Metadata, Viewport } from "next"; // Viewport import kiya
import { Inter, Archivo_Black } from "next/font/google";
import "./globals.css";
import { config } from "@/data/config";

import Header from "@/components/header/header";
import Footer from "@/components/footer/footer";
import Script from "next/script";
import AppOverlays from "@/components/app-overlays";
import { Providers } from "@/components/providers";

// Step 1: Mobile responsive scaling ke liye viewport export
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1, // Optional: User ko zyada zoom karne se rokne ke liye (clean UI ke liye)
  userScalable: false,
};

export const metadata: Metadata = {
  title: config.title,
  description: config.description.long,
  keywords: config.keywords,
  authors: [{ name: config.author }],
  openGraph: {
    title: config.title,
    description: config.description.short,
    url: config.site,
    images: [
      {
        url: config.ogImg,
        width: 800,
        height: 600,
        alt: "Portfolio preview",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: config.title,
    description: config.description.short,
    images: [config.ogImg],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

const archivoBlack = Archivo_Black({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display",
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    // 'overflow-x-hidden' add kiya hai taaki mobile par horizontal scroll na aaye
    <html lang="en" className={[inter.variable, archivoBlack.variable, "font-display", "overflow-x-hidden"].join(" ")} suppressHydrationWarning>
      <head>
        <Script
          defer
          src={process.env.UMAMI_DOMAIN}
          data-website-id={process.env.UMAMI_SITE_ID}
        ></Script>
      </head>
      {/* Body mein bhi horizontal overflow check rakha hai */}
      <body className="overflow-x-hidden">
        <Providers>
          <Header />
          <main>{children}</main> {/* Main tag wrap karna better practice hai */}
          <Footer />
          <AppOverlays />
        </Providers>
      </body>
    </html>
  );
}