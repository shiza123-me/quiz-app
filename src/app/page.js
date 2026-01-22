import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-r from-purple-400 to-pink-500 p-4">
      <h1 className="text-5xl font-bold mb-6 text-white text-center">
        Welcome to Quiz App
      </h1>
      <p className="text-white mb-6 text-center max-w-lg">
        Test your knowledge with fun quizzes. Click below to get started!
      </p>
      <Link
        href="/quiz"
        className="bg-white text-blue-500 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition"
      >
        Start Quiz
      </Link>
    </div>
  );
}
