// Progressive Calisthenics Workout Plans
// 3-day split: Push / Pull / Legs (repeating cycle)

export interface Exercise {
   name: string;
   emoji: string;
   sets: number;
   repsMin: number;
   repsMax: number;
   notes?: string;
}

export interface WorkoutDay {
   name: 'Push' | 'Pull' | 'Legs' | 'Rest';
   emoji: string;
   exercises: Exercise[];
}

export interface WorkoutPlan {
   id: 'beginner' | 'intermediate' | 'advanced';
   name: string;
   description: string;
   unlockRequirements: {
      pullUps: number;
      pushUps: number;
      squats: number;
   };
   schedule: WorkoutDay[];
}

// BEGINNER PLAN
export const BEGINNER_PLAN: WorkoutPlan = {
   id: 'beginner',
   name: 'Beginner Calisthenics',
   description: 'Perfect for starting your fitness journey. Focus on building foundation strength.',
   unlockRequirements: {
      pullUps: 0,
      pushUps: 0,
      squats: 0,
   },
   schedule: [
      {
         name: 'Push',
         emoji: '💪',
         exercises: [
            {
               name: 'Push-ups',
               emoji: '⬆️',
               sets: 3,
               repsMin: 5,
               repsMax: 10,
               notes: 'Knee push-ups if needed',
            },
            {
               name: 'Pike Push-ups',
               emoji: '🔺',
               sets: 3,
               repsMin: 3,
               repsMax: 8,
               notes: 'Targets shoulders',
            },
            {
               name: 'Dips (Assisted)',
               emoji: '⬇️',
               sets: 3,
               repsMin: 3,
               repsMax: 8,
               notes: 'Use chair or bench',
            },
            {
               name: 'Plank Hold',
               emoji: '🪵',
               sets: 3,
               repsMin: 20,
               repsMax: 40,
               notes: 'Seconds, not reps',
            },
         ],
      },
      {
         name: 'Pull',
         emoji: '🔽',
         exercises: [
            {
               name: 'Pull-ups (Assisted)',
               emoji: '🆙',
               sets: 3,
               repsMin: 3,
               repsMax: 8,
               notes: 'Negatives or band-assisted',
            },
            {
               name: 'Inverted Rows',
               emoji: '↔️',
               sets: 3,
               repsMin: 8,
               repsMax: 12,
               notes: 'Use table or bar',
            },
            {
               name: 'Dead Hang',
               emoji: '🤏',
               sets: 3,
               repsMin: 15,
               repsMax: 30,
               notes: 'Seconds, build grip',
            },
            {
               name: 'Bicep Curls (Band)',
               emoji: '💪',
               sets: 3,
               repsMin: 10,
               repsMax: 15,
               notes: 'Optional accessory',
            },
         ],
      },
      {
         name: 'Legs',
         emoji: '🦵',
         exercises: [
            {
               name: 'Bodyweight Squats',
               emoji: '⬇️',
               sets: 3,
               repsMin: 12,
               repsMax: 20,
               notes: 'Full depth',
            },
            {
               name: 'Lunges',
               emoji: '🚶',
               sets: 3,
               repsMin: 8,
               repsMax: 12,
               notes: 'Each leg',
            },
            {
               name: 'Calf Raises',
               emoji: '👟',
               sets: 3,
               repsMin: 15,
               repsMax: 20,
               notes: 'Slow tempo',
            },
            {
               name: 'Glute Bridges',
               emoji: '🌉',
               sets: 3,
               repsMin: 12,
               repsMax: 20,
               notes: 'Squeeze at top',
            },
         ],
      },
      {
         name: 'Rest',
         emoji: '😴',
         exercises: [],
      },
   ],
};

// INTERMEDIATE PLAN
export const INTERMEDIATE_PLAN: WorkoutPlan = {
   id: 'intermediate',
   name: 'Intermediate Calisthenics',
   description: 'Level up with harder variations. Build serious strength.',
   unlockRequirements: {
      pullUps: 10,
      pushUps: 30,
      squats: 50,
   },
   schedule: [
      {
         name: 'Push',
         emoji: '💪',
         exercises: [
            {
               name: 'Push-ups',
               emoji: '⬆️',
               sets: 3,
               repsMin: 15,
               repsMax: 25,
               notes: 'Standard or diamond',
            },
            {
               name: 'Pike Push-ups',
               emoji: '🔺',
               sets: 3,
               repsMin: 10,
               repsMax: 15,
               notes: 'Elevate feet',
            },
            {
               name: 'Dips',
               emoji: '⬇️',
               sets: 3,
               repsMin: 10,
               repsMax: 15,
               notes: 'Full ROM',
            },
            {
               name: 'Pseudo Planche Push-ups',
               emoji: '🚀',
               sets: 3,
               repsMin: 5,
               repsMax: 10,
               notes: 'Lean forward',
            },
         ],
      },
      {
         name: 'Pull',
         emoji: '🔽',
         exercises: [
            {
               name: 'Pull-ups',
               emoji: '🆙',
               sets: 3,
               repsMin: 8,
               repsMax: 15,
               notes: 'Strict form',
            },
            {
               name: 'Chin-ups',
               emoji: '💪',
               sets: 3,
               repsMin: 8,
               repsMax: 12,
               notes: 'Underhand grip',
            },
            {
               name: 'L-Sit Hold',
               emoji: '🪑',
               sets: 3,
               repsMin: 10,
               repsMax: 20,
               notes: 'Seconds',
            },
            {
               name: 'Archer Rows',
               emoji: '🏹',
               sets: 3,
               repsMin: 8,
               repsMax: 12,
               notes: 'Each side',
            },
         ],
      },
      {
         name: 'Legs',
         emoji: '🦵',
         exercises: [
            {
               name: 'Pistol Squat Progression',
               emoji: '🎯',
               sets: 3,
               repsMin: 5,
               repsMax: 10,
               notes: 'Assisted if needed',
            },
            {
               name: 'Bulgarian Split Squats',
               emoji: '🇧🇬',
               sets: 3,
               repsMin: 10,
               repsMax: 15,
               notes: 'Each leg',
            },
            {
               name: 'Jump Squats',
               emoji: '💥',
               sets: 3,
               repsMin: 10,
               repsMax: 15,
               notes: 'Explosive',
            },
            {
               name: 'Single Leg Calf Raises',
               emoji: '👟',
               sets: 3,
               repsMin: 12,
               repsMax: 20,
               notes: 'Each leg',
            },
         ],
      },
      {
         name: 'Rest',
         emoji: '😴',
         exercises: [],
      },
   ],
};

