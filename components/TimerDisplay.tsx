import React from 'react';
import { ActivityMode } from '../types';

interface TimerDisplayProps {
  seconds: number;
  mode: ActivityMode;
  isActive: boolean;
}

export const TimerDisplay: React.FC<TimerDisplayProps> = ({ seconds, mode, isActive }) => {
  const formatTime = (totalSeconds: number) => {
    const h = Math.floor(totalSeconds / 3600);
    const m = Math.floor((totalSeconds % 3600) / 60);
    const s = totalSeconds % 60;
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className={`flex flex-col items-center justify-center p-8 rounded-2xl border shadow-sm transition-all duration-300 ${
      isActive 
        ? (mode === ActivityMode.STUDY ? 'bg-indigo-50 border-indigo-200' : 'bg-green-50 border-green-200')
        : 'bg-slate-50 border-slate-200'
    }`}>
      <div className={`text-sm uppercase tracking-wider font-bold mb-2 flex items-center gap-2 ${mode === ActivityMode.STUDY ? 'text-indigo-600' : 'text-green-600'}`}>
        <div className={`w-2 h-2 rounded-full ${mode === ActivityMode.STUDY ? 'bg-indigo-500' : 'bg-green-500'} ${isActive ? 'animate-pulse' : ''}`} />
        {mode === ActivityMode.STUDY ? '공부 시간' : '외출 시간'}
      </div>
      <div className={`text-6xl font-mono font-bold tracking-tight my-2 ${isActive ? 'text-slate-800' : 'text-slate-400'}`}>
        {formatTime(seconds)}
      </div>
      <div className={`mt-2 text-sm font-medium ${isActive ? 'text-red-500 animate-pulse' : 'text-slate-400'}`}>
        {isActive ? '● 기록 중...' : '일시정지'}
      </div>
    </div>
  );
};