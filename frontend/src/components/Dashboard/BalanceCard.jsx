import React from 'react';
import { Eye, EyeOff, Plus, Minus } from 'lucide-react';
import { Card, CardContent } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { mockUser } from '../../data/mock';

const BalanceCard = ({ showBalance, setShowBalance, balance, onBalanceUpdate }) => {
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  return (
    <Card className="bg-gradient-to-r from-[#0070ba] to-[#005ea6] text-white">
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-sm font-medium opacity-90">PayPal balance</h3>
            <div className="flex items-center gap-3 mt-2">
              {showBalance ? (
                <span className="text-3xl font-bold">
                  {formatCurrency(balance)}
                </span>
              ) : (
                <span className="text-3xl font-bold">••••••</span>
              )}
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowBalance(!showBalance)}
                className="text-white hover:bg-white/10 p-1"
              >
                {showBalance ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </Button>
            </div>
          </div>
          
          {mockUser.verified && (
            <Badge className="bg-white/20 text-white hover:bg-white/20">
              ✓ Verified
            </Badge>
          )}
        </div>

        <div className="grid grid-cols-2 gap-3 mt-6">
          <Button 
            className="bg-white text-[#0070ba] hover:bg-gray-50 font-medium"
            onClick={() => onBalanceUpdate && onBalanceUpdate('add')}
          >
            <Plus className="h-4 w-4 mr-2" />
            Add money
          </Button>
          <Button 
            variant="outline" 
            className="border-white text-white hover:bg-white/10 hover:text-white"
            onClick={() => onBalanceUpdate && onBalanceUpdate('transfer')}
          >
            Transfer
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default BalanceCard;