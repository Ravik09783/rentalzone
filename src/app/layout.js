import "./globals.css";
import localFont from "next/font/local";
import Toaster from "@/components/Toaster";

// Self-hosted variable fonts (Google Fonts' latin subsets), so builds never
// depend on fonts.googleapis.com being reachable.
const inter = localFont({
  src: "../fonts/inter-latin.woff2",
  variable: "--font-inter",
  weight: "100 900",
  display: "swap",
});
const sora = localFont({
  src: "../fonts/sora-latin.woff2",
  variable: "--font-sora",
  weight: "100 800",
  display: "swap",
});

export const metadata = {
  title: "Bhardwaj Electricals",
  description: "Event equipment rentals in the Chandigarh Tricity.",
  manifest: "/manifest.json",
  icons: { icon: "/favicon.ico" },
};

export const viewport = {
  themeColor: "#090c1f",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${sora.variable}`}>
      <body>
        {children}
        <Toaster />
      </body>
    </html>
  );
}
