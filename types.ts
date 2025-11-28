export enum AbuseType {
  Sexual = 'sexual',
  Physical = 'physical',
  Emotional = 'emotional',
}

export interface Therapist {
  id: string;
  name: string;
  specialty: string;
  location: string;
  imageUrl: string;
  available: boolean;
  rating: number;
}

export interface Post {
  id: string;
  author: string;
  avatar: string;
  content: string;
  likes: number;
  timestamp: string;
  tags: string[];
}

export interface MoodEntry {
  id: string;
  timestamp: string;
  moodScore: number; // 1-10
  label: string;
  note: string;
  aiAdvice: string[];
}

export interface MoodAnalysisResponse {
  sentimentScore: number;
  sentimentLabel: string;
  empatheticSummary: string;
  copingStrategies: string[];
}
