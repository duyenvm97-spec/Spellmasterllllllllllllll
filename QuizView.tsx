import { motion } from 'motion/react';
import { Topic, TOPICS } from '../data';
import { Progress } from '../hooks/useProgress';
import { cn } from '../lib/utils';

interface TopicSelectorProps {
  onSelectTopic: (topic: Topic) => void;
  progress: Progress;
}

export function TopicSelector({ onSelectTopic, progress }: TopicSelectorProps) {
  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">
        Choose a Topic! 🌟
      </h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
        {TOPICS.map((topic, index) => {
          const learnedInTopic = topic.words.filter(w => progress.learnedWords.includes(w.id)).length;
          const totalInTopic = topic.words.length;
          const isCompleted = learnedInTopic === totalInTopic;

          return (
            <motion.button
              key={topic.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ scale: 1.05, rotate: 2 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onSelectTopic(topic)}
              className={cn(
                "bg-white p-6 rounded-3xl shadow-lg border-b-8 transition-all flex flex-col items-center gap-3 group relative overflow-hidden",
                isCompleted ? "border-green-400" : "border-gray-200 hover:border-blue-400"
              )}
            >
              {isCompleted && (
                <div className="absolute top-2 right-2 bg-green-500 text-white rounded-full p-1 shadow-sm">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
              )}
              
              <span className="text-5xl group-hover:scale-110 transition-transform">
                {topic.icon}
              </span>
              <div className="text-center">
                <span className="font-bold text-lg text-gray-700 block">
                  {topic.name}
                </span>
                <span className="text-xs font-bold text-gray-400">
                  {learnedInTopic}/{totalInTopic} words
                </span>
              </div>

              <div className="w-full bg-gray-100 h-2 rounded-full mt-2 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${(learnedInTopic / totalInTopic) * 100}%` }}
                  className={cn(
                    "h-full",
                    isCompleted ? "bg-green-500" : "bg-blue-500"
                  )}
                />
              </div>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
