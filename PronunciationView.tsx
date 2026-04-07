import { motion } from 'motion/react';
import { Star, Trophy, Flame, BookOpen } from 'lucide-react';
import { Progress } from '../hooks/useProgress';

interface HeaderProps {
  progress: Progress;
  onShowDashboard: () => void;
  onGoHome: () => void;
}

export function Header({ progress, onShowDashboard, onGoHome }: HeaderProps) {
  return (
    <header className="bg-white border-b-4 border-yellow-400 p-4 sticky top-0 z-50">
      <div className="max-w-4xl mx-auto flex items-center justify-between">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onGoHome}
          className="flex items-center gap-2"
        >
          <div className="bg-yellow-400 p-2 rounded-xl shadow-sm">
            <BookOpen className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-blue-600 tracking-tight hidden sm:block">
            Spellmaster
          </h1>
        </motion.button>

        <div className="flex items-center gap-4 sm:gap-6">
          <div className="flex items-center gap-1 bg-orange-100 px-3 py-1 rounded-full">
            <Flame className="w-5 h-5 text-orange-500 fill-orange-500" />
            <span className="font-bold text-orange-700">{progress.streak}</span>
          </div>
          
          <div className="flex items-center gap-1 bg-yellow-100 px-3 py-1 rounded-full">
            <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
            <span className="font-bold text-yellow-700">{progress.totalStars}</span>
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onShowDashboard}
            className="bg-blue-500 text-white p-2 rounded-xl shadow-md hover:bg-blue-600 transition-colors"
          >
            <Trophy className="w-6 h-6" />
          </motion.button>
        </div>
      </div>
    </header>
  );
}
