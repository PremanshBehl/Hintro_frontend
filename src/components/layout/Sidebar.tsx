import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, PhoneCall, BookOpen, MessageSquare, Box, Download, Gift, Info } from 'lucide-react';
import { FeedbackModal } from '../feedback/FeedbackModal';
import { useDashboard } from '../../hooks/useApi';
import { SkeletonLoader } from '../common/SkeletonLoader';

export const Sidebar = () => {
  const [isFeedbackOpen, setIsFeedbackOpen] = useState(false);
  const { data, isLoading } = useDashboard();
  const usage = data?.usage;

  const navItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/', isInfo: false },
    { icon: PhoneCall, label: 'Call Insights', path: '/insights', isInfo: false },
    { icon: BookOpen, label: 'Knowledge Base', path: '/knowledge', isInfo: true },
    { icon: MessageSquare, label: 'Prompts', path: '/prompts', isInfo: true },
    { icon: Box, label: 'Boxy Controls', path: '/boxy', isInfo: true },
  ];

  return (
    <>
      <aside className="w-64 bg-surface-50 text-surface-900 h-screen flex flex-col fixed left-0 top-0 border-r border-surface-200 z-40">
        {/* Logo */}
        <div className="h-16 flex items-center px-6 border-b border-surface-200">
          <span className="font-bold text-xl tracking-tight">Hintro</span>
        </div>

        {/* Navigation */}
        <nav className="flex-1 py-6 px-3 space-y-1">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center justify-between px-3 py-2.5 rounded-lg transition-colors group ${
                  isActive
                    ? 'bg-primary-50 text-primary-600 font-medium'
                    : 'text-surface-700 hover:bg-surface-100'
                }`
              }
            >
              <div className="flex items-center gap-3">
                <item.icon className="w-5 h-5" />
                <span>{item.label}</span>
              </div>
              {item.isInfo && (
                <Info className="w-4 h-4 text-surface-400 group-hover:text-surface-600 transition-colors" />
              )}
            </NavLink>
          ))}
        </nav>

        {/* Bottom Actions */}
        <div className="p-4 space-y-2 border-t border-surface-200">
          <button className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-surface-700 hover:bg-surface-100 transition-colors text-left text-sm font-medium">
            <Download className="w-5 h-5" />
            <span>Download Desktop App</span>
          </button>
          <button
            onClick={() => setIsFeedbackOpen(true)}
            className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-surface-700 hover:bg-surface-100 transition-colors text-left text-sm font-medium"
          >
            <Gift className="w-5 h-5" />
            <span>Feedback</span>
          </button>
          
          <div className="px-3 pt-4 pb-2">
            <div className="bg-surface-200/50 rounded-lg p-3">
              {isLoading ? (
                <SkeletonLoader className="h-4 w-full mb-2" />
              ) : (
                <p className="text-xs font-semibold text-surface-900 mb-2">
                  {usage?.kb_files.used || 0} of {usage?.kb_files.limit || 1000} hours used
                </p>
              )}
              {isLoading ? (
                <SkeletonLoader className="h-2 w-full rounded-full" />
              ) : (
                <div className="w-full bg-surface-200 rounded-full h-1.5 overflow-hidden">
                  <div
                    className="h-full bg-surface-400 rounded-full transition-all"
                    style={{ width: `${usage?.kb_files.percentage || 0}%` }}
                  />
                </div>
              )}
            </div>
          </div>
          
          <div className="px-3 pb-2">
            <button className="w-full py-2 bg-surface-500 hover:bg-surface-600 text-white rounded-lg text-sm font-medium transition-colors">
              Upgrade
            </button>
          </div>
          
          <div className="px-3 pb-2">
            <p className="text-[10px] text-surface-500 font-medium">
              © 2025 Hintro. Made in India 🇮🇳
            </p>
          </div>
        </div>
      </aside>

      <FeedbackModal isOpen={isFeedbackOpen} onClose={() => setIsFeedbackOpen(false)} />
    </>
  );
};
