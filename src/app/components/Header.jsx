'use client';
import React from "react";
import Link from 'next/link';

export default function Header() {
  return (
    <header className="bg-blue-500 text-white p-4 shadow-md">
      <div className="max-w-5xl mx-auto flex justify-between items-center">
        <h1 className="text-xl font-bold">Quiz App</h1>
        <nav className="flex gap-4">
          <Link href="/" className="hover:underline">Home</Link>
          <Link href="/quiz" className="hover:underline">Start Quiz</Link>
        </nav>
      </div>
    </header>
  );
}
