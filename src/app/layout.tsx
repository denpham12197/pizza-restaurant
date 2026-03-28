import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "The Pizza Company VN - Đặt Ngay Món Ngon",
  description: "Giao Hàng Tận Nơi Các Món Trứ Danh Từ The Pizza Company Ngay!",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" className={`${inter.variable} h-full antialiased`}>
      <body className={`min-h-full flex flex-col font-sans text-foreground`}>
        {children}
      </body>
    </html>
  );
}
