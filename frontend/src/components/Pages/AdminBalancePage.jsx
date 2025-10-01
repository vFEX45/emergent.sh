import React, { useState } from 'react';
import { PiggyBank, Plus, Minus, DollarSign, AlertTriangle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Alert, AlertDescription } from '../ui/alert';
import { useToast } from '../../hooks/use-toast';

const AdminBalancePage = ({ balance, onBalanceUpdate }) => {
  const [newBalance, setNewBalance] = useState('');
  const [adjustAmount, setAdjustAmount] = useState('');
  const { toast } = useToast();

  const handleSetBalance = () => {
    const amount = parseFloat(newBalance);
    if (isNaN(amount) || amount < 0) {
      toast({
        title: "Invalid Amount",
        description: "Please enter a valid positive number.",
        variant: "destructive",
      });
      return;
    }

    onBalanceUpdate(amount);
    setNewBalance('');
    toast({
      title: "Balance Updated",
      description: `Balance has been set to $${amount.toLocaleString()}.`,
    });
  };

  const handleAdjustBalance = (operation) => {
    const amount = parseFloat(adjustAmount);
    if (isNaN(amount) || amount <= 0) {
      toast({
        title: "Invalid Amount",
        description: "Please enter a valid positive number.",
        variant: "destructive",
      });
      return;
    }

    let newAmount;
    if (operation === 'add') {
      newAmount = balance + amount;
    } else {
      newAmount = Math.max(0, balance - amount);
    }

    onBalanceUpdate(newAmount);
    setAdjustAmount('');
    toast({
      title: "Balance Adjusted",
      description: `$${amount} ${operation === 'add' ? 'added to' : 'subtracted from'} balance.`,
    });
  };
  
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center">
          <PiggyBank className="h-5 w-5 text-white" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Admin: Edit Balance</h1>
          <p className="text-gray-600">Modify account balance for testing purposes</p>
        </div>
      </div>

      {/* Warning */}
      <Alert className="border-orange-200 bg-orange-50">
        <AlertTriangle className="h-4 w-4 text-orange-600" />
        <AlertDescription className="text-orange-800">
          <strong>Admin Feature:</strong> This is a hidden administrative feature for testing purposes. 
          Changes made here are for demonstration only.
        </AlertDescription>
      </Alert>

      {/* Current Balance */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <DollarSign className="h-5 w-5" />
            Current Balance
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-4xl font-bold text-[#0070ba] mb-2">
            {formatCurrency(balance)}
          </div>
          <p className="text-gray-600">This is the current PayPal balance</p>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Set New Balance */}
        <Card>
          <CardHeader>
            <CardTitle>Set New Balance</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="newBalance">New Balance Amount</Label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">$</span>
                <Input
                  id="newBalance"
                  type="number"
                  value={newBalance}
                  onChange={(e) => setNewBalance(e.target.value)}
                  placeholder="0.00"
                  className="pl-8"
                  step="0.01"
                  min="0"
                />
              </div>
            </div>
            <Button 
              onClick={handleSetBalance}
              className="w-full"
              disabled={!newBalance}
            >
              Set Balance
            </Button>
          </CardContent>
        </Card>

        {/* Adjust Balance */}
        <Card>
          <CardHeader>
            <CardTitle>Adjust Balance</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="adjustAmount">Adjustment Amount</Label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">$</span>
                <Input
                  id="adjustAmount"
                  type="number"
                  value={adjustAmount}
                  onChange={(e) => setAdjustAmount(e.target.value)}
                  placeholder="0.00"
                  className="pl-8"
                  step="0.01"
                  min="0"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Button 
                onClick={() => handleAdjustBalance('add')}
                disabled={!adjustAmount}
                className="bg-green-600 hover:bg-green-700"
              >
                <Plus className="h-4 w-4 mr-2" />
                Add
              </Button>
              <Button 
                onClick={() => handleAdjustBalance('subtract')}
                disabled={!adjustAmount}
                variant="destructive"
              >
                <Minus className="h-4 w-4 mr-2" />
                Subtract
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Presets */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Presets</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[100, 500, 1000, 5000].map((amount) => (
              <Button 
                key={amount}
                variant="outline"
                onClick={() => onBalanceUpdate(amount)}
              >
                ${amount.toLocaleString()}
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AdminBalancePage;