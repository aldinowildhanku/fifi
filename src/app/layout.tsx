import type { Metadata } from "next";
import { Instrument_Serif, DM_Sans } from "next/font/google";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Nabiila Rahayu Fithriyyah — Tour Planner & Guide",
  description:
    "Freelance Tour Planner, Certified Tour Guide (BNSP), and Travel Marketing & Operations specialist based in Malang, East Java, Indonesia.",
  icons: {
    icon: "/icon.png",
    shortcut: "/icon.png",
    apple: "/icon.png",
  },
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
      className={`${instrumentSerif.variable} ${dmSans.variable} scroll-smooth`}
    >
      <body className="font-sans antialiased selection:bg-[#255C8C]/20 dark:selection:bg-[#6BA3D6]/25">
        {children}
      </body>
    </html>
  );
}