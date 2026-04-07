import { useState, type ReactNode } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronRight, CheckCircle, Award, ArrowLeft, Book, Mic, HelpCircle } from 'lucide-react';
import { Topic } from '../data';
import { DictationView } from './DictationView';
import { PronunciationView } from './PronunciationView';
import { QuizView } from './QuizView';
import confetti from 'canvas-confetti';
import { cn } from '../lib/utils';

interface LearningModuleProps {
  topic: Topic;
  onComplete: (wordId: string, pronunciationScore?: number) => void;
  onIncorrect: (wordId: string) => void;
  onExit: () => void;
}

type Step = 'dictation' | 'pronunciation' | 'quiz' | 'summary';

export function LearningModule({ topic, onComplete, onIncorrect, onExit }: LearningModuleProps) {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [step, setStep] = useState<Step>('dictation');
  const [wordScores, setWordScores] = useState<Record<string, number>>({});

  const currentWord = topic.words[currentWordIndex];

  const handleDictationComplete = () => {
    setStep('pronunciation');
  };

  const handlePronunciationComplete = (score: number) => {
    setWordScores(prev => ({ ...prev, [currentWord.id]: score }));
    setStep('quiz');
  };

  const handleQuizComplete = (correct: boolean) => {
    if (correct) {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#FFD700', '#FFA500', '#00BFFF', '#32CD32']
      });
    } else {
      onIncorrect(currentWord.id);
    }
    
    onComplete(currentWord.id, wordScores[currentWord.id]);
    setStep('summary');
  };

  const nextWord = () => {
    if (currentWordIndex < topic.words.length - 1) {
      setCurrentWordIndex(prev => prev + 1);
      setStep('dictation');
    } else {
      onExit();
    }
  };

  return (
    <div className="min-h-[calc(100vh-80px)] bg-blue-50/50 p-4 sm:p-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <button
            onClick={onExit}
            className="flex items-center gap-2 text-gray-500 font-bold hover:text-blue-600 transition-colors"
          >
            <ArrowLeft className="w-6 h-6" /> Exit Topic
          </button>
          <div className="bg-white px-4 py-2 rounded-full shadow-sm border-2 border-blue-100 flex items-center gap-2">
            <span className="text-blue-600 font-black">{currentWordIndex + 1}</span>
            <span className="text-gray-400">/</span>
            <span className="text-gray-600 font-bold">{topic.words.length}</span>
          </div>
        </div>

        <div className="bg-white rounded-[3rem] shadow-xl border-b-8 border-gray-200 overflow-hidden min-h-[500px] flex flex-col">
          <div className="bg-blue-500 p-4 flex justify-center gap-4 sm:gap-8">
            <StepIndicator active={step === 'dictation'} icon={<Book className="w-5 h-5" />} label="Spell" />
            <StepIndicator active={step === 'pronunciation'} icon={<Mic className="w-5 h-5" />} label="Speak" />
            <StepIndicator active={step === 'quiz'} icon={<HelpCircle className="w-5 h-5" />} label="Quiz" />
          </div>

          <div className="flex-1 flex flex-col justify-center py-8">
            <AnimatePresence mode="wait">
              {step === 'dictation' && (
                <motion.div key="dictation" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                  <DictationView word={currentWord} onCorrect={handleDictationComplete} onIncorrect={() => onIncorrect(currentWord.id)} />
                </motion.div>
              )}
              {step === 'pronunciation' && (
                <motion.div key="pronunciation" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                  <PronunciationView word={currentWord} onComplete={handlePronunciationComplete} />
                </motion.div>
              )}
              {step === 'quiz' && (
                <motion.div key="quiz" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                  <QuizView word={currentWord} onComplete={handleQuizComplete} />
                </motion.div>
              )}
              {step === 'summary' && (
                <motion.div key="summary" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center space-y-8 p-8">
                  <div className="relative inline-block">
                    <Award className="w-32 h-32 text-yellow-400 mx-auto" />
                    <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ repeat: Infinity }} className="absolute -top-2 -right-2 bg-green-500 text-white p-2 rounded-full">
                      <CheckCircle className="w-8 h-8" />
                    </motion.div>
                  </div>
                  <div className="space-y-2">
                    <h2 className="text-4xl font-black text-gray-800">Word Mastered!</h2>
                    <p className="text-2xl font-bold text-blue-600">"{currentWord.text}"</p>
                  </div>
                  <div className="flex justify-center gap-4">
                    <div className="bg-yellow-50 p-4 rounded-2xl border-2 border-yellow-200">
                      <p className="text-sm font-bold text-yellow-600 uppercase">Pronunciation</p>
                      <p className="text-3xl font-black text-yellow-700">{wordScores[currentWord.id] || 0}</p>
                    </div>
                    <div className="bg-green-50 p-4 rounded-2xl border-2 border-green-200">
                      <p className="text-sm font-bold text-green-600 uppercase">Stars Earned</p>
                      <p className="text-3xl font-black text-green-700">+15</p>
                    </div>
                  </div>
                  <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={nextWord} className="bg-blue-500 text-white px-12 py-5 rounded-3xl font-bold text-2xl shadow-xl hover:bg-blue-600 transition-all flex items-center gap-3 mx-auto">
                    {currentWordIndex < topic.words.length - 1 ? (
                      <>Next Word <ChevronRight className="w-8 h-8" /></>
                    ) : (
                      <>Finish Topic <Award className="w-8 h-8" /></>
                    )}
                  </motion.button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}

function StepIndicator({ active, icon, label }: { active: boolean; icon: ReactNode; label: string }) {
  return (
    <div className={cn(
      "flex items-center gap-2 px-4 py-2 rounded-full transition-all",
      active ? "bg-white text-blue-600 shadow-md" : "text-blue-100 opacity-60"
    )}>
      {icon}
      <span className="font-bold hidden sm:inline">{label}</span>
    </div>
  );
}
