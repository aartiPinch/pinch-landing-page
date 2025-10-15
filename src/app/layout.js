import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

// Fonts
const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

// Metadata (Server only)
export const metadata = {
  title: "Home Concierge and Lifestyle Management services",
  description: "Home Concierge and Lifestyle Management services",
  icons: { icon: "/logo.png" },
};

// RootLayout stays a Server Component
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