// ADVANCED PLAN
export const ADVANCED_PLAN: WorkoutPlan = {
   id: 'advanced',
   name: 'Advanced Calisthenics',
   description: 'Elite skills and max strength. Muscle-ups, one-arm work, advanced holds.',
   unlockRequirements: {
      pullUps: 20,
      pushUps: 50,
      squats: 100, // or 20 pistol squats
   },
   schedule: [
      {
         name: 'Push',
         emoji: '💪',
         exercises: [
            {
               name: 'Handstand Push-ups',
               emoji: '🤸',
               sets: 3,
               repsMin: 5,
               repsMax: 10,
               notes: 'Wall-assisted OK',
            },
            {
               name: 'Planche Progression',
               emoji: '✈️',
               sets: 3,
               repsMin: 5,
               repsMax: 15,
               notes: 'Tuck/straddle/full',
            },
            {
               name: 'Archer Push-ups',
               emoji: '🏹',
               sets: 3,
               repsMin: 8,
               repsMax: 12,
               notes: 'Each side',
            },
            {
               name: 'Weighted Dips',
               emoji: '⚖️',
               sets: 3,
               repsMin: 8,
               repsMax: 12,
               notes: 'Add weight',
            },
         ],
      },
      {
         name: 'Pull',
         emoji: '🔽',
         exercises: [
            {
               name: 'Muscle-ups',
               emoji: '🔥',
               sets: 3,
               repsMin: 3,
               repsMax: 8,
               notes: 'Strict or kipping',
            },
            {
               name: 'One-Arm Pull-up Progression',
               emoji: '💪',
               sets: 3,
               repsMin: 3,
               repsMax: 6,
               notes: 'Assisted or negatives',
            },
            {
               name: 'Front Lever Hold',
               emoji: '🛡️',
               sets: 3,
               repsMin: 5,
               repsMax: 15,
               notes: 'Seconds, progression',
            },
            {
               name: 'Weighted Pull-ups',
               emoji: '⚖️',
               sets: 3,
               repsMin: 6,
               repsMax: 10,
               notes: 'Add weight',
            },
         ],
      },
      {
         name: 'Legs',
         emoji: '🦵',
         exercises: [
            {
               name: 'Pistol Squats',
               emoji: '🎯',
               sets: 3,
               repsMin: 10,
               repsMax: 15,
               notes: 'Each leg, full ROM',
            },
            {
               name: 'Shrimp Squats',
               emoji: '🦐',
               sets: 3,
               repsMin: 8,
               repsMax: 12,
               notes: 'Each leg',
            },
            {
               name: 'Box Jumps',
               emoji: '📦',
               sets: 3,
               repsMin: 10,
               repsMax: 15,
               notes: 'High box, explosive',
            },
            {
               name: 'Nordic Curls',
               emoji: '❄️',
               sets: 3,
               repsMin: 5,
               repsMax: 10,
               notes: 'Hamstring killer',
            },
         ],
      },
      {
         name: 'Rest',
         emoji: '😴',
         exercises: [],
      },
   ],
};

export const WORKOUT_PLANS = {
   beginner: BEGINNER_PLAN,
   intermediate: INTERMEDIATE_PLAN,
   advanced: ADVANCED_PLAN,
};

// Helper to get current workout day based on last workout
export function getCurrentWorkoutDay(
   lastWorkoutDate: Date | null,
   lastWorkoutDay: 'Push' | 'Pull' | 'Legs' | 'Rest' | null
): 'Push' | 'Pull' | 'Legs' | 'Rest' {
   if (!lastWorkoutDate || !lastWorkoutDay) {
      return 'Push'; // Start with Push day
   }

   const daysSinceLastWorkout = Math.floor(
      (Date.now() - lastWorkoutDate.getTime()) / (1000 * 60 * 60 * 24)
   );

   // If more than 7 days, restart from Push
   if (daysSinceLastWorkout > 7) {
      return 'Push';
   }

   // Follow the cycle: Push → Pull → Legs → Rest → repeat
   const cycle: Array<'Push' | 'Pull' | 'Legs' | 'Rest'> = ['Push', 'Pull', 'Legs', 'Rest'];
   const lastIndex = cycle.indexOf(lastWorkoutDay);
   const nextIndex = (lastIndex + 1) % cycle.length;

   return cycle[nextIndex];
}
