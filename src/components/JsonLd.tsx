/**
 * JSON-LD 構造化データ — AIO (Google AI Overview) 対策
 * Next.js App Router Server Component として動作
 */

const SITE_URL = "https://gokaku-denki-quiz.vercel.app";

const webAppData = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "合格電気試験問題アプリ",
  url: SITE_URL,
  description:
    "第一種・第二種電気工事士の学科試験過去問を690問収録した無料練習アプリ。平成31年〜令和7年度対応。",
  applicationCategory: "EducationApplication",
  operatingSystem: "Any",
  offers: { "@type": "Offer", price: "0", priceCurrency: "JPY" },
  inLanguage: "ja",
  author: { "@type": "Organization", name: "株式会社LuminaTech" },
});

const faqData = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "電気工事士の過去問は何年分収録していますか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "平成31年（2019年）から令和7年（2025年）まで、第一種397問・第二種293問の合計690問を収録しています。",
      },
    },
    {
      "@type": "Question",
      name: "第一種・第二種どちらの過去問も使えますか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "はい。第一種（397問）と第二種（293問）を個別またはランダム混合で練習できます。",
      },
    },
    {
      "@type": "Question",
      name: "スマートフォンで使えますか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "はい、スマホ・タブレット・PCすべて対応。インストール不要でブラウザから無料で利用できます。",
      },
    },
    {
      "@type": "Question",
      name: "学科試験に合格するには何割必要ですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "第二種・第一種ともに60点以上が合格の目安です。本アプリで繰り返し練習することで合格ラインを超えることができます。",
      },
    },
  ],
});

/** WebApplication スキーマ */
export function JsonLdWebApp() {
  return (
    // eslint-disable-next-line @next/next/no-before-interactive-script-outside-document
    <script type="application/ld+json">{webAppData}</script>
  );
}

/** FAQ スキーマ */
export function JsonLdFaq() {
  return (
    <script type="application/ld+json">{faqData}</script>
  );
}
