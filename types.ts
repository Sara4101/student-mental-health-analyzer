export interface StudentData {
  sleep_hours: number | string;
  study_hours: number | string;
  physical_activity_mins: number | string;
  social_media_hours: number | string;
  mood_rating_1_5: number | string;
  water_intake_litres: number | string;
  attendance_percent: number | string;
}

export type StressLevel = 'Low' | 'Medium' | 'High';

export interface PredictionResponse {
  stress_level: StressLevel;
  isMock?: boolean; // To indicate if backend was unreachable
}

export interface AdviceResponse {
  advice: string;
}