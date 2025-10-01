import React from 'react';
import { 
  Home, 
  Activity, 
  Send, 
  Wallet, 
  CreditCard, 
  Settings, 
  HelpCircle, 
  Receipt,
  PiggyBank,
  Shield,
  X
} from 'lucide-react';
import { Button } from '../ui/button';
import { cn } from '../../lib/utils';

const Sidebar = ({ activeTab, setActiveTab, isOpen, onClose, isAdminUnlocked }) => {
  const mainNavItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'activity', label: 'Activity', icon: Activity },
    { id: 'send', label: 'Send & Request', icon: Send },
    { id: 'wallet', label: 'Wallet', icon: Wallet },
    { id: 'cards', label: 'Cards and Banks', icon: CreditCard },
  ];

  const adminNavItems = [
    { id: 'admin-balance', label: '🔧 Edit Balance', icon: PiggyBank },
    { id: 'admin-profile', label: '🔧 Edit Profile', icon: Settings },
  ];

  const bottomNavItems = [
    { id: 'settings', label: 'Settings', icon: Settings },
    { id: 'help', label: 'Help & Contact', icon: HelpCircle },
  ];

  const handleItemClick = (itemId) => {
    setActiveTab(itemId);
    if (onClose) onClose();
  };

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden" 
          onClick={onClose}
        />
      )}
      
      {/* Sidebar */}
      <aside className={cn(
        "fixed lg:static inset-y-0 left-0 z-50 w-64 bg-white border-r border-gray-200 transform transition-transform duration-200 ease-in-out flex flex-col",
        isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
      )}>
        {/* Mobile close button */}
        <div className="flex items-center justify-between p-4 lg:hidden">
          <div className="text-[#0070ba] font-bold text-xl">PayPal</div>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X className="h-5 w-5" />
          </Button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 py-2">
          {/* Main Navigation */}
          <div className="space-y-1">
            {mainNavItems.map((item) => {
              const Icon = item.icon;
              return (
                <Button
                  key={item.id}
                  variant={activeTab === item.id ? "secondary" : "ghost"}
                  className={cn(
                    "w-full justify-start gap-3 h-12 text-left font-normal",
                    activeTab === item.id 
                      ? "bg-blue-50 text-[#0070ba] hover:bg-blue-50" 
                      : "text-gray-700 hover:bg-gray-50"
                  )}
                  onClick={() => handleItemClick(item.id)}
                >
                  <Icon className="h-5 w-5" />
                  {item.label}
                </Button>
              );
            })}
          </div>

          {/* Admin Section - Only show if unlocked */}
          {isAdminUnlocked && (
            <>
              <div className="my-6 border-t border-gray-200" />
              <div className="mb-3">
                <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider px-3">
                  🔓 Admin Features
                </div>
              </div>
              <div className="space-y-1">
                {adminNavItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <Button
                      key={item.id}
                      variant={activeTab === item.id ? "secondary" : "ghost"}
                      className={cn(
                        "w-full justify-start gap-3 h-12 text-left font-normal",
                        activeTab === item.id 
                          ? "bg-orange-50 text-orange-600 hover:bg-orange-50" 
                          : "text-orange-600 hover:bg-orange-50"
                      )}
                      onClick={() => handleItemClick(item.id)}
                    >
                      <Icon className="h-5 w-5" />
                      {item.label}
                    </Button>
                  );
                })}
              </div>
            </>
          )}
        </nav>

        {/* Bottom Navigation */}
        <div className="border-t border-gray-200 p-4">
          <div className="space-y-1">
            {bottomNavItems.map((item) => {
              const Icon = item.icon;
              return (
                <Button
                  key={item.id}
                  variant={activeTab === item.id ? "secondary" : "ghost"}
                  className={cn(
                    "w-full justify-start gap-3 h-10 text-left font-normal",
                    activeTab === item.id 
                      ? "bg-blue-50 text-[#0070ba] hover:bg-blue-50" 
                      : "text-gray-700 hover:bg-gray-50"
                  )}
                  onClick={() => handleItemClick(item.id)}
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </Button>
              );
            })}
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;