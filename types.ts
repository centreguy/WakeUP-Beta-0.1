export enum ActivityMode {
  STUDY = 'STUDY',
  OUTING = 'OUTING'
}

export interface ChartDataPoint {
  name: string;
  value1: number;
  value2: number;
  color: string;
}

export interface UserStats {
  studyTime: number; // in seconds
  outingTime: number; // in seconds
}

export interface UserProfile {
  id: string;
  name: string;
  color: string;
  stats: UserStats;
  isBot?: boolean; // To distinguish between real users and simulated competitors
}