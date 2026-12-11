import { Analytics } from "@vercel/analytics/next";
import type { Metadata, Viewport } from "next";
import { ogImage } from "@/lib/og";
import { geist, satisar } from "@/fonts";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { SITE } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: `${SITE.name}: the script of Kashmir`, template: `%s · ${SITE.name}` },
  description: SITE.description,
  applicationName: SITE.name,
  authors: [{ name: SITE.guideAuthor }],
  creator: SITE.guideAuthor,
  category: "education",
  keywords: SITE.keywords,
  // Stop iOS from turning numerals and dates into phone links.
  formatDetection: { telephone: false, date: false, address: false, email: false },
  // Fallback for pages without their own tags (each page sets its own via pageMeta).
  openGraph: {
    type: "website",
    siteName: SITE.name,
    locale: "en_GB",
    images: [{ url: ogImage("home"), width: 1200, height: 630, alt: SITE.name }],
  },
  twitter: { card: "summary_large_image", creator: SITE.twitterHandle },
  appleWebApp: { title: SITE.name, statusBarStyle: "default" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#faf6ee" },
    { media: "(prefers-color-scheme: dark)", color: "#16120e" },
  ],
  colorScheme: "light dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // suppressHydrationWarning: the inline script below may add data-in-app before React hydrates.
    <html lang="en" className={`${geist.variable} ${satisar.variable} h-full antialiased`} suppressHydrationWarning>
      <head>
        {/* Inside the Learn Sharada app: hide "get the app" promos before the first paint. */}
        <script dangerouslySetInnerHTML={{ __html: `if(/LearnSharadaApp/.test(navigator.userAgent))document.documentElement.dataset.inApp=""` }} />
      </head>
      <body className="flex min-h-full flex-col font-sans">
        <SiteHeader />
        <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-10">{children}</main>
        <SiteFooter />
        <Analytics />
      </body>
    </html>
  );
}
