import React from 'react';
import { Wallet, CreditCard, Plus, ArrowUpDown, Eye, EyeOff } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { mockCards } from '../../data/mock';
import BalanceCard from '../Dashboard/BalanceCard';

const WalletPage = ({ balance }) => {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Wallet</h1>
        <p className="text-gray-600 mt-1">Manage your PayPal balance and payment methods</p>
      </div>

      {/* Balance Overview */}
      <BalanceCard showBalance={true} setShowBalance={() => {}} balance={balance} />

      {/* Payment Methods */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <CreditCard className="h-5 w-5" />
            Payment Methods
          </CardTitle>
          <Button size="sm">
            <Plus className="h-4 w-4 mr-2" />
            Add Payment Method
          </Button>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {mockCards.map((card) => (
              <div key={card.id} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded flex items-center justify-center text-white text-xs font-bold">
                    {card.brand.toUpperCase()}
                  </div>
                  <div>
                    <div className="font-medium">
                      {card.brand} •••• {card.last4}
                    </div>
                    <div className="text-sm text-gray-500">
                      {card.bankName} • {card.type}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {card.isDefault && (
                    <Badge variant="secondary">Default</Badge>
                  )}
                  <Button variant="ghost" size="sm">
                    Edit
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="cursor-pointer hover:shadow-md transition-shadow">
          <CardContent className="p-6 text-center">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <Plus className="h-6 w-6 text-green-600" />
            </div>
            <h3 className="font-medium mb-1">Add Money</h3>
            <p className="text-sm text-gray-500">Transfer money from your bank</p>
          </CardContent>
        </Card>

        <Card className="cursor-pointer hover:shadow-md transition-shadow">
          <CardContent className="p-6 text-center">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <ArrowUpDown className="h-6 w-6 text-blue-600" />
            </div>
            <h3 className="font-medium mb-1">Transfer</h3>
            <p className="text-sm text-gray-500">Move money to your bank</p>
          </CardContent>
        </Card>

        <Card className="cursor-pointer hover:shadow-md transition-shadow">
          <CardContent className="p-6 text-center">
            <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <CreditCard className="h-6 w-6 text-purple-600" />
            </div>
            <h3 className="font-medium mb-1">PayPal Card</h3>
            <p className="text-sm text-gray-500">Get a PayPal debit card</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default WalletPage;