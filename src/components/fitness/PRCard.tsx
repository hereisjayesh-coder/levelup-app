import { Trophy } from 'lucide-react';
import { Timestamp } from 'firebase/firestore';

interface PRCardProps {
  exerciseName: string;
  emoji: string;
  maxReps: number;
  date: Timestamp;
  isRecent?: boolean; // PR set within last 7 days
}

export default function PRCard({ exerciseName, emoji, maxReps, date, isRecent }: PRCardProps) {
  const formatDate = (timestamp: Timestamp) => {
    return timestamp.toDate().toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <div className="card p-4 relative">
      {isRecent && (
        <div className="absolute top-2 right-2">
          <Trophy size={20} className="text-yellow" />
        </div>
      )}
      
      <div className="text-center">
        <div className="text-3xl mb-2">{emoji}</div>
        <h3 className="text-sm font-semibold text-textPrimary mb-1 line-clamp-2">
          {exerciseName}
        </h3>
        
        <div className="mt-3">
          <div className="text-3xl font-bold text-primary mb-1">{maxReps}</div>
          <p className="text-xs text-textTertiary">max reps</p>
          <p className="text-xs text-textSecondary mt-1">{formatDate(date)}</p>
        </div>
      </div>
    </div>
  );
}
