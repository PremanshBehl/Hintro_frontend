import { Database, FileText, BookOpen } from 'lucide-react';
import { Card } from '../common/Card';
import { useDashboard } from '../../hooks/useApi';
import { SkeletonLoader } from '../common/SkeletonLoader';

export const UsageCard = () => {
  const { data, isLoading } = useDashboard();

  if (isLoading) {
    return (
      <Card>
        <div className="mb-4">
          <SkeletonLoader className="w-32 h-6" />
        </div>
        <div className="space-y-6">
          {[1, 2, 3].map((i) => (
            <div key={i} className="space-y-2">
              <div className="flex justify-between">
                <SkeletonLoader className="w-24 h-4" />
                <SkeletonLoader className="w-12 h-4" />
              </div>
              <SkeletonLoader className="w-full h-2 rounded-full" />
            </div>
          ))}
        </div>
      </Card>
    );
  }

  const usage = data?.usage;

  if (!usage) {
    return (
      <Card>
        <h3 className="text-lg font-bold text-surface-900 mb-6">Usage Analytics</h3>
        <div className="text-center py-6 text-surface-500">
          <Database className="w-8 h-8 mx-auto mb-3 text-surface-300" />
          <p className="text-sm">No usage data available for this billing cycle.</p>
        </div>
      </Card>
    );
  }

  const metrics = [
    {
      label: 'Storage (KB)',
      icon: Database,
      used: usage.kb_files.used,
      limit: usage.kb_files.limit,
      percentage: usage.kb_files.percentage,
      color: 'bg-primary-500',
    },
    {
      label: 'Vocab Terms',
      icon: BookOpen,
      used: usage.vocab_terms,
      limit: 500, // Mock limit
      percentage: Math.min((usage.vocab_terms / 500) * 100, 100),
      color: 'bg-success-500',
    },
    {
      label: 'Notes',
      icon: FileText,
      used: usage.notes,
      limit: 100, // Mock limit
      percentage: Math.min((usage.notes / 100) * 100, 100),
      color: 'bg-warning-500',
    },
  ];

  return (
    <Card>
      <h3 className="text-lg font-bold text-surface-900 mb-6">Usage Analytics</h3>
      
      <div className="space-y-6">
        {metrics.map((metric, idx) => (
          <div key={idx} className="space-y-2">
            <div className="flex justify-between items-center text-sm">
              <div className="flex items-center gap-2 font-medium text-surface-700">
                <metric.icon className="w-4 h-4 text-surface-400" />
                {metric.label}
              </div>
              <span className="text-surface-500">
                <span className="text-surface-900 font-medium">{metric.used}</span> / {metric.limit}
              </span>
            </div>
            <div className="w-full bg-surface-100 rounded-full h-2 overflow-hidden">
              <div
                className={`h-full rounded-full ${metric.color} transition-all duration-1000 ease-out`}
                style={{ width: `${metric.percentage}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
};
