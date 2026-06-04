import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AIU Wealth Growth Simulator",
  description:
    "A Web3-style AIU wealth network simulation calculator for educational demonstration only.",
  icons: {
    icon: "/icon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
