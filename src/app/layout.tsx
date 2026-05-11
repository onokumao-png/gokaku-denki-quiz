import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const SITE_URL = "https://gokaku-denki-quiz.vercel.app";

// ── SEO + AIO メタデータ ──
export const metadata: Metadata = {
  title: {
    default: "合格電気試験問題アプリ｜第一種・第二種 無料過去問 692問",
    template: "%s｜合格電気試験問題アプリ",
  },
  description:
    "第一種・第二種電気工事士の学科試験対策に。平成31年〜令和7年度の過去問690問収録。4択形式・解説付き・スマホ対応。無料でいつでも練習できます。",
  keywords: [
    "電気工事士", "過去問", "第二種電気工事士", "第一種電気工事士",
    "学科試験", "練習問題", "無料", "スマホ", "令和7年", "2025年",
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: { canonical: SITE_URL },
  openGraph: {
    type: "website",
    locale: "ja_JP",
    url: SITE_URL,
    siteName: "合格電気試験問題アプリ",
    title: "合格電気試験問題アプリ｜第一種・第二種 無料692問",
    description: "平成31年〜令和7年度の過去問692問収録。4択・解説付き・スマホ対応。無料で電気工事士学科試験の本番対策。",
    images: [{ url: `${SITE_URL}/og-image.png`, width: 1200, height: 630, alt: "合格電気試験問題アプリ" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "合格電気試験問題アプリ｜第一種・第二種 無料692問",
    description: "平成31年〜令和7年度の過去問692問収録。4択・解説付き・スマホ対応。",
    images: [`${SITE_URL}/og-image.png`],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ja"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
