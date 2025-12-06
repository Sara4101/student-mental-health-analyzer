import { StudentData, PredictionResponse, StressLevel } from '../types';

const API_URL = 'http://127.0.0.1:8000/predict';

// Fallback logic in case the Python backend isn't running
const calculateMockStress = (data: StudentData): StressLevel => {
  const sleep = Number(data.sleep_hours);
  const social = Number(data.social_media_hours);
  const mood = Number(data.mood_rating_1_5);
  const activity = Number(data.physical_activity_mins);

  let score = 0;
  if (sleep < 6) score += 2;
  if (social > 4) score += 2;
  if (mood < 3) score += 2;
  if (activity < 30) score += 1;
  
  if (score >= 4) return 'High';
  if (score >= 2) return 'Medium';
  return 'Low';
};

export const predictStressLevel = async (data: StudentData): Promise<PredictionResponse> => {
  try {
    // Attempt to hit the actual backend
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        sleep_hours: Number(data.sleep_hours),
        study_hours: Number(data.study_hours),
        physical_activity_mins: Number(data.physical_activity_mins),
        social_media_hours: Number(data.social_media_hours),
        mood_rating_1_5: Number(data.mood_rating_1_5),
        water_intake_litres: Number(data.water_intake_litres),
        attendance_percent: Number(data.attendance_percent),
      }),
    });

    if (!response.ok) {
      throw new Error('Backend error');
    }

    const result = await response.json();
    return { stress_level: result.stress_level, isMock: false };

  } catch (error) {
    console.warn('Backend unavailable, using simulation mode.', error);
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 800));
    return { 
      stress_level: calculateMockStress(data), 
      isMock: true 
    };
  }
};