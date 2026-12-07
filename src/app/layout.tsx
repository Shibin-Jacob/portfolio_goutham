import type { Metadata } from "next";
import { Playfair, Plus_Jakarta_Sans, Source_Code_Pro } from "next/font/google";
import "./globals.css";

const playfair = Playfair({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["600", "700"],
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const sourceCodePro = Source_Code_Pro({
  variable: "--font-source-code-pro",
  subsets: ["latin"],
  weight: ["500"],
});

export const metadata: Metadata = {
  title: "Goutham Krishna A K — Visual Designer & Multimedia Content Creator",
  description:
    "Portfolio of Goutham Krishna A K — Visual Designer, Social Media Designer and Multimedia Content Creator based in Kozhikode, Kerala.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`scroll-smooth ${playfair.variable} ${plusJakartaSans.variable} ${sourceCodePro.variable}`}
    >
      <head>
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        suppressHydrationWarning
        className="bg-light-surface text-light-on-surface font-body antialiased"
      >
        {children}
      </body>
    </html>
  );
}
