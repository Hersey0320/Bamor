import { Brain, Hand } from 'lucide-react';
import { ControlMode } from '../App';

interface ControlModeScreenProps {
  onNext: (mode: ControlMode) => void;
}

export default function ControlModeScreen({ onNext }: ControlModeScreenProps) {
  return (
    <div className="bg-gradient-to-b from-[#a8b9ff] to-[#8fa3ff] relative size-full flex flex-col items-center justify-center p-6">
      <div className="text-center mb-12">
        <p className="font-['Jersey_25',sans-serif] text-[60px] text-white mb-4">
          Control Mode
        </p>
        <p className="font-['Inter',sans-serif] font-medium text-[16px] text-white/80">
          Choose how you'd like to control the canopy
        </p>
      </div>

      <div className="flex flex-col gap-6 w-full max-w-[340px]">
        <button
          onClick={() => onNext('intelligent')}
          className="bg-white/20 backdrop-blur-md p-8 rounded-[30px] flex items-center gap-6 hover:bg-white/30 transition-all border border-white/30 shadow-lg text-left"
        >
          <div className="bg-white/30 p-5 rounded-[20px] shrink-0">
            <Brain size={50} className="text-white" strokeWidth={1.5} />
          </div>
          <div>
            <p className="font-['Inter',sans-serif] font-semibold text-[22px] text-white mb-2">
              Intelligent Mode
            </p>
            <p className="font-['Inter',sans-serif] text-[14px] text-white/70 leading-relaxed">
              AI automatically adjusts based on environment and your needs
            </p>
          </div>
        </button>

        <button
          onClick={() => onNext('manual')}
          className="bg-white/20 backdrop-blur-md p-8 rounded-[30px] flex items-center gap-6 hover:bg-white/30 transition-all border border-white/30 shadow-lg text-left"
        >
          <div className="bg-white/30 p-5 rounded-[20px] shrink-0">
            <Hand size={50} className="text-white" strokeWidth={1.5} />
          </div>
          <div>
            <p className="font-['Inter',sans-serif] font-semibold text-[22px] text-white mb-2">
              Manual Mode
            </p>
            <p className="font-['Inter',sans-serif] text-[14px] text-white/70 leading-relaxed">
              Freely adjust opening, height, and shading yourself
            </p>
          </div>
        </button>
      </div>
    </div>
  );
}
