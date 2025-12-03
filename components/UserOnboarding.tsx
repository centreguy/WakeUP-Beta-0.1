import React, { useState } from 'react';
import { User, Sparkles } from 'lucide-react';

interface UserOnboardingProps {
  onComplete: (nickname: string) => void;
}

export const UserOnboarding: React.FC<UserOnboardingProps> = ({ onComplete }) => {
  const [nickname, setNickname] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (nickname.trim()) {
      onComplete(nickname.trim());
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900 bg-[url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop')] bg-cover bg-center">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />
      
      <div className="relative bg-gray-800 p-8 rounded-2xl border border-gray-700 shadow-2xl max-w-md w-full mx-4 transform transition-all animate-in fade-in zoom-in duration-300">
        <div className="flex flex-col items-center mb-8">
          <div className="p-4 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full mb-6 shadow-lg shadow-blue-500/30">
            <User size={40} className="text-white" />
          </div>
          <h2 className="text-3xl font-bold text-white text-center mb-2">RiseUp</h2>
          <p className="text-gray-300 text-center leading-relaxed">
            더 나은 내일을 위한 첫 걸음.<br />
            당신을 어떻게 불러드릴까요?
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label htmlFor="nickname" className="block text-sm font-medium text-gray-400 ml-1">
              닉네임
            </label>
            <div className="relative">
              <input
                type="text"
                id="nickname"
                value={nickname}
                onChange={(e) => setNickname(e.target.value)}
                className="w-full px-4 py-4 pl-11 bg-gray-900/50 border border-gray-600 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                placeholder="예: 꿈꾸는 도전자"
                autoFocus
                required
                maxLength={10}
              />
              <Sparkles className="absolute left-3.5 top-4 text-gray-500" size={20} />
            </div>
            <p className="text-xs text-gray-500 text-right">{nickname.length}/10</p>
          </div>

          <button
            type="submit"
            disabled={!nickname.trim()}
            className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-4 px-4 rounded-xl transition-all transform hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-blue-900/50 flex items-center justify-center gap-2"
          >
            <span>시작하기</span>
          </button>
        </form>
      </div>
    </div>
  );
};