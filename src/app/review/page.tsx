'use client';
import { useWordStore } from '@/store/useWordStore';
import FlashCard from '@/components/FlashCard';
import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function ReviewPage() {
  const { getWrongWordsList } = useWordStore();
  const wrongWords = getWrongWordsList();
  const [currentIndex, setCurrentIndex] = useState(0);

  // 틀린 단어가 없을 때
  if (wrongWords.length === 0) {
    return (
      <main className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6 text-center">
        <h2 className="text-2xl font-bold text-slate-800 mb-2">복습할 단어가 없어요!</h2>
        <p className="text-slate-500 mb-8">모든 단어를 마스터하셨나요? 대단해요! 👍</p>
        <Link href="/" className="px-6 py-3 bg-slate-800 text-white rounded-xl font-bold">
          학습 모드로 돌아가기
        </Link>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-red-50 flex flex-col items-center py-10 px-6">
      <header className="mb-10 w-full max-w-sm flex items-center justify-between">
        <Link href="/" className="p-2 hover:bg-white rounded-full transition">
          <ArrowLeft size={24} />
        </Link>
        <div className="text-center flex-1">
          <h1 className="text-xl font-black text-red-600">🔥 오답 복습 모드</h1>
          <p className="text-slate-500 text-sm">남은 단어: {currentIndex + 1} / {wrongWords.length}</p>
        </div>
        <div className="w-10"></div> {/* 대칭용 공백 */}
      </header>

      {/* 현재 인덱스의 오답 카드 표시 */}
      <FlashCard word={wrongWords[currentIndex]} key={wrongWords[currentIndex].id} />

      <div className="flex gap-4 mt-8 w-full max-w-sm">
        <button 
          disabled={currentIndex === 0}
          onClick={() => setCurrentIndex(prev => prev - 1)}
          className="flex-1 py-4 bg-white border border-red-100 rounded-2xl disabled:opacity-30 shadow-sm font-bold"
        >
          이전
        </button>
        <button 
          disabled={currentIndex === wrongWords.length - 1}
          onClick={() => setCurrentIndex(prev => prev + 1)}
          className="flex-1 py-4 bg-red-500 text-white rounded-2xl disabled:opacity-30 shadow-lg shadow-red-200 font-bold"
        >
          다음
        </button>
      </div>
    </main>
  );
}