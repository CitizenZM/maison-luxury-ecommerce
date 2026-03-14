import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MAISON | Premium Lifestyle Designed with Craftsmanship",
  description: "Discover premium lifestyle essentials crafted with refined materials, elevated design, and thoughtful detail. Shop signature pieces, gift sets, and best sellers.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
