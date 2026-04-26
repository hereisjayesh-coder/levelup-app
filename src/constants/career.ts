/**
 * Career tracking data and types
 */

export interface JobApplication {
   id: string;
   company: string;
   position: string;
   status: 'wishlist' | 'applied' | 'screening' | 'interview' | 'offer' | 'rejected' | 'accepted';
   appliedDate: string;
   salary?: {
      min: number;
      max: number;
      currency: string;
   };
   location: string;
   remote: boolean;
   notes: string;
   interviewDates?: string[];
   offerDate?: string;
   deadline?: string;
}

export interface Interview {
   id: string;
   jobId: string;
   company: string;
   position: string;
   type: 'phone' | 'video' | 'onsite' | 'technical' | 'hr' | 'final';
   date: string;
   duration: number; // minutes
   interviewer?: string;
   notes: string;
   completed: boolean;
   rating?: 1 | 2 | 3 | 4 | 5;
}

export interface NetworkingContact {
   id: string;
   name: string;
   company: string;
   position: string;
   platform: 'linkedin' | 'email' | 'phone' | 'in-person' | 'conference' | 'other';
   lastContact: string;
   notes: string;
   relationship: 'referral' | 'mentor' | 'recruiter' | 'colleague' | 'friend' | 'other';
}

export const JOB_STATUS_CONFIG: Record<string, { label: string; color: string; emoji: string }> = {
   wishlist: { label: 'Wishlist', color: '#9E9E9E', emoji: '⭐' },
   applied: { label: 'Applied', color: '#2196F3', emoji: '📨' },
   screening: { label: 'Screening', color: '#FF9800', emoji: '📞' },
   interview: { label: 'Interview', color: '#9C27B0', emoji: '💼' },
   offer: { label: 'Offer', color: '#4CAF50', emoji: '🎉' },
   rejected: { label: 'Rejected', color: '#F44336', emoji: '❌' },
   accepted: { label: 'Accepted', color: '#00C853', emoji: '✅' },
};

export const INTERVIEW_PREP_CHECKLIST = [
   {
      category: 'Research', items: [
         'Research company mission and values',
         'Review recent company news',
         'Understand products/services',
         'Research interviewer on LinkedIn',
         'Prepare questions about the role',
      ]
   },
   {
      category: 'Technical Prep', items: [
         'Review job description requirements',
         'Practice coding challenges',
         'Review data structures & algorithms',
         'Prepare portfolio/projects to discuss',
         'Test equipment for virtual interview',
      ]
   },
   {
      category: 'Behavioral Prep', items: [
         'Prepare STAR stories',
         'Practice common behavioral questions',
         'Prepare examples of challenges/conflicts',
         'Prepare leadership examples',
         'Practice your elevator pitch',
      ]
   },
   {
      category: 'Logistics', items: [
         'Plan outfit',
         'Test video/audio setup',
         'Prepare printed resume copies',
         'Plan transportation/route',
         'Arrive 10-15 minutes early',
      ]
   },
];

export const SALARY_NEGOTIATION_TIPS = [
   {
      title: 'Research market rates',
      description: 'Use Glassdoor, Levels.fyi, and LinkedIn Salary to understand your worth',
   },
   {
      title: 'Wait for them to give a number first',
      description: 'Let the employer anchor the negotiation with their initial offer',
   },
   {
      title: 'Consider the total package',
      description: 'Equity, bonuses, benefits, WFH, PTO all have value beyond base salary',
   },
   {
      title: 'Ask for 10-20% more',
      description: 'Most companies expect negotiation and have room to increase their offer',
   },
   {
      title: 'Practice your pitch',
      description: 'Prepare specific examples of value you\'ll bring to justify your ask',
   },
   {
      title: 'Get it in writing',
      description: 'Always get the final offer in writing before accepting',
   },
];
