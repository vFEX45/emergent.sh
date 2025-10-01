import React, { useState } from 'react';
import BalanceCard from '../Dashboard/BalanceCard';
import QuickActions from '../Dashboard/QuickActions';
import RecentActivity from '../Dashboard/RecentActivity';
import { useToast } from '../../hooks/use-toast';

const HomePage = ({ balance, onBalanceUpdate }) => {
  const [showBalance, setShowBalance] = useState(true);
  const { toast } = useToast();

  const handleActionClick = (actionId) => {
    toast({
      title: "Feature Available",
      description: `${actionId.charAt(0).toUpperCase() + actionId.slice(1)} feature would be available in the full version.`,
      duration: 3000,
    });
  };

  const handleViewAllActivity = () => {
    toast({
      title: "Activity Page",
      description: "This would navigate to the full activity page.",
      duration: 3000,
    });
  };

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Good morning, John</h1>
        <p className="text-gray-600">Here's what's happening with your account today.</p>
      </div>

      {/* Balance Card */}
      <BalanceCard 
        showBalance={showBalance}
        setShowBalance={setShowBalance}
        balance={balance}
        onBalanceUpdate={onBalanceUpdate}
      />

      {/* Quick Actions */}
      <QuickActions onActionClick={handleActionClick} />

      {/* Recent Activity */}
      <RecentActivity onViewAll={handleViewAllActivity} />
    </div>
  );
};

export default HomePage;