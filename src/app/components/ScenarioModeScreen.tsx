import { BookOpen, Sparkles, Users, ChevronLeft } from 'lucide-react';
import { ScenarioMode } from '../App';

interface ScenarioModeScreenProps {
  onNext: (mode: ScenarioMode) => void;
  onBack: () => void;
}

export default function ScenarioModeScreen({ onNext, onBack }: ScenarioModeScreenProps) {
  return (
    <div className="bg-gradient-to-b from-[#8fa3ff] to-[#7891ff] relative size-full flex flex-col p-6">
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-white/80 hover:text-white font-['Inter',sans-serif] mb-6 mt-4"
      >
        <ChevronLeft size={20} />
        <span>Back</span>
      </button>

      <div className="text-center mb-8">
        <p className="font-['Jersey_25',sans-serif] text-[60px] text-white mb-2">
          Scenario Mode
        </p>
        <p className="font-['Inter',sans-serif] font-medium text-[16px] text-white/80">
          Select your activity
        </p>
      </div>

      <div className="flex flex-col gap-5 flex-1 justify-center pb-12">
        <button
          onClick={() => onNext('reading')}
          className="bg-white/20 backdrop-blur-md p-6 rounded-[25px] flex items-center gap-5 hover:bg-white/30 transition-all border border-white/30 shadow-lg text-left"
        >
          <div className="bg-white/30 p-4 rounded-[18px] shrink-0">
            <BookOpen size={44} className="text-white" strokeWidth={1.5} />
          </div>
          <div>
            <p className="font-['Inter',sans-serif] font-semibold text-[20px] text-white mb-1">
              Reading Mode
            </p>
            <p className="font-['Inter',sans-serif] text-[13px] text-white/70 leading-relaxed">
              Stable, quiet shade for focused reading
            </p>
          </div>
        </button>

        <button
          onClick={() => onNext('meditation')}
          className="bg-white/20 backdrop-blur-md p-6 rounded-[25px] flex items-center gap-5 hover:bg-white/30 transition-all border border-white/30 shadow-lg text-left"
        >
          <div className="bg-white/30 p-4 rounded-[18px] shrink-0">
            <Sparkles size={44} className="text-white" strokeWidth={1.5} />
          </div>
          <div>
            <p className="font-['Inter',sans-serif] font-semibold text-[20px] text-white mb-1">
              Meditation Mode
            </p>
            <p className="font-['Inter',sans-serif] text-[13px] text-white/70 leading-relaxed">
              Soft, gentle enclosed atmosphere for peace
            </p>
          </div>
        </button>

        <button
          onClick={() => onNext('picnic')}
          className="bg-white/20 backdrop-blur-md p-6 rounded-[25px] flex items-center gap-5 hover:bg-white/30 transition-all border border-white/30 shadow-lg text-left"
        >
          <div className="bg-white/30 p-4 rounded-[18px] shrink-0">
            <Users size={44} className="text-white" strokeWidth={1.5} />
          </div>
          <div>
            <p className="font-['Inter',sans-serif] font-semibold text-[20px] text-white mb-1">
              Picnic Mode
            </p>
            <p className="font-['Inter',sans-serif] text-[13px] text-white/70 leading-relaxed">
              Open space for group gathering and picnics
            </p>
          </div>
        </button>
      </div>
    </div>
  );
}
