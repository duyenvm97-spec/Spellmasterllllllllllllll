import { useState, useEffect } from 'react';

export interface Progress {
  learnedWords: string[];
  incorrectWords: Record<string, number>;
  pronunciationScores: Record<string, number>;
  totalStars: number;
  streak: number;
  lastPracticeDate: string | null;
}

const STORAGE_KEY = 'spellmaster_progress';

const initialProgress: Progress = {
  learnedWords: [],
  incorrectWords: {},
  pronunciationScores: {},
  totalStars: 0,
  streak: 0,
  lastPracticeDate: null,
};

export function useProgress() {
  const [progress, setProgress] = useState<Progress>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return initialProgress;
      }
    }
    return initialProgress;
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  }, [progress]);

  const addLearnedWord = (wordId: string) => {
    setProgress(prev => ({
      ...prev,
      learnedWords: prev.learnedWords.includes(wordId) 
        ? prev.learnedWords 
        : [...prev.learnedWords, wordId],
      totalStars: prev.totalStars + 5
    }));
  };

  const addIncorrectWord = (wordId: string) => {
    setProgress(prev => ({
      ...prev,
      incorrectWords: {
        ...prev.incorrectWords,
        [wordId]: (prev.incorrectWords[wordId] || 0) + 1
      }
    }));
  };

  const updatePronunciationScore = (wordId: string, score: number) => {
    setProgress(prev => ({
      ...prev,
      pronunciationScores: {
        ...prev.pronunciationScores,
        [wordId]: Math.max(prev.pronunciationScores[wordId] || 0, score)
      },
      totalStars: prev.totalStars + Math.floor(score / 10)
    }));
  };

  const updateStreak = () => {
    const today = new Date().toISOString().split('T')[0];
    if (progress.lastPracticeDate === today) return;

    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayStr = yesterday.toISOString().split('T')[0];

    setProgress(prev => ({
      ...prev,
      streak: prev.lastPracticeDate === yesterdayStr ? prev.streak + 1 : 1,
      lastPracticeDate: today
    }));
  };

  const resetProgress = () => {
    if (window.confirm('Are you sure you want to reset all your progress? This cannot be undone!')) {
      setProgress(initialProgress);
      localStorage.removeItem(STORAGE_KEY);
    }
  };

  return {
    progress,
    addLearnedWord,
    addIncorrectWord,
    updatePronunciationScore,
    updateStreak,
    resetProgress
  };
}
