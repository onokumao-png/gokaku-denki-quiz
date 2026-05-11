import QuizApp from "@/components/QuizApp";
import { JsonLdWebApp, JsonLdFaq } from "@/components/JsonLd";

export default function Home() {
  return (
    <>
      {/* JSON-LD 構造化データ — AIO (Google AI Overview) 対策 */}
      <JsonLdWebApp />
      <JsonLdFaq />
      <QuizApp />
    </>
  );
}
