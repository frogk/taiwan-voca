'use client';
import { useState, useEffect } from 'react';
import { Word, useWordStore } from '@/store/useWordStore';
import { Eye, Volume2 } from 'lucide-react';

export default function FlashCard({ word }: { word: Word }) {
  const [isFlipped, setIsFlipped] = useState(false);
  const [showPinyin, setShowPinyin] = useState(false);
  const { toggleWrongWord, wrongWords } = useWordStore();
  const isWrong = wrongWords.includes(word.id);

  const speak = (text: string) => {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'zh-TW'; 
    utterance.rate = 0.8;
    window.speechSynthesis.speak(utterance);
  };
  
  return (
    <div className="flex flex-col items-center gap-4 w-full max-w-sm mx-auto p-4">
      <div 
        onClick={() => setIsFlipped(!isFlipped)}
        className="w-full h-64 bg-white rounded-3xl shadow-xl flex flex-col items-center justify-center cursor-pointer border-2 border-gray-100 transition-all active:scale-95 relative overflow-hidden"
      >
        {!isFlipped ? (
          <div className="text-center">
            <h2 className="text-5xl font-bold mb-4 text-slate-800">{word.chinese}</h2>
            
            <div className="flex flex-col items-center gap-3" onClick={(e) => e.stopPropagation()}>
              {showPinyin ? (
                <p className="text-xl text-blue-500 font-medium">{word.pinyin}</p>
              ) : (
                <button
                  onClick={() => setShowPinyin(true)}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 text-slate-500 rounded-full text-sm"
                >
                  <Eye size={14} /> 병음 확인
                </button>
              )}

              <button
                onClick={() => speak(word.chinese)}
                className="flex items-center gap-1.5 px-4 py-2 bg-blue-50 text-blue-600 rounded-full text-sm font-bold hover:bg-blue-100"
              >
                <Volume2 size={16} /> 발음 듣기
              </button>
            </div>
          </div>
        ) : (
          <div className="text-center">
            <h2 className="text-4xl font-bold text-blue-600">{word.korean}</h2>
            <p className="mt-2 text-slate-400">{word.category}</p>
          </div>
        )}
      </div>

      <button 
        onClick={() => toggleWrongWord(word.id)}
        className={`w-full py-4 rounded-2xl font-bold transition-all shadow-sm ${
          isWrong ? 'bg-red-500 text-white' : 'bg-white text-slate-600 border'
        }`}
      >
        {isWrong ? '❤️ 오답 노트에서 해제' : '🤍 틀렸어요 (복습)'}
      </button>
    </div>
  );
}