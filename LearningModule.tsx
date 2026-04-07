import { motion } from 'motion/react';
import { Trophy, Star, Book, XCircle, TrendingUp, Trash2 } from 'lucide-react';
import { Progress } from '../hooks/useProgress';
import { TOPICS } from '../data';

interface DashboardProps {
  progress: Progress;
  onClose: () => void;
  onReset: () => void;
}

export function Dashboard({ progress, onClose, onReset }: DashboardProps) {
  const totalWords = TOPICS.reduce((acc, t) => acc + t.words.length, 0);
  const learnedCount = progress.learnedWords.length;
  const accuracy = totalWords > 0 ? Math.round((learnedCount / totalWords) * 100) : 0;

  const recentWords = progress.learnedWords.slice(-5).reverse();
  const allWords = TOPICS.flatMap(t => t.words);

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white rounded-3xl w-full max-w-2xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh]"
      >
        <div className="bg-blue-500 p-6 text-white flex justify-between items-center">
          <div className="flex items-center gap-3">
            <Trophy className="w-8 h-8 text-yellow-300" />
            <h2 className="text-2xl font-bold">Your Progress</h2>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white/20 rounded-full transition-colors">
            <XCircle className="w-8 h-8" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-8">
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-yellow-50 p-4 rounded-2xl border-2 border-yellow-200 flex flex-col items-center">
              <Star className="w-8 h-8 text-yellow-500 mb-2" />
              <span className="text-3xl font-black text-yellow-700">{progress.totalStars}</span>
              <span className="text-sm font-bold text-yellow-600">Total Stars</span>
            </div>
            <div className="bg-green-50 p-4 rounded-2xl border-2 border-green-200 flex flex-col items-center">
              <TrendingUp className="w-8 h-8 text-green-500 mb-2" />
              <span className="text-3xl font-black text-green-700">{accuracy}%</span>
              <span className="text-sm font-bold text-green-600">Accuracy</span>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2">
              <Book className="w-6 h-6 text-blue-500" />
              Words Learned ({learnedCount}/{totalWords})
            </h3>
            <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${(learnedCount / totalWords) * 100}%` }}
                className="bg-blue-500 h-full"
              />
            </div>
          </div>

          {recentWords.length > 0 && (
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-gray-800">Recently Learned</h3>
              <div className="flex flex-wrap gap-2">
                {recentWords.map(id => {
                  const word = allWords.find(w => w.id === id);
                  return (
                    <span key={id} className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full font-bold">
                      {word?.text}
                    </span>
                  );
                })}
              </div>
            </div>
          )}

          {Object.keys(progress.incorrectWords).length > 0 && (
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-red-600">Needs Practice</h3>
              <div className="flex flex-wrap gap-2">
                {Object.entries(progress.incorrectWords)
                  .sort(([, a], [, b]) => b - a)
                  .slice(0, 5)
                  .map(([id, count]) => {
                    const word = allWords.find(w => w.id === id);
                    return (
                      <span key={id} className="bg-red-100 text-red-700 px-4 py-2 rounded-full font-bold flex items-center gap-2">
                        {word?.text} <span className="bg-red-200 px-2 rounded-full text-xs">{count}x</span>
                      </span>
                    );
                  })}
              </div>
            </div>
          )}

          <div className="pt-6 border-t border-gray-100">
            <button
              onClick={onReset}
              className="w-full flex items-center justify-center gap-2 p-4 text-red-500 font-bold hover:bg-red-50 rounded-2xl transition-colors"
            >
              <Trash2 className="w-5 h-5" />
              Reset All Progress
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
