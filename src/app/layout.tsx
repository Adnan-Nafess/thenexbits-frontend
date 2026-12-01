import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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

export const metadata: Metadata = {
  metadataBase: new URL("https://thenexbit.com"),
  title: {
    default: "The Nexbit | Digital Security",
    template: "%s | The Nexbit",
  },
  description:
    "Discover The Nexbit. Explore desktop security information, product features, plans and download guidance.",
  applicationName: "The Nexbit",
  openGraph: {
    title: "The Nexbit | Digital Security",
    description:
      "Explore security products and digital safety information from The Nexbit.",
    url: "https://thenexbit.com",
    siteName: "The Nexbit",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className="min-h-screen bg-white font-sans text-[#101b38] antialiased">
        <a
          href="#main-content"
          className="sr-only z-[100] rounded-md bg-blue-600 p-3 text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
