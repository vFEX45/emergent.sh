import React from 'react';
import { Send, QrCode, Receipt, CreditCard } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';

const QuickActions = ({ onActionClick }) => {
  const actions = [
    {
      id: 'send',
      title: 'Send',
      description: 'Send money to friends and family',
      icon: Send,
      color: 'bg-blue-50 text-blue-600',
      hoverColor: 'hover:bg-blue-100'
    },
    {
      id: 'request',
      title: 'Request',
      description: 'Request money from others',
      icon: QrCode,
      color: 'bg-green-50 text-green-600',
      hoverColor: 'hover:bg-green-100'
    },
    {
      id: 'invoicing',
      title: 'Invoicing',
      description: 'Create and send invoices',
      icon: Receipt,
      color: 'bg-purple-50 text-purple-600',
      hoverColor: 'hover:bg-purple-100'
    },
    {
      id: 'card',
      title: 'Get PayPal Card',
      description: 'Apply for a PayPal debit card',
      icon: CreditCard,
      color: 'bg-orange-50 text-orange-600',
      hoverColor: 'hover:bg-orange-100'
    }
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg font-semibold">Quick actions</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {actions.map((action) => {
            const Icon = action.icon;
            return (
              <Button
                key={action.id}
                variant="ghost"
                className={`h-auto p-4 flex-col gap-3 ${action.hoverColor} transition-colors`}
                onClick={() => onActionClick && onActionClick(action.id)}
              >
                <div className={`p-3 rounded-full ${action.color}`}>
                  <Icon className="h-6 w-6" />
                </div>
                <div className="text-center">
                  <div className="font-medium text-gray-900">{action.title}</div>
                  <div className="text-xs text-gray-500 mt-1">{action.description}</div>
                </div>
              </Button>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
};

export default QuickActions;