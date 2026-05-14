import { useEffect, useState } from 'react';
import { motion } from 'motion/react';

interface CanopyOpeningScreenProps {
  onNext: () => void;
}

export default function CanopyOpeningScreen({ onNext }: CanopyOpeningScreenProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(onNext, 500);
          return 100;
        }
        return prev + 2;
      });
    }, 50);

    return () => clearInterval(interval);
  }, [onNext]);

  return (
    <div className="bg-gradient-to-b from-[#e8ecff] to-[#c0ceff] relative size-full flex flex-col items-center justify-center p-6">
      <div className="text-center mb-16">
        <p className="font-['Jersey_25',sans-serif] text-[60px] text-white mb-4">
          BAMOR
        </p>
        <p className="font-['Inter',sans-serif] font-semibold text-[20px] text-white/90">
          Opening Canopy
        </p>
      </div>

      <div className="relative w-[280px] h-[280px] mb-12">
        <motion.div
          className="absolute inset-0 rounded-full border-[8px] border-white/30"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
        />

        <svg className="absolute inset-0 w-full h-full -rotate-90">
          <circle
            cx="140"
            cy="140"
            r="132"
            stroke="white"
            strokeWidth="8"
            fill="none"
            strokeDasharray={`${progress * 8.29} ${829 - progress * 8.29}`}
            className="transition-all duration-300"
          />
        </svg>

        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <p className="font-['Inter',sans-serif] font-bold text-[48px] text-white">
              {progress}%
            </p>
            <p className="font-['Inter',sans-serif] text-[16px] text-white/70">
              Progress
            </p>
          </div>
        </div>
      </div>

      <p className="font-['Inter',sans-serif] text-[15px] text-white/80 text-center max-w-[300px]">
        Please wait while the canopy opens to welcome you
      </p>
    </div>
  );
}
