import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BLOOM CREATIVES — Building Brands. Creating Impact.",
  description: "Independent creative studio crafting distinctive brand identities and digital experiences.",
  metadataBase: new URL("https://bloom-creatives.pages.dev")
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}