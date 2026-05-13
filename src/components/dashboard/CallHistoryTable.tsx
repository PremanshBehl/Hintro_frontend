import { useCallHistory } from '../../hooks/useApi';
import { SkeletonLoader } from '../common/SkeletonLoader';
import { Calendar, MoreVertical } from 'lucide-react';
import { formatTime } from '../../utils/formatters';

export const CallHistoryTable = () => {
  const { data, isLoading } = useCallHistory(5);

  if (isLoading) {
    return (
      <div className="w-full max-w-3xl mx-auto space-y-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className="flex items-center justify-between p-4 bg-white rounded-xl">
            <div className="flex items-center gap-4">
              <SkeletonLoader className="w-10 h-10 rounded-xl" />
              <div>
                <SkeletonLoader className="w-32 h-5 mb-1" />
                <SkeletonLoader className="w-16 h-4" />
              </div>
            </div>
            <SkeletonLoader className="w-16 h-4" />
          </div>
        ))}
      </div>
    );
  }

  const sessions = data?.callSessions || [];

  if (sessions.length === 0) {
    return (
      <div className="w-full max-w-3xl mx-auto border border-surface-200 rounded-xl p-12 flex flex-col items-center justify-center bg-white text-center">
        <div className="w-12 h-12 bg-primary-50 rounded-xl flex items-center justify-center mb-4">
          <Calendar className="w-6 h-6 text-primary-500" />
        </div>
        <h3 className="text-sm font-semibold text-surface-900 mb-1">No Recent Calls</h3>
        <p className="text-xs text-surface-500 max-w-sm mb-6 leading-relaxed">
          Connect your Google Calendar to see upcoming meetings, get reminders, and join calls directly from Hintro.
        </p>
        <button className="px-4 py-1.5 border border-surface-300 text-xs font-medium text-surface-700 rounded hover:bg-surface-50 transition-colors">
          Start a Call
        </button>
      </div>
    );
  }

  // Mock grouping by date based on the response format
  // For the sake of the assignment, let's group dynamically by "April 29th", "April 30th", etc. based on `started_at`
  const groupedSessions = sessions.reduce((acc, session) => {
    const date = new Date(session.started_at);
    // Simple mock formatting: 'April 29th'
    const formatter = new Intl.DateTimeFormat('en-US', { month: 'long', day: 'numeric' });
    let dateStr = formatter.format(date);
    // Add ordinal suffix for mock matching
    const day = date.getDate();
    const suffix = ["th", "st", "nd", "rd"][day % 10 > 3 ? 0 : (day % 100 - day % 10 !== 10) ? day % 10 : 0];
    dateStr = dateStr + suffix;
    
    if (!acc[dateStr]) acc[dateStr] = [];
    acc[dateStr].push(session);
    return acc;
  }, {} as Record<string, typeof sessions>);

  return (
    <div className="w-full max-w-3xl mx-auto">
      {Object.entries(groupedSessions).map(([dateLabel, calls]) => (
        <div key={dateLabel} className="mb-6">
          <h4 className="text-[11px] font-medium text-surface-400 mb-3 px-2">{dateLabel}</h4>
          <div className="space-y-1">
            {calls.map((call) => (
              <div key={call._id} className="flex items-center justify-between p-3 hover:bg-surface-50/50 rounded-xl transition-colors group">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-purple-500 text-white flex items-center justify-center font-semibold shrink-0">
                    K
                  </div>
                  <div>
                    <p className="text-sm font-medium text-surface-900 mb-0.5">Design Call</p>
                    <div className="flex items-center gap-1">
                      {/* Placeholder for the small avatar icons under the name in the image */}
                      <div className="flex -space-x-1">
                        <div className="w-4 h-4 rounded-full bg-surface-300 border border-white"></div>
                        <div className="w-4 h-4 rounded-full bg-surface-400 border border-white"></div>
                        <div className="w-4 h-4 rounded-full bg-surface-500 border border-white"></div>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  <span className="text-xs font-medium text-surface-600">
                    {formatTime(call.started_at).toLowerCase()}
                  </span>
                  <button className="p-1 text-surface-400 hover:text-surface-600 transition-colors">
                    <MoreVertical className="w-5 h-5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};
