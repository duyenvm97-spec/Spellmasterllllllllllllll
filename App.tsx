import { useState, useEffect } from 'react';
import type { FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Volume2, Send, RotateCcw, HelpCircle, CheckCircle2, XCircle } from 'lucide-react';
import { Word } from '../data';
import { speak } from '../lib/speech';
import { cn } from '../lib/utils';

interface DictationViewProps {
  word: Word;
  onCorrect: () => void;
  onIncorrect: () => void;
}

export function DictationView({ word, onCorrect, onIncorrect }: DictationViewProps) {
  const [input, setInput] = useState('');
  const [attempts, setAttempts] = useState(0);
  const [feedback, setFeedback] = useState<'none' | 'correct' | 'incorrect'>('none');
  const [showHint, setShowHint] = useState(false);

  useEffect(() => {
    setInput('');
    setAttempts(0);
    setFeedback('none');
    setShowHint(false);
    speak(word.text);
  }, [word]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    if (input.toLowerCase().trim() === word.text.toLowerCase()) {
      setFeedback('correct');
      setTimeout(onCorrect, 1500);
    } else {
      setFeedback('incorrect');
      setAttempts(prev => prev + 1);
      onIncorrect();
      if (attempts >= 1) setShowHint(true);
      setTimeout(() => setFeedback('none'), 1500);
    }
  };

  return (
    <div className="max-w-xl mx-auto p-6 space-y-8">
      <div className="text-center space-y-4">
        <h2 className="text-2xl font-bold text-gray-700">Listen and Spell!</h2>
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => speak(word.text)}
          className="bg-blue-500 text-white p-8 rounded-full shadow-xl hover:bg-blue-600 transition-all mx-auto block"
        >
          <Volume2 className="w-12 h-12" />
        </motion.button>
        <p className="text-gray-500 font-medium italic">{word.meaning}</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="relative">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type what you hear..."
            autoFocus
            className={cn(
              "w-full p-6 text-3xl font-bold text-center rounded-3xl border-4 outline-none transition-all",
              feedback === 'correct' ? "border-green-400 bg-green-50 text-green-700" :
              feedback === 'incorrect' ? "border-red-400 bg-red-50 text-red-700 animate-shake" :
              "border-blue-200 focus:border-blue-400 bg-white text-blue-700"
            )}
          />
          <AnimatePresence>
            {feedback !== 'none' && (
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0, opacity: 0 }}
                className="absolute -right-4 -top-4"
              >
                {feedback === 'correct' ? (
                  <CheckCircle2 className="w-12 h-12 text-green-500 fill-white" />
                ) : (
                  <XCircle className="w-12 h-12 text-red-500 fill-white" />
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="flex gap-4">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            className="flex-1 bg-green-500 text-white p-5 rounded-2xl font-bold text-xl shadow-lg hover:bg-green-600 flex items-center justify-center gap-2"
          >
            <Send className="w-6 h-6" /> Check
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="button"
            onClick={() => setInput('')}
            className="bg-gray-200 text-gray-600 p-5 rounded-2xl font-bold shadow-md hover:bg-gray-300"
          >
            <RotateCcw className="w-6 h-6" />
          </motion.button>
        </div>
      </form>

      <AnimatePresence>
        {showHint && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-yellow-50 border-2 border-yellow-200 p-4 rounded-2xl text-center"
          >
            <div className="flex items-center justify-center gap-2 text-yellow-700 font-bold mb-1">
              <HelpCircle className="w-5 h-5" /> Hint
            </div>
            <p className="text-2xl font-mono tracking-widest text-yellow-800">
              {word.text.split('').map((char, i) => (
                i === 0 || i === word.text.length - 1 || attempts > 2 ? char : '_'
              )).join(' ')}
            </p>
            {attempts > 2 && (
              <p className="mt-2 text-sm text-yellow-600 italic">
                The word is: <span className="font-bold">{word.text}</span>
              </p>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
