interface StandbyScreenProps {
  onNext: () => void;
}

export default function StandbyScreen({ onNext }: StandbyScreenProps) {
  return (
    <div
      className="bg-white relative size-full flex items-center justify-center overflow-hidden cursor-pointer"
      onClick={onNext}
    >
      <div className="absolute left-1/2 -translate-x-1/2 top-[276px] text-center z-10">
        <p className="font-['Jersey_25',sans-serif] text-[70px] text-[#c0ceff] whitespace-nowrap leading-[normal] not-italic">
          BAMOR
        </p>
        <p className="font-['Inter',sans-serif] font-medium text-[15px] text-[#959cb6] whitespace-nowrap leading-[normal] not-italic mt-[93px]">
          Tap to start
        </p>

        {/* Subtle gradient circle below text */}
        <div
          className="absolute left-1/2 -translate-x-1/2 top-[140px] w-[280px] h-[280px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(192, 206, 255, 0.35) 0%, rgba(192, 206, 255, 0) 70%)',
            filter: 'blur(25px)'
          }}
        />
      </div>
    </div>
  );
}
