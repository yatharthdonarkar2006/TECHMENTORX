import React, { useState } from 'react';
import { Play, CheckCircle, Circle, Clock, Mic, Video, Award } from 'lucide-react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const TherapyPlan = () => {
  const navigate = useNavigate();
  const [tasks] = useState([
    { id: 1, title: 'Morning Stretch', duration: '5 mins', type: 'Movement', completed: true },
    { id: 2, title: 'Arm Raises', duration: '10 mins', type: 'Occupational', completed: false },
    { id: 3, title: 'Voice Pronunciation', duration: '5 mins', type: 'Speech', completed: false },
    { id: 4, title: 'Balance Walk', duration: '8 mins', type: 'Movement', completed: false },
  ]);

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="p-6 border-b border-gray-100 flex justify-between items-center">
        <div>
          <h2 className="text-lg font-bold text-gray-900">Today's Therapy Plan</h2>
          <p className="text-sm text-gray-500">4 tasks • 28 mins total</p>
        </div>
        <button 
          onClick={() => navigate('/patient/therapy-session')}
          className="flex items-center gap-2 px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-full font-medium transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
        >
          <Play size={18} fill="currentColor" />
          Start Session
        </button>
      </div>

      <div className="divide-y divide-gray-50">
        {tasks.map((task, index) => (
          <motion.div 
            key={task.id}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className={`p-4 flex items-center justify-between hover:bg-gray-50 transition-colors ${task.completed ? 'bg-gray-50/50' : ''}`}
          >
            <div className="flex items-center gap-4">
              <div className={`p-2 rounded-lg ${task.completed ? 'bg-green-100 text-green-600' : 'bg-blue-50 text-blue-600'}`}>
                {task.type === 'Speech' ? <Mic size={20} /> : <Video size={20} />}
              </div>
              <div>
                <h3 className={`font-medium ${task.completed ? 'text-gray-500 line-through' : 'text-gray-900'}`}>
                  {task.title}
                </h3>
                <div className="flex items-center gap-3 text-xs text-gray-500 mt-1">
                  <span className="flex items-center gap-1">
                    <Clock size={12} /> {task.duration}
                  </span>
                  <span className="px-2 py-0.5 bg-gray-100 rounded text-gray-600">
                    {task.type}
                  </span>
                </div>
              </div>
            </div>

            <div className="text-gray-400">
              {task.completed ? (
                <CheckCircle size={24} className="text-green-500" />
              ) : (
                <Circle size={24} />
              )}
            </div>
          </motion.div>
        ))}
      </div>
      
      <div className="bg-blue-50 p-4 border-t border-blue-100 flex items-center gap-3">
        <Award className="text-blue-600" size={20} />
        <p className="text-sm text-blue-800 font-medium">Complete all tasks to earn the "Daily Warrior" badge!</p>
      </div>
    </div>
  );
};

export default TherapyPlan;
