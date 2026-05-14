import { QrCode, Nfc } from 'lucide-react';

interface QREntryScreenProps {
  onNext: () => void;
  onBack?: () => void;
}

export default function QREntryScreen({ onNext }: QREntryScreenProps) {
  return (
    <div className="bg-gradient-to-b from-[#c0ceff] to-[#e8ecff] relative size-full flex flex-col items-center justify-center p-6">
      <div className="text-center mb-12">
        <p className="font-['Jersey_25',sans-serif] text-[60px] text-white mb-4">
          BAMOR
        </p>
        <p className="font-['Inter',sans-serif] font-medium text-[18px] text-white/80">
          Entry Authorization
        </p>
      </div>

      <div className="flex flex-col gap-6 w-full max-w-[320px]">
        <button
          onClick={onNext}
          className="bg-white/20 backdrop-blur-md p-8 rounded-[30px] flex flex-col items-center gap-4 hover:bg-white/30 transition-all border border-white/30 shadow-lg"
        >
          <div className="bg-white/30 p-6 rounded-[20px]">
            <QrCode size={80} className="text-white" strokeWidth={1.5} />
          </div>
          <p className="font-['Inter',sans-serif] font-semibold text-[20px] text-white">
            Scan QR Code
          </p>
        </button>

        <button
          onClick={onNext}
          className="bg-white/20 backdrop-blur-md p-8 rounded-[30px] flex flex-col items-center gap-4 hover:bg-white/30 transition-all border border-white/30 shadow-lg"
        >
          <div className="bg-white/30 p-6 rounded-[20px]">
            <Nfc size={80} className="text-white" strokeWidth={1.5} />
          </div>
          <p className="font-['Inter',sans-serif] font-semibold text-[20px] text-white">
            Tap NFC
          </p>
        </button>
      </div>

      <p className="font-['Inter',sans-serif] text-[14px] text-white/60 mt-8 text-center">
        Please authorize entry using QR code or NFC
      </p>
    </div>
  );
}
