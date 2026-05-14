import { useState, useEffect } from 'react';
import { AppState } from '../App';
import { LogOut, Droplets, Thermometer, Wind, Sun, ChevronLeft } from 'lucide-react';

interface MainControlScreenProps {
  appState: AppState;
  updateAppState: (updates: Partial<AppState>) => void;
  onExit: () => void;
  onBack: () => void;
}

export default function MainControlScreen({ appState, updateAppState, onExit, onBack }: MainControlScreenProps) {
  const [temperature, setTemperature] = useState(24.5);
  const [humidity, setHumidity] = useState(48.2);
  const [windSpeed, setWindSpeed] = useState(3.2);
  const [uvIndex, setUvIndex] = useState(6);

  useEffect(() => {
    const interval = setInterval(() => {
      setTemperature(prev => prev + (Math.random() - 0.5) * 0.2);
      setHumidity(prev => Math.max(30, Math.min(70, prev + (Math.random() - 0.5) * 0.5)));
      setWindSpeed(prev => Math.max(0, Math.min(10, prev + (Math.random() - 0.5) * 0.3)));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  // AI mode: automatically adjust canopy based on detected activity
  useEffect(() => {
    if (appState.controlMode === 'intelligent') {
      const aiInterval = setInterval(() => {
        // Simulate AI adjustments based on camera detection
        updateAppState({
          canopyHeight: Math.max(30, Math.min(80, appState.canopyHeight + (Math.random() - 0.5) * 5)),
          canopyOpening: Math.max(20, Math.min(90, appState.canopyOpening + (Math.random() - 0.5) * 5)),
          shadingLevel: Math.max(30, Math.min(85, appState.shadingLevel + (Math.random() - 0.5) * 5)),
        });
      }, 8000);

      return () => clearInterval(aiInterval);
    }
  }, [appState.controlMode, appState.canopyHeight, appState.canopyOpening, appState.shadingLevel, updateAppState]);

  const getScenarioLabel = () => {
    const prefix = appState.controlMode === 'intelligent' ? 'AI Detected: ' : '';
    switch (appState.scenarioMode) {
      case 'reading':
        return prefix + 'Reading Mode';
      case 'meditation':
        return prefix + 'Meditation Mode';
      case 'picnic':
        return prefix + 'Picnic Mode';
      default:
        return 'Active';
    }
  };

  const getModeLabel = () => {
    return appState.controlMode === 'intelligent' ? 'AI Control' : 'Manual Control';
  };

  return (
    <div className="relative size-full bg-white overflow-hidden">
      <div className="absolute inset-0 h-[450px] bg-gradient-to-b from-[#8fa3ff] via-[#7891ff] to-[#7891ff]" />

      <div className="relative h-full flex flex-col">
        <div className="p-6">
          <div className="flex items-center justify-between mb-4">
            <button
              onClick={onBack}
              className="flex items-center gap-2 text-white/90 hover:text-white font-['Inter',sans-serif]"
            >
              <ChevronLeft size={20} />
              <span>Back</span>
            </button>
            <button
              onClick={onExit}
              className="bg-white/20 backdrop-blur-md p-3 rounded-full hover:bg-white/30 transition-all border border-white/30"
            >
              <LogOut size={24} className="text-white" />
            </button>
          </div>

          <div className="mb-6">
            <p className="font-['Jersey_25',sans-serif] text-[40px] text-white leading-none drop-shadow-lg">
              BAMOR
            </p>
            <p className="font-['Inter',sans-serif] text-[13px] text-white/90 mt-1 drop-shadow-md">
              {getScenarioLabel()} • {getModeLabel()}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-white/20 backdrop-blur-md p-4 rounded-[20px] border border-white/30 shadow-lg">
              <div className="flex items-center gap-2 mb-2">
                <Thermometer size={16} className="text-white/80" />
                <p className="font-['Inter',sans-serif] text-[11px] text-white/80 uppercase">
                  Temperature
                </p>
              </div>
              <p className="font-['Inter',sans-serif] font-semibold text-[24px] text-white drop-shadow-md">
                {temperature.toFixed(1)}°C
              </p>
            </div>

            <div className="bg-white/20 backdrop-blur-md p-4 rounded-[20px] border border-white/30 shadow-lg">
              <div className="flex items-center gap-2 mb-2">
                <Droplets size={16} className="text-white/80" />
                <p className="font-['Inter',sans-serif] text-[11px] text-white/80 uppercase">
                  Humidity
                </p>
              </div>
              <p className="font-['Inter',sans-serif] font-semibold text-[24px] text-white drop-shadow-md">
                {humidity.toFixed(1)}%
              </p>
            </div>

            <div className="bg-white/20 backdrop-blur-md p-4 rounded-[20px] border border-white/30 shadow-lg">
              <div className="flex items-center gap-2 mb-2">
                <Wind size={16} className="text-white/80" />
                <p className="font-['Inter',sans-serif] text-[11px] text-white/80 uppercase">
                  Wind Speed
                </p>
              </div>
              <p className="font-['Inter',sans-serif] font-semibold text-[24px] text-white drop-shadow-md">
                {windSpeed.toFixed(1)} m/s
              </p>
            </div>

            <div className="bg-white/20 backdrop-blur-md p-4 rounded-[20px] border border-white/30 shadow-lg">
              <div className="flex items-center gap-2 mb-2">
                <Sun size={16} className="text-white/80" />
                <p className="font-['Inter',sans-serif] text-[11px] text-white/80 uppercase">
                  UV Index
                </p>
              </div>
              <p className="font-['Inter',sans-serif] font-semibold text-[24px] text-white drop-shadow-md">
                {uvIndex}
              </p>
            </div>
          </div>
        </div>

        <div className="flex-1 bg-[#7891ff]/80 backdrop-blur-xl rounded-t-[40px] border-t border-white/30 p-6 overflow-y-auto shadow-2xl">
          <div className="space-y-8">
            <div>
              <div className="flex items-center justify-between mb-4">
                <p className="font-['Inter',sans-serif] font-semibold text-[18px] text-white">
                  Canopy Opening
                </p>
                <p className="font-['Inter',sans-serif] font-semibold text-[18px] text-white">
                  {appState.canopyOpening}%
                </p>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={appState.canopyOpening}
                onChange={(e) => updateAppState({ canopyOpening: parseInt(e.target.value) })}
                disabled={appState.controlMode === 'intelligent'}
                className="w-full h-2 bg-white/20 rounded-full appearance-none cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-6 [&::-webkit-slider-thumb]:h-6 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:shadow-lg"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-4">
                <p className="font-['Inter',sans-serif] font-semibold text-[18px] text-white">
                  Canopy Height
                </p>
                <p className="font-['Inter',sans-serif] font-semibold text-[18px] text-white">
                  {appState.canopyHeight}%
                </p>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={appState.canopyHeight}
                onChange={(e) => updateAppState({ canopyHeight: parseInt(e.target.value) })}
                disabled={appState.controlMode === 'intelligent'}
                className="w-full h-2 bg-white/20 rounded-full appearance-none cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-6 [&::-webkit-slider-thumb]:h-6 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:shadow-lg"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-4">
                <p className="font-['Inter',sans-serif] font-semibold text-[18px] text-white">
                  Shading Level
                </p>
                <p className="font-['Inter',sans-serif] font-semibold text-[18px] text-white">
                  {appState.shadingLevel}%
                </p>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={appState.shadingLevel}
                onChange={(e) => updateAppState({ shadingLevel: parseInt(e.target.value) })}
                disabled={appState.controlMode === 'intelligent'}
                className="w-full h-2 bg-white/20 rounded-full appearance-none cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-6 [&::-webkit-slider-thumb]:h-6 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:shadow-lg"
              />
            </div>

            {appState.controlMode === 'intelligent' && (
              <div className="bg-white/25 backdrop-blur-md p-4 rounded-[20px] border border-white/40 mt-6 shadow-lg">
                <p className="font-['Inter',sans-serif] text-[13px] text-white text-center drop-shadow-md">
                  <span className="inline-block w-2 h-2 bg-green-300 rounded-full mr-2 animate-pulse shadow-lg shadow-green-300/50"></span>
                  AI is monitoring your activity via camera and automatically adjusting the canopy based on environmental conditions.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
