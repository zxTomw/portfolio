import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Navbar } from "@/components/ui/navbar";
import { Footer } from "@/components/ui/footer";
import { getSiteSettings } from "@/lib/cms";
import "../globals.css";
import "../portfolio.css";

const geist = localFont({
  src: "../fonts/GeistVF.woff",
  variable: "--font-geist",
  display: "swap",
});
const geistMono = localFont({
  src: "../fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Tom Wang — A little space for big ideas",
  icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" },
  description:
    "I'm Tom, a computer science co-op student at Waterloo, software engineering intern at Faire, and research assistant with Castorini. Explore my work in browser-native AI, reliable systems, and thoughtful interfaces.",
  openGraph: {
    title: "Tom Wang — A little space for big ideas",
    description:
      "Browser-native AI, reliable systems, and thoughtful interfaces. Step inside my interactive workspace.",
    type: "website",
  },
};

export const viewport: Viewport = { themeColor: "#f7f6f0" };
export const dynamic = "force-dynamic";

export default async function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const links = await getSiteSettings();

  return (
    <html lang="en">
      <body className={`${geist.variable} ${geistMono.variable}`}>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <Navbar />
        {children}
        <Footer links={links} />
        <SpeedInsights />
        <Analytics />
      </body>
    </html>
  );
}
