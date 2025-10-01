import React, { useState, useEffect } from 'react';
import Header from './Layout/Header';
import Sidebar from './Layout/Sidebar';
import HomePage from './Pages/HomePage';
import ActivityPage from './Pages/ActivityPage';
import SendPage from './Pages/SendPage';
import WalletPage from './Pages/WalletPage';
import CardsPage from './Pages/CardsPage';
import AdminBalancePage from './Pages/AdminBalancePage';
import AdminProfilePage from './Pages/AdminProfilePage';
import SettingsPage from './Pages/SettingsPage';
import HelpPage from './Pages/HelpPage';
import { useToast } from '../hooks/use-toast';
import { Toaster } from './ui/toaster';
import { mockUser } from '../data/mock';

const PayPalApp = () => {
  const [activeTab, setActiveTab] = useState('home');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [profileTapCount, setProfileTapCount] = useState(0);
  const [isAdminUnlocked, setIsAdminUnlocked] = useState(false);
  const [userBalance, setUserBalance] = useState(mockUser.balance);
  const [userProfile, setUserProfile] = useState(mockUser);
  const { toast } = useToast();

  const handleToggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const handleCloseSidebar = () => {
    setSidebarOpen(false);
  };

  const handleUnlockAdmin = () => {
    const newCount = profileTapCount + 1;
    setProfileTapCount(newCount);
    
    if (newCount === 5) {
      setIsAdminUnlocked(true);
      toast({
        title: "🔓 Admin Features Unlocked!",
        description: "You now have access to edit balance and profile settings.",
        duration: 5000,
      });
    } else if (newCount < 5) {
      toast({
        title: `Profile tap ${newCount}/5`,
        description: `${5 - newCount} more taps to unlock admin features.`,
        duration: 2000,
      });
    }
  };

  const handleBalanceUpdate = (newBalance) => {
    setUserBalance(newBalance);
    toast({
      title: "Balance Updated",
      description: `Your balance has been updated to $${newBalance.toLocaleString()}.`,
      duration: 3000,
    });
  };

  const handleProfileUpdate = (newProfile) => {
    setUserProfile(newProfile);
    toast({
      title: "Profile Updated",
      description: "Your profile information has been successfully updated.",
      duration: 3000,
    });
  };

  const renderPage = () => {
    switch (activeTab) {
      case 'home':
        return <HomePage balance={userBalance} onBalanceUpdate={handleBalanceUpdate} />;
      case 'activity':
        return <ActivityPage />;
      case 'send':
        return <SendPage />;
      case 'wallet':
        return <WalletPage balance={userBalance} />;
      case 'cards':
        return <CardsPage />;
      case 'admin-balance':
        return (
          <AdminBalancePage 
            balance={userBalance} 
            onBalanceUpdate={handleBalanceUpdate} 
          />
        );
      case 'admin-profile':
        return (
          <AdminProfilePage 
            profile={userProfile} 
            onProfileUpdate={handleProfileUpdate} 
          />
        );
      case 'settings':
        return <SettingsPage />;
      case 'help':
        return <HelpPage />;
      default:
        return <HomePage balance={userBalance} onBalanceUpdate={handleBalanceUpdate} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header 
        onToggleSidebar={handleToggleSidebar}
        onUnlockAdmin={handleUnlockAdmin}
        profileTapCount={profileTapCount}
      />
      
      <div className="flex">
        <Sidebar
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          isOpen={sidebarOpen}
          onClose={handleCloseSidebar}
          isAdminUnlocked={isAdminUnlocked}
        />
        
        <main className="flex-1 lg:ml-0">
          <div className="p-6">
            {renderPage()}
          </div>
        </main>
      </div>
      
      <Toaster />
    </div>
  );
};

export default PayPalApp;