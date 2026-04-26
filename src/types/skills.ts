import { Timestamp } from 'firebase/firestore';

export interface SkillProgress {
   skillId: string;
   name: string;
   currentLevel: number; // 0-100 percentage
   sessionsCompleted: number;
   totalHours: number;
   lastPracticed: Timestamp | null;
   subtopics: SkillSubtopic[];
}

export interface SkillSubtopic {
   id: string;
   label: string;
   completed: boolean;
   xpReward: number;
   estimatedHours?: number;
}

export interface SkillRoadmap {
   roadmap: RoadmapSkill[];
   currentSkillIndex: number;
   totalSkillsCompleted: number;
}

export interface RoadmapSkill {
   skillId: string;
   name: string;
   status: 'locked' | 'active' | 'complete';
   estimatedWeeks: number;
   startedAt: Timestamp | null;
   completedAt: Timestamp | null;
   completionPercentage: number;
   subtopics: SkillSubtopic[];
   resources?: SkillResource[];
}

export interface SkillResource {
   title: string;
   url: string;
   type: 'video' | 'article' | 'course' | 'documentation';
}

export interface Project {
   id: string;
   name: string;
   description: string;
   tools: string[];
   status: 'not_started' | 'in_progress' | 'complete';
   githubUrl?: string;
   startDate: Timestamp | null;
   completedDate: Timestamp | null;
   notes: string;
   xpReward: number;
}
