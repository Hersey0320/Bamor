import { useState, useEffect } from 'react';
import StandbyScreen from './components/StandbyScreen';
import QREntryScreen from './components/QREntryScreen';
import CanopyOpeningScreen from './components/CanopyOpeningScreen';
import UserEntryScreen from './components/UserEntryScreen';
import ControlModeScreen from './components/ControlModeScreen';
import ScenarioModeScreen from './components/ScenarioModeScreen';
import MainControlScreen from './components/MainControlScreen';
import ExitScreen from './components/ExitScreen';

export type AppScreen =
  | 'standby'
  | 'qr-entry'
  | 'canopy-opening'
  | 'user-entry'
  | 'control-mode'
  | 'scenario-mode'
  | 'main-control'
  | 'exit';

export type ControlMode = 'intelligent' | 'manual';
export type ScenarioMode = 'reading' | 'meditation' | 'picnic';

export interface AppState {
  controlMode: ControlMode | null;
  scenarioMode: ScenarioMode | null;
  canopyHeight: number;
  canopyOpening: number;
  shadingLevel: number;
}

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<AppScreen>('standby');
  const [appState, setAppState] = useState<AppState>({
    controlMode: null,
    scenarioMode: null,
    canopyHeight: 50,
    canopyOpening: 50,
    shadingLevel: 50,
  });

  const updateAppState = (updates: Partial<AppState>) => {
    setAppState(prev => ({ ...prev, ...updates }));
  };

  const resetApp = () => {
    setAppState({
      controlMode: null,
      scenarioMode: null,
      canopyHeight: 50,
      canopyOpening: 50,
      shadingLevel: 50,
    });
    setCurrentScreen('standby');
  };

  return (
    <div className="size-full bg-slate-900 flex items-center justify-center overflow-hidden">
      {/* iPhone 17 Pro Max: 430×932px */}
      <div className="w-full h-full max-w-[430px] max-h-[932px] bg-white overflow-hidden relative shadow-2xl">
        {currentScreen === 'standby' && (
          <StandbyScreen onNext={() => setCurrentScreen('qr-entry')} />
        )}
        {currentScreen === 'qr-entry' && (
          <QREntryScreen onNext={() => setCurrentScreen('canopy-opening')} />
        )}
        {currentScreen === 'canopy-opening' && (
          <CanopyOpeningScreen onNext={() => setCurrentScreen('user-entry')} />
        )}
        {currentScreen === 'user-entry' && (
          <UserEntryScreen onNext={() => setCurrentScreen('control-mode')} />
        )}
        {currentScreen === 'control-mode' && (
          <ControlModeScreen
            onNext={(mode) => {
              updateAppState({ controlMode: mode });
              if (mode === 'intelligent') {
                // AI mode: skip scenario selection, AI detects user activity via camera
                updateAppState({ scenarioMode: 'reading' });
                setCurrentScreen('main-control');
              } else {
                // Manual mode: let user select scenario
                setCurrentScreen('scenario-mode');
              }
            }}
          />
        )}
        {currentScreen === 'scenario-mode' && (
          <ScenarioModeScreen
            onNext={(mode) => {
              updateAppState({ scenarioMode: mode });
              setCurrentScreen('main-control');
            }}
            onBack={() => setCurrentScreen('control-mode')}
          />
        )}
        {currentScreen === 'main-control' && (
          <MainControlScreen
            appState={appState}
            updateAppState={updateAppState}
            onExit={() => setCurrentScreen('exit')}
            onBack={() => {
              if (appState.controlMode === 'intelligent') {
                setCurrentScreen('control-mode');
              } else {
                setCurrentScreen('scenario-mode');
              }
            }}
          />
        )}
        {currentScreen === 'exit' && (
          <ExitScreen onComplete={resetApp} />
        )}
      </div>
    </div>
  );
}
