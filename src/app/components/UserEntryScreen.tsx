import { CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';

interface UserEntryScreenProps {
  onNext: () => void;
  onBack?: () => void;
}

export default function UserEntryScreen({ onNext }: UserEntryScreenProps) {
  return (
    <div className="bg-gradient-to-b from-[#c0ceff] to-[#a8b9ff] relative size-full flex flex-col items-center justify-center p-6">
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, type: 'spring' }}
        className="mb-12"
      >
        <div className="bg-white/30 backdrop-blur-md p-8 rounded-full">
          <CheckCircle2 size={100} className="text-white" strokeWidth={2} />
        </div>
      </motion.div>

      <div className="text-center mb-12">
        <p className="font-['Jersey_25',sans-serif] text-[60px] text-white mb-4">
          Welcome
        </p>
        <p className="font-['Inter',sans-serif] font-medium text-[18px] text-white/80 max-w-[300px]">
          Canopy is ready. Please enter and make yourself comfortable.
        </p>
      </div>

      <button
        onClick={onNext}
        className="bg-white text-[#c0ceff] font-['Inter',sans-serif] font-semibold text-[18px] px-12 py-4 rounded-full hover:bg-white/90 transition-all shadow-lg"
      >
        Continue to Controls
      </button>
    </div>
  );
}
