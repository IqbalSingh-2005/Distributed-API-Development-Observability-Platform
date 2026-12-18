import { Geist, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata = {
  title: "DADop — API Engineering, Testing & Monitoring Workspace",
  description:
    "A web-based API engineering workspace for building HTTP requests, managing collections and environments, running automated test suites, and scheduling background monitoring.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${jetbrainsMono.variable} dark h-full antialiased scroll-smooth scroll-pt-[76px]`}
    >
      <body className="min-h-full flex flex-col bg-canvas text-text-primary font-sans text-[15px] leading-relaxed overflow-x-hidden selection:bg-accent/30 selection:text-text-primary">
        {children}
      </body>
    </html>
  );
}
