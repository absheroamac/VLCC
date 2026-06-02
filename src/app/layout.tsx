import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const halyardDisplay = localFont({
  src: [
    { path: "./fonts/HalyardDisplay-Light.otf", weight: "300", style: "normal" },
    { path: "./fonts/HalyardDisplay-Regular.otf", weight: "400", style: "normal" },
    { path: "./fonts/HalyardDisplay-Medium.otf", weight: "500", style: "normal" },
    { path: "./fonts/HalyardDisplay-SemiBold.otf", weight: "600", style: "normal" },
    { path: "./fonts/HalyardDisplay-Bold.otf", weight: "700", style: "normal" },
  ],
  variable: "--font-halyard",
  display: "swap",
});

const inter = localFont({
  src: [{ path: "./fonts/Inter-Variable.ttf", weight: "100 900", style: "normal" }],
  variable: "--font-inter",
  display: "swap",
});

const instrumentSerif = localFont({
  src: [
    { path: "./fonts/InstrumentSerif-Regular.ttf", weight: "400", style: "normal" },
    { path: "./fonts/InstrumentSerif-Italic.ttf", weight: "400", style: "italic" },
  ],
  variable: "--font-instrument",
  display: "swap",
});

export const metadata: Metadata = {
  title: "VLCC",
  description: "",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${halyardDisplay.variable} ${instrumentSerif.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  );
}
