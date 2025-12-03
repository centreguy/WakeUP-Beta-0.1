import React from 'react';

interface ToggleProps {
  isOn: boolean;
  onToggle: () => void;
  labelLeft?: string;
  labelRight?: string;
  colorOn?: string;
  colorOff?: string;
}

export const Toggle: React.FC<ToggleProps> = ({
  isOn,
  onToggle,
  labelLeft,
  labelRight,
  colorOn = 'bg-blue-500',
  colorOff = 'bg-slate-300'
}) => {
  return (
    <div className="flex items-center cursor-pointer select-none" onClick={onToggle}>
      {labelLeft && (
        <span className={`mr-3 text-sm font-semibold transition-colors ${!isOn ? 'text-slate-800' : 'text-slate-400'}`}>
          {labelLeft}
        </span>
      )}
      <div className={`relative w-14 h-8 rounded-full transition-colors duration-300 shadow-inner ${isOn ? colorOn : colorOff}`}>
        <div
          className={`absolute top-1 left-1 bg-white w-6 h-6 rounded-full shadow-md transform transition-transform duration-300 ${
            isOn ? 'translate-x-6' : 'translate-x-0'
          }`}
        />
      </div>
      {labelRight && (
        <span className={`ml-3 text-sm font-semibold transition-colors ${isOn ? 'text-slate-800' : 'text-slate-400'}`}>
          {labelRight}
        </span>
      )}
    </div>
  );
};