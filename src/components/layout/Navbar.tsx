import { useState, useRef, useEffect } from 'react';
import { Play, ChevronDown, LogOut } from 'lucide-react';
import { useUser } from '../../store/UserContext';
import { useProfile } from '../../hooks/useApi';
import { LogoutModal } from './LogoutModal';

export const Navbar = () => {
  const { userId, toggleUser } = useUser();
  const { data: profile, isLoading } = useProfile();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <>
      <header className="h-16 bg-white border-b border-surface-200 flex items-center justify-between px-6 sticky top-0 z-30">
        <div className="flex items-center">
          <h1 className="text-xl font-medium text-surface-900">Dashboard</h1>
        </div>

        <div className="flex items-center gap-4">
          {/* Toggle User for assignment demonstration - hidden behind a tiny button for now to keep the UI clean as per Figma */}
          <button 
            onClick={toggleUser}
            className="text-[10px] px-2 py-1 bg-surface-100 text-surface-500 rounded border border-surface-200 hover:bg-surface-200 transition-colors"
            title="Toggle Mock User Data"
          >
            Toggle {userId === 'u1' ? 'Active' : 'Empty'}
          </button>

          <button className="flex items-center gap-2 px-4 py-1.5 border border-surface-300 rounded-md text-sm font-medium hover:bg-surface-50 transition-colors">
            <Play className="w-4 h-4" />
            Watch Tutorial
          </button>

          <div className="relative" ref={dropdownRef}>
            <button 
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="flex items-center gap-2 p-1 hover:bg-surface-50 rounded-full transition-colors"
            >
              <div className="w-8 h-8 rounded-full bg-surface-200 overflow-hidden flex items-center justify-center">
                {isLoading ? (
                  <div className="w-full h-full animate-pulse bg-surface-300"></div>
                ) : (
                  <img src={`https://ui-avatars.com/api/?name=${profile?.firstName}+${profile?.lastName}&background=random`} alt="Avatar" className="w-full h-full object-cover" />
                )}
              </div>
              <ChevronDown className="w-4 h-4 text-surface-500" />
            </button>

            {isDropdownOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-white border border-surface-200 rounded-lg shadow-lg py-1 z-50">
                <button 
                  onClick={() => {
                    setIsDropdownOpen(false);
                    setIsLogoutModalOpen(true);
                  }}
                  className="w-full flex items-center gap-3 px-4 py-2 text-sm text-surface-700 hover:bg-surface-50 transition-colors text-left"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Log out</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      <LogoutModal 
        isOpen={isLogoutModalOpen} 
        onClose={() => setIsLogoutModalOpen(false)} 
        onConfirm={() => {
          setIsLogoutModalOpen(false);
          console.log('Logged out');
        }}
      />
    </>
  );
};
