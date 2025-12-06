import React, { useState } from 'react';
import { 
  Activity, 
  Moon, 
  BookOpen, 
  Smartphone, 
  Smile, 
  Droplet, 
  CalendarCheck,
  LayoutDashboard
} from 'lucide-react';

import InputField from './components/InputField';
import PredictionResult from './components/PredictionResult';
import { predictStressLevel } from './services/predictionService';
import { getGeminiAdvice } from './services/geminiService';
import { StudentData, StressLevel } from './types';

const INITIAL_DATA: StudentData = {
  sleep_hours: "",
  study_hours: "",
  physical_activity_mins: "",
  social_media_hours: "",
  mood_rating_1_5: "",
  water_intake_litres: "",
  attendance_percent: "",
};

function App() {
  const [formData, setFormData] = useState<StudentData>(INITIAL_DATA);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<StressLevel | null>(null);
  const [isMock, setIsMock] = useState(false);
  
  // Advice State
  const [advice, setAdvice] = useState<string | null>(null);
  const [loadingAdvice, setLoadingAdvice] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handlePredict = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);
    setAdvice(null);
    setIsMock(false);

    try {
      const response = await predictStressLevel(formData);
      setResult(response.stress_level);
      setIsMock(!!response.isMock);
    } catch (error) {
      console.error("Fatal error during prediction", error);
    } finally {
      setLoading(false);
    }
  };

  const handleGetAdvice = async () => {
    if (!result) return;
    setLoadingAdvice(true);
    try {
      const adviceText = await getGeminiAdvice(formData, result);
      setAdvice(adviceText);
    } catch (error) {
      console.error("Error getting advice", error);
    } finally {
      setLoadingAdvice(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans pb-12">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-blue-600 p-2 rounded-lg">
              <Activity className="h-6 w-6 text-white" />
            </div>
            <h1 className="text-xl font-bold text-gray-900 tracking-tight">
              Student Stress Guardian
            </h1>
          </div>
          <div className="text-sm text-gray-500 hidden sm:block">
            Powered by Random Forest & Gemini 2.5
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Form */}
          <div className="lg:col-span-7 xl:col-span-8">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 sm:p-8">
              <div className="flex items-center gap-2 mb-6 border-b border-gray-100 pb-4">
                <LayoutDashboard className="text-blue-600 w-5 h-5" />
                <h2 className="text-lg font-bold text-gray-800">Daily Health Metrics</h2>
              </div>
              
              <form onSubmit={handlePredict}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <InputField
                    label="Sleep Hours"
                    name="sleep_hours"
                    value={formData.sleep_hours}
                    onChange={handleChange}
                    icon={Moon}
                    placeholder="e.g. 7.5"
                    min="0" max="24" step="0.5" unit="hrs"
                  />
                  
                  <InputField
                    label="Study Hours"
                    name="study_hours"
                    value={formData.study_hours}
                    onChange={handleChange}
                    icon={BookOpen}
                    placeholder="e.g. 4.0"
                    min="0" max="24" step="0.5" unit="hrs"
                  />
                  
                  <InputField
                    label="Physical Activity"
                    name="physical_activity_mins"
                    value={formData.physical_activity_mins}
                    onChange={handleChange}
                    icon={Activity}
                    placeholder="e.g. 45"
                    min="0" max="300" step="1" unit="mins"
                  />
                  
                  <InputField
                    label="Social Media"
                    name="social_media_hours"
                    value={formData.social_media_hours}
                    onChange={handleChange}
                    icon={Smartphone}
                    placeholder="e.g. 2.5"
                    min="0" max="24" step="0.5" unit="hrs"
                  />
                  
                  <InputField
                    label="Water Intake"
                    name="water_intake_litres"
                    value={formData.water_intake_litres}
                    onChange={handleChange}
                    icon={Droplet}
                    placeholder="e.g. 2.0"
                    min="0" max="10" step="0.1" unit="L"
                  />
                  
                  <InputField
                    label="Attendance"
                    name="attendance_percent"
                    value={formData.attendance_percent}
                    onChange={handleChange}
                    icon={CalendarCheck}
                    placeholder="e.g. 95"
                    min="0" max="100" step="1" unit="%"
                  />
                  
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Mood Rating (1-5)
                    </label>
                    <div className="flex items-center gap-4 bg-gray-50 p-4 rounded-lg border border-gray-200">
                      <Smile className="text-yellow-500 w-6 h-6 flex-shrink-0" />
                      <input
                        type="range"
                        name="mood_rating_1_5"
                        min="1"
                        max="5"
                        step="1"
                        value={formData.mood_rating_1_5 || 3}
                        onChange={handleChange}
                        className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                      />
                      <span className="text-lg font-bold text-gray-700 w-8 text-center">
                        {formData.mood_rating_1_5 || 3}
                      </span>
                    </div>
                    <div className="flex justify-between text-xs text-gray-400 mt-1 px-12">
                      <span>Low</span>
                      <span>High</span>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-gray-100 flex justify-end">
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full sm:w-auto px-8 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all disabled:opacity-70 disabled:cursor-not-allowed shadow-lg shadow-blue-200 flex items-center justify-center"
                  >
                    {loading ? (
                       <>
                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Processing...
                      </>
                    ) : (
                      "Predict Stress Level"
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>

          {/* Right Column: Results */}
          <div className="lg:col-span-5 xl:col-span-4 h-full">
            {result ? (
              <PredictionResult 
                level={result} 
                isMock={isMock} 
                advice={advice}
                loadingAdvice={loadingAdvice}
                onGetAdvice={handleGetAdvice}
              />
            ) : (
              <div className="h-full bg-white rounded-xl shadow-sm border border-gray-200 p-8 flex flex-col items-center justify-center text-center text-gray-400 border-dashed min-h-[400px]">
                <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mb-4">
                  <Activity className="w-10 h-10 text-gray-300" />
                </div>
                <p className="text-lg font-medium text-gray-500">No prediction yet</p>
                <p className="text-sm mt-2 max-w-xs">
                  Fill out the metrics on the left and click predict to see your stress analysis.
                </p>
              </div>
            )}
          </div>

        </div>
      </main>
    </div>
  );
}

export default App;