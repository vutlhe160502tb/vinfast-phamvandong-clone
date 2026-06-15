import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FloatingContacts } from "@/components/FloatingContacts";
import "./globals.css";

export const metadata: Metadata = {
  title: "VinFast HTA Hai Bà Trưng | Đại Lý VinFast Chính Hãng Hà Nội",
  description:
    "Clone giao diện VinFast HTA Hai Bà Trưng bằng Next.js, dữ liệu frontend mock."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
        <FloatingContacts />
      </body>
    </html>
  );
}
