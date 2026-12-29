import type { Metadata, Viewport } from "next";
import "../css/style.css";
import "../css/dark-veil.css";
import "../css/dither-veil.css";
import "../css/liquid-glass.css";
import "../css/digital-store.css";
import "../css/digital-store-page.css";
import "../css/admin.css";
import "../css/auth-split.css";
import "../css/client-portal.css";
import "../css/dashboard.css";

export const metadata: Metadata = {
  title: "BLOOM CREATIVES | Graphic Designer & Visual Design Portfolio",
  description:
    "Explore BLOOM CREATIVES — graphic design, poster design, brand identity, social media visuals and creative web design.",
  icons: { icon: "/assets/favicon-large.svg" },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
