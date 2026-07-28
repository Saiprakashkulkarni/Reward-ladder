export type MilestoneStatus = 'completed' | 'unlocked' | 'locked';

export interface RewardItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
  category: 'community' | 'swag' | 'grant' | 'mentorship' | 'career' | 'founding';
  highlight?: boolean;
}

export interface Milestone {
  id: string;
  levelNumber: number;
  levelCode: string;
  registrationsRequired: number;
  registrationsLabel: string;
  title: string;
  subtitle: string;
  rewards: RewardItem[];
  isLegendary?: boolean;
  bossTier?: boolean;
  badgeText: string;
  unlockRequirementText: string;
  gradient: string;
  perksDetail: string[];
}

export interface UserProgress {
  currentRegistrations: number;
  selectedMilestoneId?: string;
  soundEnabled: boolean;
  autoPlay: boolean;
}
