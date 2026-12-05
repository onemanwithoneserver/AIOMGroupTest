import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AIOM Group",
  description: "Software that moves your business forward.",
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
