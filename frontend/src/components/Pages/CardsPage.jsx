import React from 'react';
import { CreditCard, Plus, Shield, Star } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { mockCards } from '../../data/mock';

const CardsPage = () => {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Cards and Banks</h1>
        <p className="text-gray-600 mt-1">Manage your payment methods and banking information</p>
      </div>

      {/* PayPal Debit Card Offer */}
      <Card className="bg-gradient-to-r from-[#0070ba] to-[#005ea6] text-white">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xl font-bold mb-2">Get the PayPal Debit Card</h3>
              <p className="text-blue-100 mb-4">Earn 1% cash back on all purchases. No monthly fees.</p>
              <ul className="text-sm space-y-1 text-blue-100">
                <li>• 1% cash back on all purchases</li>
                <li>• No monthly or annual fees</li>
                <li>• ATM access worldwide</li>
              </ul>
            </div>
            <div className="hidden sm:block">
              <div className="w-32 h-20 bg-white/20 rounded-lg flex items-center justify-center">
                <CreditCard className="h-12 w-12 text-white" />
              </div>
            </div>
          </div>
          <Button className="bg-white text-[#0070ba] hover:bg-gray-50 font-medium mt-4">
            Apply Now
          </Button>
        </CardContent>
      </Card>

      {/* Linked Cards and Banks */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Cards */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <CreditCard className="h-5 w-5" />
              Cards
            </CardTitle>
            <Button size="sm" variant="outline">
              <Plus className="h-4 w-4 mr-2" />
              Link a Card
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mockCards.map((card) => (
                <div key={card.id} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-8 rounded flex items-center justify-center text-white text-xs font-bold ${
                      card.brand === 'Visa' ? 'bg-blue-600' : 'bg-red-600'
                    }`}>
                      {card.brand.slice(0, 4).toUpperCase()}
                    </div>
                    <div>
                      <div className="font-medium flex items-center gap-2">
                        {card.brand} •••• {card.last4}
                        {card.isDefault && (
                          <Badge variant="secondary" className="text-xs">
                            <Star className="h-3 w-3 mr-1" />
                            Preferred
                          </Badge>
                        )}
                      </div>
                      <div className="text-sm text-gray-500">
                        {card.bankName} • {card.type}
                      </div>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm">
                    Manage
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Banks */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Shield className="h-5 w-5" />
              Banks
            </CardTitle>
            <Button size="sm" variant="outline">
              <Plus className="h-4 w-4 mr-2" />
              Link a Bank
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-8 bg-green-600 rounded flex items-center justify-center text-white text-xs font-bold">
                    CHASE
                  </div>
                  <div>
                    <div className="font-medium flex items-center gap-2">
                      Chase Bank •••• 4567
                      <Badge variant="secondary" className="text-xs">
                        <Star className="h-3 w-3 mr-1" />
                        Preferred
                      </Badge>
                    </div>
                    <div className="text-sm text-gray-500">
                      Checking Account
                    </div>
                  </div>
                </div>
                <Button variant="ghost" size="sm">
                  Manage
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Security Information */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="h-5 w-5" />
            Security & Protection
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-medium mb-2">256-bit SSL Encryption</h4>
              <p className="text-sm text-gray-600">
                Your financial information is protected with bank-level security.
              </p>
            </div>
            <div>
              <h4 className="font-medium mb-2">Purchase Protection</h4>
              <p className="text-sm text-gray-600">
                Get your money back if an eligible order isn't as described or doesn't arrive.
              </p>
            </div>
            <div>
              <h4 className="font-medium mb-2">24/7 Monitoring</h4>
              <p className="text-sm text-gray-600">
                We monitor every transaction to help detect and prevent fraud.
              </p>
            </div>
            <div>
              <h4 className="font-medium mb-2">Zero Liability</h4>
              <p className="text-sm text-gray-600">
                You're protected from unauthorized transactions on your account.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default CardsPage;