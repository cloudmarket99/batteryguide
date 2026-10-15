import type { Metadata } from "next";
import { Noto_Sans_KR } from "next/font/google";
import "./globals.css";
import { TopBar, Header, Footer } from "@/components/sites/dansuim/chrome";

const noto = Noto_Sans_KR({
  variable: "--font-noto",
  subsets: ["latin"],
  weight: ["400", "500", "700", "800"],
});

export const metadata: Metadata = {
  title: { default: "단심 | 산업용 배터리 설치·차량용 배터리 전문기업", template: "%s | 단심" },
  description:
    "단심(주식회사 단심)은 차량용 배터리, 산업용 배터리 설치와 UPS 배터리의 정품 공급·교체·정기 관리를 지원하는 배터리 전문기업입니다.",
  icons: { icon: "/sites/dansuim/icon.png", apple: "/sites/dansuim/apple-icon.png" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko" className={`${noto.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-white text-ink">
        <TopBar />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
