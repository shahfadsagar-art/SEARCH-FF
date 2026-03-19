export type Role = 'Rusher' | 'Sniper' | 'Support' | 'IGL';
export type ExperienceLevel = 'Beginner' | 'Semi-Pro' | 'Pro';
export type Availability = 'Active' | 'Looking for Team';

export interface Player {
  id: string;
  game_name: string;
  uid: string;
  older_squads: string;
  esports_experience: string;
  experience_level: ExperienceLevel;
  clips_link: string;
  social_links: {
    facebook?: string;
    instagram?: string;
    discord?: string;
    youtube?: string;
  };
  role: Role;
  kd_ratio: number;
  win_rate: number;
  region: string;
  ai_score: number;
  ai_analysis: {
    strengths: string[];
    weaknesses: string[];
    summary: string;
  };
  availability: Availability;
  device?: string;
  sensitivity?: string;
  created_at: string;
}

export interface Team {
  id: string;
  team_name: string;
  requirements: string;
  contact_info: string;
}
