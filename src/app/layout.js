import { Lora, Playfair_Display } from "next/font/google";
import "./globals.css";

const lora = Lora({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const playfair = Playfair_Display({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
});

export const metadata = {
  title: "AURA Estates | Luxury Real Estate & Properties",
  description: "Explore curated lists of premium properties and architectural masterpieces. Find your sanctuary with AURA.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${lora.variable} ${playfair.variable}`}>
      <body>{children}</body>
    </html>
  );
}
