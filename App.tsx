import React, { useState, useEffect, useRef } from 'react';
import { ActivityMode, ChartDataPoint, UserProfile } from './types';
import { Toggle } from './components/Toggle';
import { TimerDisplay } from './components/TimerDisplay';
import { DashboardCharts } from './components/Charts';
import { Card } from './components/Card';
import { UserModal } from './components/UserModal';
import { AlertCircle, Sun, Users, Plus, BarChart2 } from 'lucide-react';

const App: React.FC = () => {
  // --- State ---
  const [users, setUsers] = useState<UserProfile[]>([]);
  
  const [activeUserId, setActiveUserId] = useState<string | null>(null);
  const [isRecording, setIsRecording] = useState<boolean>(false);
  const [mode, setMode] = useState<ActivityMode>(ActivityMode.STUDY); // For recording
  const [chartView, setChartView] = useState<ActivityMode>(ActivityMode.STUDY); // For visualization
  
  const [selectedGoal, setSelectedGoal] = useState<string>("오늘의 목표");
  const [isUserModalOpen, setIsUserModalOpen] = useState<boolean>(false);

  // Derived state for the current active user
  const activeUser = users.find(u => u.id === activeUserId) || null;
  const currentStats = activeUser ? activeUser.stats : { studyTime: 0, outingTime: 0 };

  // --- Refs ---
  const intervalRef = useRef<number | null>(null);

  // --- Effects ---
  useEffect(() => {
    if (isRecording && activeUser) {
      intervalRef.current = window.setInterval(() => {
        setUsers(prevUsers => {
          return prevUsers.map(user => {
            if (user.id === activeUserId) {
              return {
                ...user,
                stats: {
                  studyTime: mode === ActivityMode.STUDY ? user.stats.studyTime + 1 : user.stats.studyTime,
                  outingTime: mode === ActivityMode.OUTING ? user.stats.outingTime + 1 : user.stats.outingTime,
                }
              };
            }
            return user;
          });
        });
      }, 1000);
    } else {
      if (intervalRef.current) {
        window.clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    }

    return () => {
      if (intervalRef.current) {
        window.clearInterval(intervalRef.current);
      }
    };
  }, [isRecording, mode, activeUserId]);

  // Sync chart view with mode initially, but allow manual override?
  // User asked to "select the graph to display". So we keep chartView separate.
  // However, maybe we should auto-switch chartView when mode changes for convenience?
  // Let's leave it manual as per request "select the graph".

  // --- Handlers ---
  const handleRecordToggle = () => {
    if (!activeUser) {
      setIsUserModalOpen(true);
      return;
    }
    setIsRecording(!isRecording);
  };

  const handleModeToggle = () => {
    setMode((prev) => (prev === ActivityMode.STUDY ? ActivityMode.OUTING : ActivityMode.STUDY));
  };

  const handleAddUser = (name: string, color: string) => {
    const newUser: UserProfile = {
      id: Date.now().toString(),
      name: name,
      color: color,
      stats: { studyTime: 0, outingTime: 0 },
      isBot: false
    };
    setUsers(prev => [...prev, newUser]);
    setActiveUserId(newUser.id); // Automatically switch to new user
    setIsRecording(false); 
    setIsUserModalOpen(false);
  };

  const handleSwitchUser = (id: string) => {
    setActiveUserId(id);
    setIsRecording(false); // Stop recording when switching
    setIsUserModalOpen(false); // Close modal
  };

  // --- Data Transformation for Charts ---
  // Use decimals (minutes) for real-time visual feedback
  const barData: ChartDataPoint[] = users.map(user => ({
    name: user.name,
    value1: parseFloat((user.stats.studyTime / 60).toFixed(2)), 
    value2: parseFloat((user.stats.outingTime / 60).toFixed(2)),
    color: user.color
  }));

  const pieData: ChartDataPoint[] = users.map(user => ({
    name: user.name,
    value1: parseFloat((user.stats.studyTime / 60).toFixed(2)),
    value2: parseFloat((user.stats.outingTime / 60).toFixed(2)),
    color: user.color
  })).filter(d => (chartView === ActivityMode.STUDY ? d.value1 > 0 : d.value2 > 0)); 

  // --- Logic for Alerts ---
  const showStudyWarning = activeUser && activeUser.stats.studyTime < 3600 && activeUser.stats.studyTime > 60; // Show after 1 min, hide if sufficient
  const showOutingEncouragement = activeUser && activeUser.stats.outingTime > 1800; // > 30 mins

  return (
    <div className="min-h-screen bg-slate-50 pb-20 md:pb-8">
      <div className="max-w-md mx-auto min-h-screen bg-white shadow-2xl border-x border-slate-100 flex flex-col">
        
        {/* Header Section */}
        <header className="px-6 pt-8 pb-4 bg-white sticky top-0 z-30">
          <div className="flex justify-between items-center mb-4">
             <h1 className="text-2xl font-black text-slate-800 tracking-tight flex items-center gap-2">
               WakeUp!
               <span className="text-xs font-medium px-2 py-1 bg-slate-100 rounded-full text-slate-500">v2.0</span>
             </h1>
             
             <button 
              onClick={() => setIsUserModalOpen(true)}
              className="relative group focus:outline-none"
              title="사용자 변경"
            >
              {activeUser ? (
                <div 
                  className="w-10 h-10 rounded-full flex items-center justify-center shadow-md border-2 border-white ring-2 ring-slate-100"
                  style={{ backgroundColor: activeUser.color }}
                >
                  <span className="font-bold text-sm text-white">{activeUser.name.charAt(0)}</span>
                </div>
              ) : (
                <div className="w-10 h-10 bg-slate-100 border-2 border-slate-300 border-dashed rounded-full flex items-center justify-center text-slate-400">
                   <Plus size={20} />
                </div>
              )}
            </button>
          </div>

          <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100 flex items-center justify-between">
             <div>
                <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider mb-1">현재 사용자</p>
                <div className="text-lg font-bold text-slate-800">
                  {activeUser ? activeUser.name : "사용자 없음"}
                </div>
             </div>
             <button 
               onClick={() => setIsUserModalOpen(true)}
               className="text-xs font-semibold bg-white border border-slate-200 px-3 py-1.5 rounded-lg text-slate-600 shadow-sm active:scale-95 transition-transform"
             >
               {users.length === 0 ? "추가하기" : "변경"}
             </button>
          </div>
        </header>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-6 pb-8 space-y-8">
          
          {/* Controls Section */}
          <div className="space-y-6">
            <TimerDisplay 
              seconds={mode === ActivityMode.STUDY ? currentStats.studyTime : currentStats.outingTime} 
              mode={mode}
              isActive={isRecording}
            />

            <div className="grid grid-cols-2 gap-4">
              {/* Recording Toggle Box */}
              <div 
                onClick={handleRecordToggle}
                className={`cursor-pointer p-4 rounded-2xl border transition-all duration-300 flex flex-col items-center justify-center gap-2 shadow-sm active:scale-95 ${
                  isRecording 
                    ? 'bg-red-50 border-red-200' 
                    : 'bg-white border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${
                  isRecording ? 'bg-red-500 text-white shadow-red-200 shadow-lg' : 'bg-slate-100 text-slate-400'
                }`}>
                  <div className={`w-3 h-3 rounded-sm ${isRecording ? 'bg-white' : 'bg-slate-400'}`} />
                </div>
                <span className={`text-sm font-bold ${isRecording ? 'text-red-600' : 'text-slate-500'}`}>
                  {isRecording ? '기록 중지' : '기록 시작'}
                </span>
              </div>

              {/* Mode Toggle Box */}
              <div 
                onClick={handleModeToggle}
                className={`cursor-pointer p-4 rounded-2xl border transition-all duration-300 flex flex-col items-center justify-center gap-2 shadow-sm active:scale-95 ${
                  mode === ActivityMode.STUDY
                    ? 'bg-indigo-50 border-indigo-200' 
                    : 'bg-green-50 border-green-200'
                }`}
              >
                 <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors shadow-lg ${
                  mode === ActivityMode.STUDY ? 'bg-indigo-500 text-white shadow-indigo-200' : 'bg-green-500 text-white shadow-green-200'
                }`}>
                  {mode === ActivityMode.STUDY ? <BarChart2 size={18} /> : <Sun size={18} />}
                </div>
                <span className={`text-sm font-bold ${mode === ActivityMode.STUDY ? 'text-indigo-600' : 'text-green-600'}`}>
                  {mode === ActivityMode.STUDY ? '공부 모드' : '외출 모드'}
                </span>
              </div>
            </div>

            <div className="relative">
               <select 
                 className="w-full bg-slate-50 border border-slate-200 text-slate-700 font-medium text-sm rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent block p-4 appearance-none transition-shadow"
                 value={selectedGoal}
                 onChange={(e) => setSelectedGoal(e.target.value)}
               >
                  <option>🎯 오늘의 목표 달성하기</option>
                  <option>🔥 주간 챌린지 도전</option>
                  <option>📚 시험 기간 집중 모드</option>
               </select>
               <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-slate-500">
                  <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
               </div>
            </div>
          </div>

          {/* Alerts */}
          <div className="space-y-4">
            {activeUser && mode === ActivityMode.STUDY && showStudyWarning && isRecording && (
              <div className="flex items-start p-4 text-indigo-700 bg-indigo-50 border border-indigo-100 rounded-xl shadow-sm animate-pulse">
                <AlertCircle className="flex-shrink-0 w-5 h-5 mr-3 mt-0.5" />
                <div className="text-sm">
                  <span className="font-bold block mb-1">집중력 UP!</span>
                  {activeUser.name}님, 시작이 반입니다! 조금만 더 힘내세요.
                </div>
              </div>
            )}

            {activeUser && mode === ActivityMode.OUTING && showOutingEncouragement && (
              <div className="flex items-start p-4 text-green-700 bg-green-50 border border-green-100 rounded-xl shadow-sm">
                <Sun className="flex-shrink-0 w-5 h-5 mr-3 mt-0.5" />
                <div className="text-sm">
                  <span className="font-bold block mb-1">상쾌한 외출!</span>
                  충분한 휴식은 더 나은 내일을 만듭니다.
                </div>
              </div>
            )}
          </div>

          {/* Visualization Section */}
          <div className="space-y-4">
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-lg font-bold text-slate-800">활동 분석</h2>
              
              {/* Chart Mode Toggles */}
              <div className="flex bg-slate-100 rounded-lg p-1">
                <button
                  onClick={() => setChartView(ActivityMode.STUDY)}
                  className={`px-3 py-1.5 rounded-md text-xs font-bold transition-all ${
                    chartView === ActivityMode.STUDY 
                      ? 'bg-white text-indigo-600 shadow-sm' 
                      : 'text-slate-500 hover:text-slate-700'
                  }`}
                >
                  공부
                </button>
                <button
                  onClick={() => setChartView(ActivityMode.OUTING)}
                  className={`px-3 py-1.5 rounded-md text-xs font-bold transition-all ${
                    chartView === ActivityMode.OUTING 
                      ? 'bg-white text-green-600 shadow-sm' 
                      : 'text-slate-500 hover:text-slate-700'
                  }`}
                >
                  외출
                </button>
              </div>
            </div>
            
            <Card className="!p-0 !bg-transparent !border-0 !shadow-none">
               {/* Pass viewMode to charts to switch visuals explicitly */}
               <DashboardCharts barData={barData} pieData={pieData} viewMode={chartView} />
            </Card>

            <div className="grid grid-cols-2 gap-4 mt-2">
              <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex flex-col items-center justify-center">
                <span className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-2">총 공부</span>
                <span className="text-2xl font-black text-indigo-500">
                  {(currentStats.studyTime / 3600).toFixed(1)}<span className="text-sm text-slate-400 font-medium ml-1">hr</span>
                </span>
              </div>
              <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex flex-col items-center justify-center">
                <span className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-2">총 외출</span>
                <span className="text-2xl font-black text-green-500">
                  {(currentStats.outingTime / 3600).toFixed(1)}<span className="text-sm text-slate-400 font-medium ml-1">hr</span>
                </span>
              </div>
            </div>
          </div>
          
          <div className="text-center text-xs text-slate-300 py-4">
            WakeUp! &copy; 2024
          </div>

        </div>

        {/* User Management Modal */}
        <UserModal 
          isOpen={isUserModalOpen}
          onClose={() => setIsUserModalOpen(false)}
          users={users}
          activeUserId={activeUserId || ''}
          onSwitchUser={handleSwitchUser}
          onAddUser={handleAddUser}
        />

      </div>
    </div>
  );
};

export default App;