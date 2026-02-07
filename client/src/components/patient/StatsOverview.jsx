import React, { useEffect, useState } from 'react';
import { TrendingUp, Activity, Award, Brain } from 'lucide-react';
import axios from 'axios';

const StatsOverview = () => {
  const [aiData, setAiData] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchAIData = async () => {
    try {
      // Fetch from AI Server
      const response = await axios.get('http://localhost:8000/api/analysis?age_group=8-10');
      setAiData(response.data);
    } catch (error) {
      console.error("Error fetching AI analysis:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAIData();
    
    // Real-time polling for updates during/after sessions
    const interval = setInterval(fetchAIData, 2000); // Update every 2 seconds
    return () => clearInterval(interval);
  }, []);

  if (loading) {
      return <div className="p-4 text-center text-gray-500 animate-pulse">Loading AI Recovery Insights...</div>;
  }

  if (!aiData) {
      return <div className="p-4 text-center text-gray-500">AI Server Unavailable</div>;
  }

  const { neuroplasticity, developmental_comparison } = aiData;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {/* 1. Recovery Progress (Catch-up) - HIGHLIGHTED */}
      <div className="bg-gradient-to-br from-green-50 to-green-100 p-4 rounded-xl shadow-sm border border-green-200 flex flex-col justify-between relative overflow-hidden">
        <div className="absolute top-0 right-0 p-2 opacity-10">
            <Award size={60} className="text-green-600" />
        </div>
        <div className="flex justify-between items-start mb-2 relative z-10">
          <div className="p-2 bg-green-200 text-green-700 rounded-lg">
            <Award size={20} />
          </div>
          <span className="text-xs font-bold text-green-700 bg-green-200 px-2 py-0.5 rounded-full">Primary Goal</span>
        </div>
        <div className="relative z-10">
          <h3 className="text-3xl font-extrabold text-green-900">{developmental_comparison.catch_up_percentage}%</h3>
          <p className="text-sm font-medium text-green-700">Recovery to Normal</p>
          <div className="w-full bg-green-200 h-1.5 rounded-full mt-2">
            <div className="bg-green-600 h-1.5 rounded-full transition-all duration-500" style={{ width: `${developmental_comparison.catch_up_percentage}%` }}></div>
          </div>
        </div>
      </div>

      {/* 2. Developmental Gap Analysis */}
      <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-between">
        <div className="flex justify-between items-start mb-2">
          <div className="p-2 bg-orange-100 text-orange-600 rounded-lg">
            <Activity size={20} />
          </div>
          <span className="text-xs font-medium text-orange-600 bg-orange-50 px-2 py-0.5 rounded-full">Gap Analysis</span>
        </div>
        <div>
          <h3 className="text-2xl font-bold text-gray-900">{developmental_comparison.developmental_gap_score}</h3>
          <p className="text-sm text-gray-500">Developmental Gap Score</p>
          <p className="text-xs text-orange-500 mt-1">Lower is better</p>
        </div>
      </div>

      {/* 3. Neuroplasticity Score */}
      <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-between">
        <div className="flex justify-between items-start mb-2">
          <div className="p-2 bg-purple-100 text-purple-600 rounded-lg">
            <Brain size={20} />
          </div>
          <span className="text-xs font-medium text-purple-600 bg-purple-50 px-2 py-0.5 rounded-full">AI Neuro-Metric</span>
        </div>
        <div>
          <h3 className="text-2xl font-bold text-gray-900">{neuroplasticity.score}</h3>
          <p className="text-sm text-gray-500">Neuroplasticity Score</p>
        </div>
      </div>

      {/* 4. Learning Trend */}
      <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-between">
        <div className="flex justify-between items-start mb-2">
          <div className="p-2 bg-blue-100 text-blue-600 rounded-lg">
            <TrendingUp size={20} />
          </div>
          <span className="text-xs font-medium text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full">AI Pattern</span>
        </div>
        <div>
          <h3 className="text-lg font-bold text-gray-900">{neuroplasticity.trend}</h3>
          <p className="text-sm text-gray-500">Learning Curve</p>
        </div>
      </div>
    </div>
  );
};

export default StatsOverview;
