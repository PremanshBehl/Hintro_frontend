import { CreditCard, CheckCircle2 } from 'lucide-react';
import { Card } from '../common/Card';
import { useDashboard } from '../../hooks/useApi';
import { SkeletonLoader } from '../common/SkeletonLoader';

export const SubscriptionCard = () => {
  const { data, isLoading } = useDashboard();

  if (isLoading) {
    return (
      <Card>
        <div className="flex items-center gap-3 mb-6">
          <SkeletonLoader className="w-10 h-10 rounded-lg" />
          <div>
            <SkeletonLoader className="w-24 h-5 mb-2" />
            <SkeletonLoader className="w-16 h-4" />
          </div>
        </div>
        <SkeletonLoader className="w-full h-10 rounded-lg" />
      </Card>
    );
  }

  const subscription = data?.subscription;

  if (!subscription) {
    return (
      <Card className="bg-gradient-to-br from-surface-900 to-surface-800 text-white border-none">
        <div className="flex items-start justify-between mb-4">
          <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center">
            <CreditCard className="w-5 h-5 text-white" />
          </div>
          <span className="px-2.5 py-1 bg-white/10 rounded-full text-xs font-medium text-white/80">
            Free Plan
          </span>
        </div>
        <h3 className="text-xl font-bold mb-1">Upgrade to Pro</h3>
        <p className="text-sm text-white/70 mb-6">
          Get access to unlimited call history and AI features.
        </p>
        <button className="w-full py-2.5 bg-primary-500 hover:bg-primary-600 text-white rounded-lg font-medium transition-colors">
          View Plans
        </button>
      </Card>
    );
  }

  return (
    <Card>
      <div className="flex items-start justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary-50 rounded-lg flex items-center justify-center">
            <CreditCard className="w-5 h-5 text-primary-600" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-surface-900 capitalize">
              {subscription.plan} Plan
            </h3>
            <p className="text-sm text-surface-500 capitalize">
              {subscription.billing_cycle} Billing
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1.5 px-2.5 py-1 bg-success-50 text-success-600 rounded-full text-sm font-medium">
          <CheckCircle2 className="w-4 h-4" />
          <span className="capitalize">{subscription.status}</span>
        </div>
      </div>
      
      <button className="w-full py-2 border border-surface-200 text-surface-700 hover:bg-surface-50 rounded-lg font-medium transition-colors">
        Manage Subscription
      </button>
    </Card>
  );
};
