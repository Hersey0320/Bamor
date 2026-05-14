import { useEffect, useState } from 'react';
import { motion } from 'motion/react';

interface ExitScreenProps {
  onComplete: () => void;
}

export default function ExitScreen({ onComplete }: ExitScreenProps) {
  const [countdown, setCountdown] = useState(3);

  useEffect(() => {
    const interval = setInterval(() => {
      setCountdown(prev => {
        if (prev <= 1) {
          clearInterval(interval);
          setTimeout(onComplete, 1000);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div className="bg-white relative size-full flex flex-col items-center justify-center p-6 overflow-hidden">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-12 relative z-10"
      >

        <p className="font-['Jersey_25',sans-serif] text-[70px] text-[#c0ceff] mb-4 relative z-10">
          BAMOR
        </p>
        <p className="font-['Inter',sans-serif] font-medium text-[18px] text-[#959cb6] mb-8">
          Thank you for using BAMOR
        </p>
        <p className="font-['Inter',sans-serif] text-[15px] text-[#959cb6] mb-4">
          Closing canopy...
        </p>

        {countdown > 0 && (
          <motion.div
            key={countdown}
            initial={{ scale: 1.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.5, opacity: 0 }}
            className="mt-8"
          >
            <p className="font-['Inter',sans-serif] font-bold text-[80px] text-[#c0ceff]">
              {countdown}
            </p>
          </motion.div>
        )}

        {countdown === 0 && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="font-['Inter',sans-serif] text-[16px] text-[#959cb6] mt-8"
          >
            Returning to standby...
          </motion.p>
        )}

        {/* Subtle gradient circle below countdown */}
        <div
          className="absolute left-1/2 -translate-x-1/2 bottom-[-80px] w-[280px] h-[280px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(192, 206, 255, 0.35) 0%, rgba(192, 206, 255, 0) 70%)',
            filter: 'blur(25px)'
          }}
        />
      </motion.div>
    </div>
  );
}
