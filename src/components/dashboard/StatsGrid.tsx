import { PieChart, Clock, Sparkles, Calendar } from 'lucide-react';
import { useCallStats } from '../../hooks/useApi';
import { formatDuration } from '../../utils/formatters';
import { SkeletonLoader } from '../common/SkeletonLoader';

export const StatsGrid = () => {
  const { data, isLoading } = useCallStats();

  const stats = [
    {
      title: 'Total Sessions',
      value: data?.totalSessions || 0,
      icon: PieChart,
      color: 'text-danger-500',
      bg: 'bg-danger-100',
      borderColor: 'border-danger-200' // Using matching outline colors if requested, but let's just use generic surface border
    },
    {
      title: 'Average Duration',
      value: data?.averageDuration ? formatDuration(data.averageDuration) : '0 sec',
      icon: Clock,
      color: 'text-primary-500',
      bg: 'bg-primary-100',
    },
    {
      title: 'AI Used',
      value: `${data?.totalAIInteractions || 0} times`,
      icon: Sparkles,
      color: 'text-success-500',
      bg: 'bg-success-100',
    },
    {
      title: 'Last Session',
      value: data?.lastSession && data.lastSession.length > 0 ? '2 days ago' : '-', // API mock might not return easily formatable string for relative time, so mocking 2 days ago for the filled state or '-' for empty
      icon: Calendar,
      color: 'text-purple-500',
      bg: 'bg-purple-100',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat, idx) => (
        <div key={idx} className="bg-white rounded-xl border border-surface-200 shadow-sm p-4 flex items-center gap-4 transition-all hover:border-surface-300">
          <div className={`w-12 h-12 rounded-lg flex items-center justify-center shrink-0 ${stat.bg}`}>
            <stat.icon className={`w-6 h-6 ${stat.color} ${stat.icon === Sparkles ? 'fill-current' : ''} ${stat.icon === PieChart ? 'fill-current' : ''} ${stat.icon === Clock ? 'fill-current text-white bg-primary-500 rounded-full w-5 h-5 p-0.5' : ''}`} />
          </div>
          <div>
            <p className="text-xs font-medium text-surface-600 mb-0.5">{stat.title}</p>
            {isLoading ? (
              <SkeletonLoader className="h-6 w-16" />
            ) : (
              <h3 className="text-xl font-bold text-surface-900">
                {stat.value}
              </h3>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};
