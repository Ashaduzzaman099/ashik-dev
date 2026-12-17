
import { SiteFooter, SiteHeader } from "@/components/layout";
import { SmoothScrollProvider } from "@/components/providers/smooth-scroll-provider";
import { ThemeProvider } from "@/components/providers/theme-provider";

import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";

import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Md. Ashaduzzaman Ashik | Software Developer",
    template: "%s | ASHIK.DEV",
  },
  description:
    "Personal portfolio of Md. Ashaduzzaman Ashik, showcasing software development, backend engineering, business automation, and practical IT solutions.",
  applicationName: "ASHIK.DEV",
  openGraph: {
    title: "Md. Ashaduzzaman Ashik | ASHIK.DEV",
    description:
      "Software Development, Backend Engineering and Business Automation.",
    siteName: "ASHIK.DEV",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Md. Ashaduzzaman Ashik | ASHIK.DEV",
    description:
      "Software Development, Backend Engineering and Business Automation.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0B1118" },
    { media: "(prefers-color-scheme: light)", color: "#F5F7FA" },
  ],
  colorScheme: "dark light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${spaceGrotesk.variable}`}
    >
      <body
        id="top"
        className="min-h-screen bg-background text-foreground antialiased"
      >
        <ThemeProvider>
          <SmoothScrollProvider>
            <SiteHeader />

            {children}

            <SiteFooter />
          </SmoothScrollProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
