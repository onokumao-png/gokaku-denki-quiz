"use client";

import { useState, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  questions,
  type Category,
  CATEGORY_LABELS,
  CATEGORY_COLORS,
  type Question,
} from "@/data/questions";

// ─────────────────────────────────────────
// ユーティリティ：配列をシャッフル
// ─────────────────────────────────────────
function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

type Screen = "top" | "quiz" | "result";

const CHOICE_LABELS = ["ア", "イ", "ウ", "エ"];

// ─────────────────────────────────────────
// カテゴリ選択画面
// ─────────────────────────────────────────
function TopScreen({
  onStart,
}: {
  onStart: (category: Category | "all") => void;
}) {
  const categoryEntries = Object.entries(CATEGORY_LABELS) as [
    Category,
    string,
  ][];

  return (
    <div className="min-h-screen bg-gray-950 text-white flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-lg space-y-6">
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-bold tracking-tight">⚡ 合格電気試験問題</h1>
          <p className="text-gray-400 text-sm">
            第二種電気工事士 / 第一種電気工事士
          </p>
        </div>

        <div className="space-y-3">
          {categoryEntries.map(([key, label]) => (
            <button
              key={key}
              onClick={() => onStart(key)}
              className={`w-full py-4 px-6 rounded-xl text-left font-semibold text-white transition-all hover:scale-[1.02] active:scale-100 ${CATEGORY_COLORS[key]}`}
            >
              <span className="text-lg">{label}</span>
              <span className="block text-sm opacity-75 mt-0.5">
                {questions.filter((q) => q.category === key).length} 問収録
              </span>
            </button>
          ))}

          <button
            onClick={() => onStart("all")}
            className="w-full py-4 px-6 rounded-xl text-left font-semibold text-white bg-gradient-to-r from-orange-600 to-blue-600 transition-all hover:scale-[1.02] active:scale-100"
          >
            <span className="text-lg">🎲 ランダム（2種＋1種）</span>
            <span className="block text-sm opacity-75 mt-0.5">
              {questions.length} 問からランダム出題
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────
// クイズ画面
// ─────────────────────────────────────────
function QuizScreen({
  quizList,
  onFinish,
}: {
  quizList: Question[];
  onFinish: (score: number, answers: number[]) => void;
}) {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [answered, setAnswered] = useState(false);
  const [userAnswers, setUserAnswers] = useState<number[]>([]);

  const current = quizList[index];
  const progress = ((index) / quizList.length) * 100;

  const handleSelect = useCallback(
    (choiceIdx: number) => {
      if (answered) return;
      setSelected(choiceIdx);
      setAnswered(true);
    },
    [answered],
  );

  const handleNext = () => {
    const newAnswers = [...userAnswers, selected!];

    if (index + 1 >= quizList.length) {
      const score = newAnswers.filter(
        (ans, i) => ans === quizList[i].answer,
      ).length;
      onFinish(score, newAnswers);
      return;
    }

    setUserAnswers(newAnswers);
    setIndex((i) => i + 1);
    setSelected(null);
    setAnswered(false);
  };

  const isCorrect = answered && selected === current.answer;

  return (
    <div className="min-h-screen bg-gray-950 text-white flex flex-col p-4">
      {/* ヘッダー */}
      <div className="flex items-center justify-between mb-4 max-w-2xl mx-auto w-full">
        <span className="text-sm text-gray-400">
          {index + 1} / {quizList.length}
        </span>
        <Badge
          className={`text-white ${CATEGORY_COLORS[current.category]} border-0`}
        >
          {CATEGORY_LABELS[current.category]}
        </Badge>
        <span className="text-sm text-gray-400">{current.subject}</span>
      </div>

      <Progress value={progress} className="max-w-2xl mx-auto w-full mb-6 h-1.5 bg-gray-800" />

      {/* 問題カード */}
      <div className="max-w-2xl mx-auto w-full space-y-4 flex-1">
        <Card className="bg-gray-900 border-gray-800">
          <CardHeader>
            <CardTitle className="text-base font-normal text-gray-100 leading-relaxed">
              {current.question}
            </CardTitle>
          </CardHeader>
        </Card>

        {/* 選択肢 */}
        <div className="space-y-2">
          {current.choices.map((choice, i) => {
            const isSelected = selected === i;
            const isAnswer = i === current.answer;

            let borderColor = "border-gray-700 hover:border-gray-500";
            let bgColor = "bg-gray-900 hover:bg-gray-800";
            let labelBg = "bg-gray-700";

            if (answered) {
              if (isAnswer) {
                borderColor = "border-green-500";
                bgColor = "bg-green-950";
                labelBg = "bg-green-600";
              } else if (isSelected && !isAnswer) {
                borderColor = "border-red-500";
                bgColor = "bg-red-950";
                labelBg = "bg-red-600";
              } else {
                borderColor = "border-gray-700";
                bgColor = "bg-gray-900 opacity-50";
              }
            }

            return (
              <button
                key={i}
                onClick={() => handleSelect(i)}
                disabled={answered}
                className={`w-full flex items-center gap-3 p-3 rounded-lg border text-left transition-all ${borderColor} ${bgColor}`}
              >
                <span
                  className={`flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-sm font-bold text-white ${labelBg}`}
                >
                  {CHOICE_LABELS[i]}
                </span>
                <span className="text-sm text-gray-200">{choice}</span>
              </button>
            );
          })}
        </div>

        {/* 解説 */}
        {answered && (
          <Card
            className={`border-0 ${isCorrect ? "bg-green-900/40" : "bg-red-900/40"}`}
          >
            <CardContent className="pt-4 pb-4">
              <p className="text-sm font-bold mb-1">
                {isCorrect ? "✅ 正解！" : "❌ 不正解"}
              </p>
              <p className="text-sm text-gray-300 leading-relaxed">
                {current.explanation}
              </p>
            </CardContent>
          </Card>
        )}
      </div>

      {/* 次へボタン */}
      {answered && (
        <div className="max-w-2xl mx-auto w-full mt-4">
          <Button
            onClick={handleNext}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 text-base"
          >
            {index + 1 >= quizList.length ? "結果を見る →" : "次の問題 →"}
          </Button>
        </div>
      )}
    </div>
  );
}

// ─────────────────────────────────────────
// 結果画面
// ─────────────────────────────────────────
function ResultScreen({
  score,
  total,
  quizList,
  userAnswers,
  onRetry,
  onTop,
}: {
  score: number;
  total: number;
  quizList: Question[];
  userAnswers: number[];
  onRetry: () => void;
  onTop: () => void;
}) {
  const pct = Math.round((score / total) * 100);
  const rank =
    pct >= 80 ? "合格圏内！" : pct >= 60 ? "もう少し！" : "要復習";

  return (
    <div className="min-h-screen bg-gray-950 text-white flex flex-col items-center p-6">
      <div className="w-full max-w-2xl space-y-6 py-8">
        <div className="text-center space-y-2">
          <div className="text-6xl font-bold">{pct}点</div>
          <div className="text-xl text-gray-300">
            {total}問中 {score}問正解
          </div>
          <Badge
            className={`text-base px-4 py-1 border-0 text-white ${pct >= 80 ? "bg-green-600" : pct >= 60 ? "bg-yellow-600" : "bg-red-600"}`}
          >
            {rank}
          </Badge>
        </div>

        {/* 問題ごとの正誤一覧 */}
        <div className="space-y-2">
          <h2 className="text-sm text-gray-400 font-semibold">問題別結果</h2>
          {quizList.map((q, i) => {
            const ok = userAnswers[i] === q.answer;
            return (
              <div
                key={q.id}
                className={`flex items-start gap-3 p-3 rounded-lg border ${ok ? "border-green-800 bg-green-950/40" : "border-red-800 bg-red-950/40"}`}
              >
                <span className="text-lg flex-shrink-0">{ok ? "✅" : "❌"}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-gray-400 mb-0.5">
                    {CATEGORY_LABELS[q.category]} / {q.subject}
                  </p>
                  <p className="text-sm text-gray-200 leading-snug line-clamp-2">
                    {q.question}
                  </p>
                  {!ok && (
                    <p className="text-xs text-green-400 mt-1">
                      正解: {q.choices[q.answer]}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* ボタン */}
        <div className="flex gap-3 pt-2">
          <Button
            onClick={onRetry}
            className="flex-1 bg-blue-600 hover:bg-blue-700 text-white"
          >
            もう一度
          </Button>
          <Button
            onClick={onTop}
            variant="outline"
            className="flex-1 border-gray-600 text-gray-200 hover:bg-gray-800"
          >
            トップへ
          </Button>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────
// メインコンポーネント
// ─────────────────────────────────────────
export default function QuizApp() {
  const [screen, setScreen] = useState<Screen>("top");
  const [quizList, setQuizList] = useState<Question[]>([]);
  const [score, setScore] = useState(0);
  const [userAnswers, setUserAnswers] = useState<number[]>([]);

  const handleStart = (category: Category | "all") => {
    const pool =
      category === "all"
        ? questions
        : questions.filter((q) => q.category === category);
    setQuizList(shuffle(pool));
    setScreen("quiz");
  };

  const handleFinish = (s: number, answers: number[]) => {
    setScore(s);
    setUserAnswers(answers);
    setScreen("result");
  };

  const handleRetry = () => {
    // 同じカテゴリで再シャッフル
    setQuizList((prev) => shuffle([...prev]));
    setScore(0);
    setUserAnswers([]);
    setScreen("quiz");
  };

  if (screen === "top") return <TopScreen onStart={handleStart} />;
  if (screen === "quiz")
    return <QuizScreen quizList={quizList} onFinish={handleFinish} />;
  return (
    <ResultScreen
      score={score}
      total={quizList.length}
      quizList={quizList}
      userAnswers={userAnswers}
      onRetry={handleRetry}
      onTop={() => setScreen("top")}
    />
  );
}
