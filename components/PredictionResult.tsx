import React from 'react';
import { StressLevel } from '../types';
import { Brain, CheckCircle, AlertTriangle, XCircle, Sparkles } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

interface PredictionResultProps {
  level: StressLevel;
  isMock?: boolean;
  advice: string | null;
  loadingAdvice: boolean;
  onGetAdvice: () => void;
}

const PredictionResult: React.FC<PredictionResultProps> = ({ 
  level, 
  isMock, 
  advice, 
  loadingAdvice, 
  onGetAdvice 
}) => {
  
  const getColor = (lvl: StressLevel) => {
    switch (lvl) {
      case 'Low': return { text: 'text-green-600', bg: 'bg-green-100', border: 'border-green-200', fill: '#16a34a' };
      case 'Medium': return { text: 'text-orange-600', bg: 'bg-orange-100', border: 'border-orange-200', fill: '#ea580c' };
      case 'High': return { text: 'text-red-600', bg: 'bg-red-100', border: 'border-red-200', fill: '#dc2626' };
      default: return { text: 'text-gray-600', bg: 'bg-gray-100', border: 'border-gray-200', fill: '#9ca3af' };
    }
  };

  const styles = getColor(level);

  const getIcon = (lvl: StressLevel) => {
    switch (lvl) {
      case 'Low': return <CheckCircle className="w-12 h-12 text-green-600" />;
      case 'Medium': return <AlertTriangle className="w-12 h-12 text-orange-600" />;
      case 'High': return <XCircle className="w-12 h-12 text-red-600" />;
    }
  };

  // Data for a simple gauge chart visualization
  const data = [
    { name: 'Value', value: level === 'Low' ? 33 : level === 'Medium' ? 66 : 100 },
    { name: 'Remaining', value: level === 'Low' ? 67 : level === 'Medium' ? 34 : 0 },
  ];

  return (
    <div className="h-full flex flex-col">
      <div className={`rounded-xl border ${styles.border} ${styles.bg} p-6 mb-6 flex flex-col items-center justify-center text-center relative overflow-hidden transition-all duration-500`}>
        {isMock && (
           <div className="absolute top-2 right-2 px-2 py-0.5 bg-gray-800 text-white text-xs rounded-full opacity-60">
             Simulation Mode
           </div>
        )}
        
        <div className="z-10 flex flex-col items-center">
          <div className="mb-4 p-3 bg-white rounded-full shadow-md">
            {getIcon(level)}
          </div>
          <h2 className="text-gray-700 font-medium text-sm uppercase tracking-wider mb-1">Predicted Stress Level</h2>
          <h1 className={`text-4xl font-extrabold ${styles.text} mb-4`}>{level}</h1>
          <p className="text-gray-600 text-sm max-w-xs">
            Based on your activity, sleep, and social habits.
          </p>
        </div>

        {/* Background Decorative Circle */}
        <div className="absolute -bottom-12 -right-12 w-48 h-48 bg-white opacity-20 rounded-full blur-2xl"></div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 flex-grow flex flex-col">
        <div className="flex items-center gap-2 mb-4">
          <Sparkles className="w-5 h-5 text-purple-600" />
          <h3 className="text-lg font-bold text-gray-800">AI Wellness Insight</h3>
        </div>

        {advice ? (
           <div className="prose prose-sm text-gray-600 animate-fadeIn">
             <p className="leading-relaxed">{advice}</p>
           </div>
        ) : (
          <div className="flex flex-col items-center justify-center flex-grow text-center py-8">
            <p className="text-gray-500 text-sm mb-4">
              Get personalized tips from our AI counselor based on your unique data profile.
            </p>
            <button
              onClick={onGetAdvice}
              disabled={loadingAdvice}
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-purple-600 hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 disabled:opacity-50 transition-all"
            >
              {loadingAdvice ? (
                <>
                  <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Analyzing...
                </>
              ) : (
                <>
                  <Brain className="mr-2 h-4 w-4" />
                  Generate Advice
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default PredictionResult;