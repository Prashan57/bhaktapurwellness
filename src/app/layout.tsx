import { JsonLd } from "@/components/JsonLd";
import { SiteLayout } from "@/components/layouts/SiteLayout";
import { ThemeProvider } from "@/context/ThemeContext";
import {
  BRAND,
  GOOGLE_SITE_VERIFICATION,
  PAGES,
  SITE_URL,
  businessJsonLd,
  websiteJsonLd,
} from "@/lib/seo";
import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import type { ReactNode } from "react";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

function buildMetadata(): Metadata {
  const metadata: Metadata = {
    metadataBase: new URL(SITE_URL),
    title: {
      default: PAGES.home.title,
      template: `%s | ${BRAND}`,
    },
    description: PAGES.home.description,
    applicationName: BRAND,
    manifest: "/manifest.webmanifest",
    icons: {
      icon: [
        {
          url: "/icons/favicon-16x16.png",
          type: "image/png",
          sizes: "16x16",
        },
        {
          url: "/icons/favicon-32x32.png",
          type: "image/png",
          sizes: "32x32",
        },
        {
          url: "/icons/favicon-48x48.png",
          type: "image/png",
          sizes: "48x48",
        },
        { url: "/favicon.ico", type: "image/x-icon", sizes: "any" },
      ],
      shortcut: "/favicon.ico",
      apple: "/icons/apple-touch-icon.png",
    },
  };

  if (GOOGLE_SITE_VERIFICATION) {
    metadata.verification = { google: GOOGLE_SITE_VERIFICATION };
  }

  return metadata;
}

export const metadata: Metadata = buildMetadata();

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#041a1b",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var theme = localStorage.getItem('theme');
                  if (theme !== 'light') {
                    document.documentElement.classList.add('dark');
                  } else {
                    document.documentElement.classList.remove('dark');
                  }
                } catch(e) {}
              })();
            `,
          }}
        />
      </head>
      <body
        className={`${inter.variable} font-sans bg-[#041a1b] text-slate-100 min-h-screen`}
      >
        <JsonLd data={businessJsonLd} />
        <JsonLd data={websiteJsonLd} />
        <ThemeProvider>
          <SiteLayout>{children}</SiteLayout>
        </ThemeProvider>
      </body>
    </html>
  );
}
