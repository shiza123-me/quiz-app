"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { questions } from "../components/Question";
import QuestionCard from "../components/QuestionCard";
import ProgressBar from "../components/ProgressBar";

export default function QuizPage() {
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const router = useRouter();

  const handleAnswer = (selected) => {
    if (selected === questions[current].answer) {
      setScore(score + 1);
    }

    if (current < questions.length - 1) {
      setCurrent(current + 1);
    } else {
      router.push(`/result?score=${score + (selected === questions[current].answer ? 1 : 0)}`);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-r from-purple-400 to-pink-400 p-4">
      <h1 className="text-3xl font-bold mb-6 text-white">Quiz Time!</h1>
      <ProgressBar current={current} total={questions.length} />
      <QuestionCard question={questions[current]} handleAnswer={handleAnswer} />
      <p className="mt-4 text-white">
        Question {current + 1} of {questions.length}
      </p>
    </div>
  );
}
