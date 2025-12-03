import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  title?: string;
}

export const Card: React.FC<CardProps> = ({ children, className = '', title }) => {
  return (
    <div className={`bg-white border border-slate-200 rounded-2xl p-6 shadow-sm ${className}`}>
      {title && <h3 className="text-lg font-bold mb-4 text-slate-800 flex items-center gap-2">{title}</h3>}
      {children}
    </div>
  );
};