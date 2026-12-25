import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Abhishek Honmute | Backend Engineer",
  description:
    "Portfolio of Abhishek Honmute, a backend engineer at Citi focused on Java, Spring Boot microservices, and distributed systems.",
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