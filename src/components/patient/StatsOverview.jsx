import React from 'react';
import { TrendingUp, Calendar, Award, Flame } from 'lucide-react';

const StatsOverview = () => {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-between">
        <div className="flex justify-between items-start mb-2">
          <div className="p-2 bg-orange-100 text-orange-600 rounded-lg">
            <Flame size={20} />
          </div>
          <span className="text-xs font-medium text-gray-400 bg-gray-50 px-2 py-0.5 rounded-full">--</span>
        </div>
        <div>
          <h3 className="text-2xl font-bold text-gray-900">0</h3>
          <p className="text-sm text-gray-500">Day Streak</p>
        </div>
      </div>

      <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-between">
        <div className="flex justify-between items-start mb-2">
          <div className="p-2 bg-blue-100 text-blue-600 rounded-lg">
            <TrendingUp size={20} />
          </div>
          <span className="text-xs font-medium text-gray-400 bg-gray-50 px-2 py-0.5 rounded-full">--</span>
        </div>
        <div>
          <h3 className="text-2xl font-bold text-gray-900">--%</h3>
          <p className="text-sm text-gray-500">Mobility Score</p>
        </div>
      </div>

      <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-between">
        <div className="flex justify-between items-start mb-2">
          <div className="p-2 bg-purple-100 text-purple-600 rounded-lg">
            <Calendar size={20} />
          </div>
        </div>
        <div>
          <h3 className="text-2xl font-bold text-gray-900">0h</h3>
          <p className="text-sm text-gray-500">Practice this week</p>
        </div>
      </div>

      <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-between">
        <div className="flex justify-between items-start mb-2">
          <div className="p-2 bg-yellow-100 text-yellow-600 rounded-lg">
            <Award size={20} />
          </div>
          <span className="text-xs font-medium text-gray-500">Level 1</span>
        </div>
        <div>
          <h3 className="text-2xl font-bold text-gray-900">0/0</h3>
          <p className="text-sm text-gray-500">Badges Earned</p>
        </div>
      </div>
    </div>
  );
};

export default StatsOverview;
