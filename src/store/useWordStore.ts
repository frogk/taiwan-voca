import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface Word {
  id: number;
  chinese: string;
  pinyin: string;
  korean: string;
  category: string;
}

interface WordState {
  words: Word[];
  shuffledWords: Word[];
  wrongWords: number[];
  isLoading: boolean;
  fetchWords: () => Promise<void>;
  shuffleWords: (category?: string) => void;
  toggleWrongWord: (id: number) => void;
  getWrongWordsList: () => Word[];
}

export const useWordStore = create<WordState>()(
  persist(
    (set, get) => ({
      words: [],
      shuffledWords: [],
      wrongWords: [],
      isLoading: false,

      fetchWords: async () => {
        set({ isLoading: true });
        try {
          const response = await fetch('/data/words.json');
          const data = await response.json();
          set({ words: data, isLoading: false });
        } catch (error) {
          console.error("단어를 불러오는데 실패했습니다:", error);
          set({ isLoading: false });
        }
      },
      shuffleWords: (category) => {
        const allWords = get().words;
        const filtered = category 
          ? allWords.filter(w => w.category === category)
          : [...allWords];
        
        for (let i = filtered.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [filtered[i], filtered[j]] = [filtered[j], filtered[i]];
        }
        set({ shuffledWords: filtered });
      },
      toggleWrongWord: (id) => set((state) => ({
        wrongWords: state.wrongWords.includes(id)
          ? state.wrongWords.filter(wordId => wordId !== id)
          : [...state.wrongWords, id]
      })),
      getWrongWordsList: () => {
        const state = get();
        return state.words.filter(word => state.wrongWords.includes(word.id));
      }
    }),
    { 
      name: 'taiwan-voca-storage',
      partialize: (state) => ({ wrongWords: state.wrongWords })
    }
  )
);