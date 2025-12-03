import React, { useState } from 'react';
import { UserProfile } from '../types';
import { User, Plus, Check, X } from 'lucide-react';

interface UserModalProps {
  isOpen: boolean;
  onClose: () => void;
  users: UserProfile[];
  activeUserId: string;
  onSwitchUser: (id: string) => void;
  onAddUser: (name: string, color: string) => void;
}

const PRESET_COLORS = [
  '#ef4444', // Red
  '#f97316', // Orange
  '#f59e0b', // Amber
  '#84cc16', // Lime
  '#10b981', // Emerald
  '#06b6d4', // Cyan
  '#3b82f6', // Blue
  '#8b5cf6', // Violet
  '#d946ef', // Fuchsia
  '#f43f5e', // Rose
  '#64748b', // Slate
  '#0f172a', // Slate Dark
];

export const UserModal: React.FC<UserModalProps> = ({
  isOpen,
  onClose,
  users,
  activeUserId,
  onSwitchUser,
  onAddUser
}) => {
  const [newUserName, setNewUserName] = useState('');
  const [selectedColor, setSelectedColor] = useState(PRESET_COLORS[6]); // Default blue
  const [isAdding, setIsAdding] = useState(false);

  if (!isOpen) return null;

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newUserName.trim()) {
      onAddUser(newUserName.trim(), selectedColor);
      setNewUserName('');
      setSelectedColor(PRESET_COLORS[6]);
      setIsAdding(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-900/40 backdrop-blur-sm p-0 sm:p-4 animate-in fade-in duration-200">
      <div className="bg-white sm:rounded-3xl rounded-t-3xl shadow-2xl w-full max-w-md overflow-hidden flex flex-col max-h-[90vh] sm:max-h-[800px]">
        <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-white sticky top-0 z-10">
          <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
            <div className="bg-blue-100 p-2 rounded-full">
              <User className="text-blue-600" size={20} />
            </div>
            사용자 관리
          </h2>
          {users.length > 0 && (
            <button onClick={onClose} className="text-slate-400 hover:text-slate-600 transition-colors p-2 hover:bg-slate-100 rounded-full">
              <X size={24} />
            </button>
          )}
        </div>

        <div className="p-6 flex-1 overflow-y-auto space-y-6 bg-slate-50">
          {/* User List */}
          <div className="space-y-3">
            {users.length === 0 && !isAdding && (
               <div className="text-center py-12 text-slate-400">
                 <div className="w-16 h-16 bg-slate-200 rounded-full flex items-center justify-center mx-auto mb-4">
                   <User size={32} className="text-slate-400" />
                 </div>
                 <p className="text-lg font-semibold text-slate-600 mb-1">사용자가 없습니다</p>
                 <p className="text-sm">아래 버튼을 눌러 시작하세요</p>
               </div>
            )}
            {users.map((user) => (
              <button
                key={user.id}
                onClick={() => onSwitchUser(user.id)}
                className={`w-full flex items-center justify-between p-4 rounded-2xl border transition-all duration-200 ${
                  user.id === activeUserId
                    ? 'bg-white border-blue-500 shadow-md shadow-blue-500/10'
                    : 'bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center gap-4">
                  <div 
                    className="w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg shadow-sm text-white"
                    style={{ backgroundColor: user.color }}
                  >
                    {user.name.charAt(0)}
                  </div>
                  <div className="text-left">
                    <div className={`font-bold text-base ${user.id === activeUserId ? 'text-slate-900' : 'text-slate-600'}`}>
                      {user.name}
                    </div>
                    <span className="text-xs text-slate-400">사용자</span>
                  </div>
                </div>
                {user.id === activeUserId && (
                   <div className="bg-blue-500 rounded-full p-1 shadow-sm">
                     <Check className="text-white" size={14} />
                   </div>
                )}
              </button>
            ))}
          </div>
        </div>

        <div className="p-6 border-t border-slate-100 bg-white sticky bottom-0 z-10">
          {/* Add User Form */}
          {isAdding ? (
            <form onSubmit={handleAddSubmit} className="bg-slate-50 p-4 rounded-2xl border border-slate-200 animate-in slide-in-from-bottom-4">
              <label className="block text-sm font-bold text-slate-700 mb-2 ml-1">새 사용자 이름</label>
              <input
                type="text"
                value={newUserName}
                onChange={(e) => setNewUserName(e.target.value)}
                className="w-full bg-white border border-slate-300 rounded-xl px-4 py-3 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all shadow-sm mb-4"
                placeholder="이름 입력"
                autoFocus
              />
              
              <label className="block text-sm font-bold text-slate-700 mb-2 ml-1">색상 선택</label>
              <div className="flex flex-wrap gap-2 mb-4">
                {PRESET_COLORS.map((color) => (
                  <button
                    key={color}
                    type="button"
                    onClick={() => setSelectedColor(color)}
                    className={`w-8 h-8 rounded-full transition-transform ${selectedColor === color ? 'ring-2 ring-offset-2 ring-blue-500 scale-110' : 'hover:scale-110'}`}
                    style={{ backgroundColor: color }}
                    aria-label="Select color"
                  />
                ))}
              </div>

              <div className="flex gap-2 mt-2">
                <button
                  type="submit"
                  disabled={!newUserName.trim()}
                  className="flex-1 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed text-white px-4 py-3 rounded-xl font-bold shadow-lg shadow-blue-500/30 transition-all active:scale-95"
                >
                  추가
                </button>
                <button
                  type="button"
                  onClick={() => setIsAdding(false)}
                  className="flex-1 bg-white hover:bg-slate-50 text-slate-600 border border-slate-200 px-4 py-3 rounded-xl font-medium transition-all active:scale-95"
                >
                  취소
                </button>
              </div>
            </form>
          ) : (
            <button
              onClick={() => setIsAdding(true)}
              className="w-full py-4 rounded-xl text-white font-bold text-lg bg-slate-900 hover:bg-slate-800 shadow-lg shadow-slate-900/20 transition-all transform active:scale-95 flex items-center justify-center gap-2"
            >
              <Plus size={20} className="text-white" />
              <span>새 사용자 추가</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};