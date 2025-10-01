import React from 'react';
import { MoreHorizontal, ArrowUpRight, ArrowDownLeft } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { Badge } from '../ui/badge';
import { mockTransactions } from '../../data/mock';

const RecentActivity = ({ onViewAll }) => {
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric'
    });
  };

  const getTransactionIcon = (type) => {
    return type === 'received' ? (
      <div className="bg-green-100 p-2 rounded-full">
        <ArrowDownLeft className="h-4 w-4 text-green-600" />
      </div>
    ) : (
      <div className="bg-blue-100 p-2 rounded-full">
        <ArrowUpRight className="h-4 w-4 text-blue-600" />
      </div>
    );
  };

  const recentTransactions = mockTransactions.slice(0, 5);

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-lg font-semibold">Recent activity</CardTitle>
        <Button 
          variant="ghost" 
          size="sm" 
          onClick={onViewAll}
          className="text-[#0070ba] hover:text-[#005ea6]"
        >
          View all
        </Button>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {recentTransactions.map((transaction) => (
            <div key={transaction.id} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg transition-colors cursor-pointer">
              <div className="flex items-center gap-3">
                {getTransactionIcon(transaction.type)}
                <div>
                  <div className="font-medium text-gray-900">
                    {transaction.type === 'received' ? transaction.from : transaction.to}
                  </div>
                  <div className="text-sm text-gray-500">
                    {transaction.description}
                  </div>
                  <div className="text-xs text-gray-400 mt-1">
                    {formatDate(transaction.date)}
                  </div>
                </div>
              </div>
              
              <div className="text-right">
                <div className={`font-semibold ${
                  transaction.type === 'received' ? 'text-green-600' : 'text-gray-900'
                }`}>
                  {transaction.type === 'received' ? '+' : '-'}{formatCurrency(transaction.amount)}
                </div>
                <Badge 
                  variant="secondary" 
                  className={`text-xs mt-1 ${
                    transaction.status === 'completed' 
                      ? 'bg-green-100 text-green-700' 
                      : 'bg-yellow-100 text-yellow-700'
                  }`}
                >
                  {transaction.status}
                </Badge>
              </div>
            </div>
          ))}
        </div>
        
        {recentTransactions.length === 0 && (
          <div className="text-center py-8">
            <div className="text-gray-500">No recent activity</div>
            <div className="text-sm text-gray-400 mt-1">
              Your transactions will appear here
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default RecentActivity;