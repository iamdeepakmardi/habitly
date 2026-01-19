import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Analytics } from '@vercel/analytics/react';
import Providers from './providers';

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport = {
  themeColor: "#6366F1",
  width: "device-width",
  initialScale: 1,
};

export const metadata = {
  title: "Habitly – Modern Habit Tracker & Analytics",
  description: "Track your habits, visualize your progress with heatmaps and analytics, and build lasting routines. Free and Pro plans. Secure, fast, and beautifully designed.",
  manifest: "/manifest.json",
  openGraph: {
    title: "Habitly – Modern Habit Tracker & Analytics",
    description: "Track your habits, visualize your progress with heatmaps and analytics, and build lasting routines. Free and Pro plans. Secure, fast, and beautifully designed.",
    url: "https://habitly-tau.vercel.app/",
    siteName: "Habitly",
    images: [
      {
        url: "/logo.svg",
        width: 512,
        height: 512,
        alt: "Habitly Logo",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Habitly – Modern Habit Tracker & Analytics",
    description: "Track your habits, visualize your progress with heatmaps and analytics, and build lasting routines. Free and Pro plans. Secure, fast, and beautifully designed.",
    site: "@yourtwitterhandle",
    images: [
      "/logo.svg"
    ],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Providers>
        {children}
          <Analytics />
        </Providers>
      </body>
    </html>
  );
}
