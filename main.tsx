import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Volume2, CheckCircle2, XCircle } from 'lucide-react';
import { Word, TOPICS } from '../data';
import { speak } from '../lib/speech';
import { cn } from '../lib/utils';

interface QuizViewProps {
  word: Word;
  onComplete: (correct: boolean) => void;
}

export function QuizView({ word, onComplete }: QuizViewProps) {
  const [options, setOptions] = useState<string[]>([]);
  const [selected, setSelected] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<'none' | 'correct' | 'incorrect'>('none');

  useEffect(() => {
    if (word.quizOptions && word.quizOptions.length > 0) {
      setOptions([...word.quizOptions].sort(() => 0.5 - Math.random()));
    } else {
      // Generate 3 distinct typos for the target word
      const distractors = new Set<string>();
      let attempts = 0;
      
      while (distractors.size < 3 && attempts < 20) {
        const typo = generateTypo(word.text);
        if (typo !== word.text.toLowerCase()) {
          distractors.add(typo);
        }
        attempts++;
      }

      // Fallback if we can't generate enough unique typos (unlikely for Movers vocab)
      while (distractors.size < 3) {
        distractors.add(word.text + (distractors.size + 1));
      }

      setOptions([...Array.from(distractors), word.text].sort(() => 0.5 - Math.random()));
    }
    
    setSelected(null);
    setFeedback('none');
    speak(word.text);
  }, [word]);

  function generateTypo(text: string): string {
    const chars = text.toLowerCase().split('');
    const type = Math.floor(Math.random() * 4);

    switch (type) {
      case 0: // Swap two adjacent characters
        if (chars.length > 1) {
          const idx = Math.floor(Math.random() * (chars.length - 1));
          [chars[idx], chars[idx + 1]] = [chars[idx + 1], chars[idx]];
        }
        break;
      case 1: // Double a character
        const idx2 = Math.floor(Math.random() * chars.length);
        chars.splice(idx2, 0, chars[idx2]);
        break;
      case 2: // Remove a character
        if (chars.length > 3) {
          const idx3 = Math.floor(Math.random() * chars.length);
          chars.splice(idx3, 1);
        } else {
          // Fallback to swap if word is too short
          const idx = Math.floor(Math.random() * (chars.length - 1));
          [chars[idx], chars[idx + 1]] = [chars[idx + 1], chars[idx]];
        }
        break;
      case 3: // Replace a vowel
        const vowels = ['a', 'e', 'i', 'o', 'u'];
        const vowelIndices = chars.map((c, i) => vowels.includes(c) ? i : -1).filter(i => i !== -1);
        if (vowelIndices.length > 0) {
          const idx4 = vowelIndices[Math.floor(Math.random() * vowelIndices.length)];
          const currentVowel = chars[idx4];
          const otherVowels = vowels.filter(v => v !== currentVowel);
          chars[idx4] = otherVowels[Math.floor(Math.random() * otherVowels.length)];
        } else {
          // Fallback to double if no vowels
          const idx = Math.floor(Math.random() * chars.length);
          chars.splice(idx, 0, chars[idx]);
        }
        break;
    }
    
    return chars.join('');
  }

  const handleSelect = (option: string) => {
    if (selected) return;
    setSelected(option);
    if (option === word.text) {
      setFeedback('correct');
      setTimeout(() => onComplete(true), 1500);
    } else {
      setFeedback('incorrect');
      setTimeout(() => onComplete(false), 1500);
    }
  };

  return (
    <div className="max-w-xl mx-auto p-6 space-y-8">
      <div className="text-center space-y-4">
        <h2 className="text-2xl font-bold text-gray-700">Choose the Correct Spelling!</h2>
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

      <div className="grid grid-cols-1 gap-4">
        {options.map((option, index) => (
          <motion.button
            key={index}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => handleSelect(option)}
            className={cn(
              "p-6 rounded-3xl border-4 text-2xl font-bold transition-all flex items-center justify-between",
              selected === option
                ? option === word.text
                  ? "border-green-400 bg-green-50 text-green-700"
                  : "border-red-400 bg-red-50 text-red-700"
                : selected && option === word.text
                ? "border-green-400 bg-green-50 text-green-700"
                : "border-blue-100 bg-white text-gray-700 hover:border-blue-300 shadow-md"
            )}
          >
            {option}
            {selected === option && (
              option === word.text ? <CheckCircle2 className="w-8 h-8" /> : <XCircle className="w-8 h-8" />
            )}
            {selected && option === word.text && option !== selected && (
              <CheckCircle2 className="w-8 h-8" />
            )}
          </motion.button>
        ))}
      </div>
    </div>
  );
}
