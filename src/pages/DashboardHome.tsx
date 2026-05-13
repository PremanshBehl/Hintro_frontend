import { useProfile } from '../hooks/useApi';
import { StatsGrid } from '../components/dashboard/StatsGrid';
import { CallHistoryTable } from '../components/dashboard/CallHistoryTable';

export const DashboardHome = () => {
  const { data: profile } = useProfile();

  return (
    <div className="space-y-10 animate-in fade-in duration-500 max-w-5xl mx-auto px-4 py-6">
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-xl font-medium text-surface-900 flex items-center gap-2">
            Hi, {profile?.firstName || 'Name'} <span className="text-2xl">👋</span> Welcome to Hintro
          </h2>
          <p className="text-xs text-surface-500 mt-1">Ready to make your next call smarter ?</p>
        </div>
        <button className="px-4 py-2 bg-black text-white text-sm font-medium rounded-md hover:bg-surface-900 transition-colors">
          Start New Call
        </button>
      </div>
      
      <StatsGrid />
      
      <div className="w-full">
        <h3 className="text-center font-medium text-surface-900 mb-6">Recent calls</h3>
        <CallHistoryTable />
      </div>
    </div>
  );
};
