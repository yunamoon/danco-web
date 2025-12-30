import "./globals.css";
import { ReactNode } from "react";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import Sidebar from "../components/layout/Sidebar";

export const metadata = {
  title: "DANCO 🧶",
  description:
    "Track your knitting progress, calculate stitches, and keep your knitting logs.",
  icons: {
    icon: "./favicon.png", // favicon
    shortcut: "./favicon.png", // ctrl+d 즐겨찾기용
  },
  openGraph: {
    title: "DANCO 🧶",
    description:
      "A knitting platform for progress tracking and stitch calculations.",
    images: ["/og-image.png"], // 나중에 OG 이미지 만들면 추가
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ko">
      <body className="min-h-screen flex flex-col">
        <Header />
        <div className="flex flex-1 container mx-auto p-4">
          <Sidebar />
          <main className="flex-1 p-4">{children}</main>
        </div>
        <Footer />
      </body>
    </html>
  );
}
