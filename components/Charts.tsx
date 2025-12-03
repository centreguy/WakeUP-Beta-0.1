import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { ChartDataPoint, ActivityMode } from '../types';

interface ChartsProps {
  barData: ChartDataPoint[];
  pieData: ChartDataPoint[];
  viewMode: ActivityMode; // Renamed from activeMode to viewMode to clarify it's for display
}

const formatTooltipValue = (value: number) => {
  const mins = Math.floor(value);
  const secs = Math.round((value - mins) * 60);
  return `${mins}분 ${secs}초`;
};

export const DashboardCharts: React.FC<ChartsProps> = ({ barData, pieData, viewMode }) => {
  const hasData = barData.length > 0;
  const isStudy = viewMode === ActivityMode.STUDY;

  if (!hasData) {
    return (
      <div className="grid grid-cols-1 gap-6 mt-2">
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-8 h-[300px] flex items-center justify-center flex-col text-slate-400 text-center">
           <div className="bg-white p-4 rounded-full mb-4 shadow-sm">
             <span className="text-3xl">📊</span>
           </div>
           <p className="font-semibold text-slate-500 mb-1">데이터가 없습니다</p>
           <p className="text-sm">시간 기록을 시작하면<br/>여기에 그래프가 나타납니다.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm h-[320px]">
        <div className="flex items-center justify-between mb-4 px-2">
          <h3 className="font-bold text-slate-700">
            {isStudy ? '📚 사용자별 공부 시간' : '🌿 사용자별 외출 시간'}
          </h3>
          <span className={`text-xs font-bold px-2 py-1 rounded-full ${isStudy ? 'bg-indigo-100 text-indigo-700' : 'bg-green-100 text-green-700'}`}>
            {isStudy ? 'Study Data' : 'Outing Data'}
          </span>
        </div>
        <ResponsiveContainer width="100%" height="85%">
          <BarChart
            data={barData}
            margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
            barSize={32}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
            <XAxis 
              dataKey="name" 
              stroke="#64748b" 
              tick={{ fill: '#64748b', fontSize: 12 }} 
              axisLine={false}
              tickLine={false}
              dy={10}
            />
            <YAxis 
              stroke="#64748b" 
              tick={{ fill: '#64748b', fontSize: 11 }} 
              axisLine={false}
              tickLine={false}
              allowDecimals={false} 
            />
            <Tooltip
              cursor={{ fill: '#f1f5f9' }}
              contentStyle={{ backgroundColor: '#ffffff', borderColor: '#e2e8f0', color: '#1e293b', borderRadius: '12px', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
              itemStyle={{ color: '#1e293b', fontWeight: 600 }}
              formatter={(value: number) => [formatTooltipValue(value)]}
            />
            <Bar 
              dataKey={isStudy ? "value1" : "value2"} 
              name={isStudy ? "공부" : "외출"} 
              radius={[6, 6, 6, 6]} 
              animationDuration={800} 
            >
              {barData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm h-[320px]">
        <h3 className="font-bold text-slate-700 mb-4 px-2 text-center">
           {isStudy ? '공부 활동 비율' : '외출 활동 비율'}
        </h3>
        <ResponsiveContainer width="100%" height="85%">
          <PieChart>
            <Pie
              data={pieData}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={90}
              paddingAngle={5}
              dataKey={isStudy ? "value1" : "value2"}
              nameKey="name"
              label={({ name, percent }) => percent > 0.1 ? `${name}` : ''}
              labelLine={false}
            >
              {pieData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} strokeWidth={2} stroke="#fff" />
              ))}
            </Pie>
            <Tooltip
               contentStyle={{ backgroundColor: '#ffffff', borderColor: '#e2e8f0', color: '#1e293b', borderRadius: '12px', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
               itemStyle={{ color: '#1e293b', fontWeight: 600 }}
               formatter={(value: number) => [formatTooltipValue(value), isStudy ? "공부 시간" : "외출 시간"]}
            />
            <Legend iconType="circle" wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};