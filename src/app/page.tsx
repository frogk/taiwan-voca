'use client';

import { useEffect, useState } from 'react';
import { useWordStore } from '@/store/useWordStore';
import FlashCard from '@/components/FlashCard';
import Link from 'next/link';
import { BookOpen, RefreshCcw, Utensils, MessageCircle } from 'lucide-react';

export default function Home() {
  const { words, shuffledWords, wrongWords, fetchWords, shuffleWords, isLoading } = useWordStore();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [mounted, setMounted] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  useEffect(() => {
    setMounted(true);
    fetchWords();
  }, [fetchWords]);

  if (!mounted) return null;

  // 카테고리 선택 전 화면
  if (!selectedCategory) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6">
        <h1 className="text-3xl font-black text-slate-800 mb-2">대만여행 마스터</h1>
        <p className="text-slate-500 mb-10">어떤 단어를 먼저 공부할까요?</p>
        
        <div className="grid grid-cols-1 gap-4 w-full max-w-sm">
          <button 
            onClick={() => { setSelectedCategory('음식'); shuffleWords('음식'); }}
            className="flex items-center gap-4 bg-white p-6 rounded-2xl shadow-sm border-2 border-transparent hover:border-blue-500 transition-all text-left"
          >
            <div className="bg-orange-100 p-3 rounded-xl text-orange-600"><Utensils /></div>
            <div>
              <p className="font-bold text-lg">음식</p>
              <p className="text-sm text-slate-400">메뉴, 재료, 맛 표현</p>
            </div>
          </button>

          <button 
            onClick={() => { setSelectedCategory('회화'); shuffleWords('회화'); }}
            className="flex items-center gap-4 bg-white p-6 rounded-2xl shadow-sm border-2 border-transparent hover:border-blue-500 transition-all text-left"
          >
            <div className="bg-blue-100 p-3 rounded-xl text-blue-600"><MessageCircle /></div>
            <div>
              <p className="font-bold text-lg">회화</p>
              <p className="text-sm text-slate-400">주문, 인사, 필수 문장</p>
            </div>
          </button>
          
          <button 
            onClick={() => { setSelectedCategory('전체'); shuffleWords(); }}
            className="mt-4 text-slate-400 text-sm underline"
          >
            모든 단어 섞어서 보기
          </button>
        </div>
      </div>
    );
  }

  const currentWord = shuffledWords[currentIndex];
  if (!currentWord) return null;

  return (
    <main className="min-h-screen bg-slate-50 flex flex-col items-center pt-10 pb-24 px-6">
      <header className="mb-10 text-center relative w-full max-w-sm">
        <button 
          onClick={() => setSelectedCategory(null)}
          className="absolute left-0 top-1 text-xs font-bold text-slate-400 border-b border-slate-300"
        >
          카테고리 변경
        </button>
        <h1 className="text-xl font-black text-slate-800 tracking-tight">{selectedCategory} 학습 중</h1>
        <div className="mt-2 text-xs text-slate-400 font-bold">
          {currentIndex + 1} / {shuffledWords.length}
        </div>
      </header>

      <FlashCard word={currentWord} key={`${selectedCategory}-${currentWord.id}`} />

      <div className="flex gap-4 mt-8 w-full max-w-sm">
        <button 
          disabled={currentIndex === 0}
          onClick={() => setCurrentIndex(prev => prev - 1)}
          className="flex-1 py-4 bg-white border border-gray-200 rounded-2xl disabled:opacity-30 font-bold"
        >이전</button>
        <button 
          disabled={currentIndex === shuffledWords.length - 1}
          onClick={() => setCurrentIndex(prev => prev + 1)}
          className="flex-1 py-4 bg-slate-800 text-white rounded-2xl disabled:opacity-30 font-bold"
        >다음</button>
      </div>

      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 h-20 px-10 flex items-center justify-around z-50">
        <button onClick={() => setSelectedCategory(null)} className="flex flex-col items-center gap-1 text-blue-600">
          <BookOpen size={24} />
          <span className="text-[10px] font-bold">학습하기</span>
        </button>
        <Link href="/review" className="flex flex-col items-center gap-1 text-slate-400">
          <div className="relative">
            <RefreshCcw size={24} />
            {wrongWords.length > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                {wrongWords.length}
              </span>
            )}
          </div>
          <span className="text-[10px] font-bold">복습모드</span>
        </Link>
      </nav>
    </main>
  );
}