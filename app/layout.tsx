import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Welcome Home | Come Home. We’ve Got It.",
  description:
    "Personalized home-cooked meals and household assistance in the San Lorenzo Valley. Four hours of help, tailored to your home.",

  applicationName: "Welcome Home",

  openGraph: {
    title: "Welcome Home | Come Home. We’ve Got It.",
    description:
      "Home-cooked food, chores off your list, and a little more time for yourself. Locally owned and operated in the San Lorenzo Valley.",
    siteName: "Welcome Home",
    locale: "en_US",
    type: "website",
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
