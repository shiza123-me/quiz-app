"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";

function ResultContent() {
  const searchParams = useSearchParams();
  const score = searchParams.get("score");

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-r from-green-400 to-blue-500 p-4">
      <h1 className="text-4xl font-bold mb-4 text-white">Your Score</h1>
      <p className="text-2xl mb-6 text-white">
        {score} / 3
      </p>
      <Link
        href="/quiz"
        className="bg-white text-blue-500 px-6 py-3 rounded hover:bg-gray-100 transition"
      >
        Retry Quiz
      </Link>
    </div>
  );
}

export default function ResultPage() {
  return (
    <Suspense fallback={<p className="text-white text-xl">Loading...</p>}>
      <ResultContent />
    </Suspense>
  );
}
