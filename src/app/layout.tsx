import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "BLOOM CREATIVES — Designing the next visual era.",
    template: "%s | BLOOM CREATIVES"
  },
  description: "Independent creative design studio crafting thoughtful visual identities, digital experiences and bold design.",
  applicationName: "BLOOM CREATIVES",
  icons: {
    icon: "/assets/favicon-large.svg"
  },
  openGraph: {
    title: "BLOOM CREATIVES",
    description: "Designing the next visual era.",
    type: "website"
  }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#000000"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
