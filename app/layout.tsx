import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Custom Magnetic Calendar MVP",
  description: "Create your custom magnetic fridge calendar"
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
