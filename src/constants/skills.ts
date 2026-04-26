/**
 * Skills data for the Mind pillar
 */

export interface Skill {
   id: string;
   name: string;
   category: 'technical' | 'business' | 'creative' | 'personal';
   emoji: string;
   description: string;
   levels: {
      beginner: string;
      intermediate: string;
      advanced: string;
      expert: string;
   };
   resources: {
      title: string;
      type: 'video' | 'article' | 'course' | 'book' | 'practice';
      url: string;
      duration?: string;
   }[];
   milestones: {
      title: string;
      description: string;
      xp: number;
   }[];
}

export const SKILLS: Record<string, Skill> = {
   powerbi: {
      id: 'powerbi',
      name: 'Power BI',
      category: 'technical',
      emoji: '📊',
      description: 'Business intelligence and data visualization',
      levels: {
         beginner: 'Learn basics of Power BI Desktop and simple dashboards',
         intermediate: 'Create complex reports with DAX and data modeling',
         advanced: 'Build enterprise solutions with Power BI Service',
         expert: 'Architect scalable BI solutions and teach others',
      },
      resources: [
         {
            title: 'Power BI Fundamentals',
            type: 'course',
            url: 'https://learn.microsoft.com/en-us/power-bi/',
            duration: '8 hours',
         },
         {
            title: 'DAX Patterns',
            type: 'article',
            url: 'https://www.sqlbi.com/dax-patterns/',
         },
         {
            title: 'Power BI Guy YouTube',
            type: 'video',
            url: 'https://www.youtube.com/@GuyInACube',
         },
      ],
      milestones: [
         {
            title: 'First Dashboard',
            description: 'Create your first interactive dashboard',
            xp: 100,
         },
         {
            title: 'DAX Master',
            description: 'Write 10 custom DAX measures',
            xp: 200,
         },
         {
            title: 'Data Model Expert',
            description: 'Build a star schema data model',
            xp: 300,
         },
      ],
   },
   sql: {
      id: 'sql',
      name: 'SQL',
      category: 'technical',
      emoji: '🗄️',
      description: 'Database querying and management',
      levels: {
         beginner: 'Basic SELECT, WHERE, JOIN queries',
         intermediate: 'Subqueries, CTEs, window functions',
         advanced: 'Query optimization and database design',
         expert: 'Database architecture and performance tuning',
      },
      resources: [
         {
            title: 'SQLBolt Interactive Tutorial',
            type: 'practice',
            url: 'https://sqlbolt.com/',
         },
         {
            title: 'Mode SQL Tutorial',
            type: 'course',
            url: 'https://mode.com/sql-tutorial/',
            duration: '12 hours',
         },
         {
            title: 'LeetCode SQL Problems',
            type: 'practice',
            url: 'https://leetcode.com/problemset/database/',
         },
      ],
      milestones: [
         {
            title: 'Query Novice',
            description: 'Complete 10 SQL challenges',
            xp: 100,
         },
         {
            title: 'Join Master',
            description: 'Master all types of JOINs',
            xp: 150,
         },
         {
            title: 'Performance Pro',
            description: 'Optimize a slow query by 50%',
            xp: 250,
         },
      ],
   },
   python: {
      id: 'python',
      name: 'Python',
      category: 'technical',
      emoji: '🐍',
      description: 'Programming and data analysis',
      levels: {
         beginner: 'Basic syntax, variables, loops, functions',
         intermediate: 'OOP, data structures, pandas, numpy',
         advanced: 'Web scraping, APIs, automation, ML basics',
         expert: 'Framework development and system architecture',
      },
      resources: [
         {
            title: 'Python.org Tutorial',
            type: 'course',
            url: 'https://docs.python.org/3/tutorial/',
            duration: '10 hours',
         },
         {
            title: 'Automate the Boring Stuff',
            type: 'book',
            url: 'https://automatetheboringstuff.com/',
         },
         {
            title: 'Real Python',
            type: 'article',
            url: 'https://realpython.com/',
         },
      ],
      milestones: [
         {
            title: 'Hello World',
            description: 'Write your first Python program',
            xp: 50,
         },
         {
            title: 'Data Wrangler',
            description: 'Analyze a dataset with pandas',
            xp: 200,
         },
         {
            title: 'Automation Master',
            description: 'Automate a repetitive task',
            xp: 300,
         },
      ],
   },
   excel: {
      id: 'excel',
      name: 'Excel',
      category: 'business',
      emoji: '📈',
      description: 'Spreadsheet analysis and modeling',
      levels: {
         beginner: 'Basic formulas, formatting, charts',
         intermediate: 'VLOOKUP, pivot tables, complex formulas',
         advanced: 'Macros, VBA, financial modeling',
         expert: 'Enterprise solutions and training',
      },
      resources: [
         {
            title: 'Excel Jet',
            type: 'article',
            url: 'https://exceljet.net/',
         },
         {
            title: 'Chandoo',
            type: 'course',
            url: 'https://chandoo.org/',
            duration: '15 hours',
         },
         {
            title: 'Excel Campus YouTube',
            type: 'video',
            url: 'https://www.youtube.com/@ExcelCampus',
         },
      ],
      milestones: [
         {
            title: 'Formula Fundamentals',
            description: 'Master 20 essential formulas',
            xp: 100,
         },
         {
            title: 'Pivot Power',
            description: 'Create 5 pivot table reports',
            xp: 150,
         },
         {
            title: 'VBA Virtuoso',
            description: 'Write your first macro',
            xp: 250,
         },
      ],
   },
   communication: {
      id: 'communication',
      name: 'Communication',
      category: 'personal',
      emoji: '💬',
      description: 'Effective verbal and written communication',
      levels: {
         beginner: 'Clear email writing and basic presentations',
         intermediate: 'Persuasive writing and confident speaking',
         advanced: 'Leadership communication and storytelling',
         expert: 'Executive presence and influence',
      },
      resources: [
         {
            title: 'Toastmasters',
            type: 'practice',
            url: 'https://www.toastmasters.org/',
         },
         {
            title: 'Crucial Conversations',
            type: 'book',
            url: 'https://www.amazon.com/Crucial-Conversations-Talking-Stakes-Second/dp/1469266822',
         },
         {
            title: 'TED Talks on Communication',
            type: 'video',
            url: 'https://www.ted.com/playlists/226/before_public_speaking',
         },
      ],
      milestones: [
         {
            title: 'First Presentation',
            description: 'Deliver a 5-minute presentation',
            xp: 100,
         },
         {
            title: 'Feedback Champion',
            description: 'Give constructive feedback 10 times',
            xp: 150,
         },
         {
            title: 'Influence Master',
            description: 'Lead a successful negotiation',
            xp: 300,
         },
      ],
   },
   projectManagement: {
      id: 'projectManagement',
      name: 'Project Management',
      category: 'business',
      emoji: '📋',
      description: 'Planning, executing, and delivering projects',
      levels: {
         beginner: 'Basic task management and timelines',
         intermediate: 'Agile/Scrum, stakeholder management',
         advanced: 'Risk management, budget control',
         expert: 'Program management and PMO leadership',
      },
      resources: [
         {
            title: 'PMP Exam Prep',
            type: 'course',
            url: 'https://www.pmi.org/',
            duration: '40 hours',
         },
         {
            title: 'Asana Academy',
            type: 'course',
            url: 'https://academy.asana.com/',
            duration: '5 hours',
         },
         {
            title: 'Atlassian Agile Guide',
            type: 'article',
            url: 'https://www.atlassian.com/agile',
         },
      ],
      milestones: [
         {
            title: 'First Project',
            description: 'Successfully complete a small project',
            xp: 150,
         },
         {
            title: 'Agile Practitioner',
            description: 'Run 5 sprint ceremonies',
            xp: 200,
         },
         {
            title: 'Certified PM',
            description: 'Earn a PM certification',
            xp: 400,
         },
      ],
   },
};

export const SKILL_CATEGORIES = {
   technical: { name: 'Technical', color: '#3B82F6', emoji: '💻' },
   business: { name: 'Business', color: '#10B981', emoji: '💼' },
   creative: { name: 'Creative', color: '#F59E0B', emoji: '🎨' },
   personal: { name: 'Personal Development', color: '#8B5CF6', emoji: '🌟' },
};
