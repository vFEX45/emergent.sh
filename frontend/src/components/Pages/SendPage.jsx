import React, { useState } from 'react';
import { Send, Users, QrCode, Phone, Mail } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { Textarea } from '../ui/textarea';
import { mockContacts } from '../../data/mock';
import { useToast } from '../../hooks/use-toast';

const SendPage = () => {
  const [recipient, setRecipient] = useState('');
  const [amount, setAmount] = useState('');
  const [note, setNote] = useState('');
  const [sendType, setSendType] = useState('email'); // email, phone, username
  const { toast } = useToast();

  const handleSendMoney = () => {
    if (!recipient || !amount) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Money Sent Successfully!",
      description: `$${amount} has been sent to ${recipient}.`,
      duration: 4000,
    });

    // Reset form
    setRecipient('');
    setAmount('');
    setNote('');
  };

  const handleRequestMoney = () => {
    if (!recipient || !amount) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Money Request Sent!",
      description: `Request for $${amount} has been sent to ${recipient}.`,
      duration: 4000,
    });

    // Reset form
    setRecipient('');
    setAmount('');
    setNote('');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Send & Request</h1>
        <p className="text-gray-600 mt-1">Send money to friends and family or request payments</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Send Money Form */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Send className="h-5 w-5" />
              Send Money
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Send Type Selection */}
            <div>
              <Label className="text-sm font-medium mb-3 block">Send to</Label>
              <div className="flex gap-2 mb-4">
                <Button
                  variant={sendType === 'email' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setSendType('email')}
                >
                  <Mail className="h-4 w-4 mr-2" />
                  Email
                </Button>
                <Button
                  variant={sendType === 'phone' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setSendType('phone')}
                >
                  <Phone className="h-4 w-4 mr-2" />
                  Phone
                </Button>
                <Button
                  variant={sendType === 'qr' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setSendType('qr')}
                >
                  <QrCode className="h-4 w-4 mr-2" />
                  QR Code
                </Button>
              </div>
            </div>

            {/* Recipient */}
            <div>
              <Label htmlFor="recipient">
                {sendType === 'email' ? 'Email address' : 
                 sendType === 'phone' ? 'Phone number' : 'Username'}
              </Label>
              <Input
                id="recipient"
                value={recipient}
                onChange={(e) => setRecipient(e.target.value)}
                placeholder={
                  sendType === 'email' ? 'Enter email address' : 
                  sendType === 'phone' ? 'Enter phone number' : 'Enter username'
                }
              />
            </div>

            {/* Amount */}
            <div>
              <Label htmlFor="amount">Amount (USD)</Label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">$</span>
                <Input
                  id="amount"
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="0.00"
                  className="pl-8"
                  step="0.01"
                  min="0"
                />
              </div>
            </div>

            {/* Note */}
            <div>
              <Label htmlFor="note">Note (optional)</Label>
              <Textarea
                id="note"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="What's this for?"
                rows={3}
              />
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3 pt-4">
              <Button 
                onClick={handleSendMoney}
                className="flex-1"
              >
                Send Money
              </Button>
              <Button 
                variant="outline" 
                onClick={handleRequestMoney}
                className="flex-1"
              >
                Request Money
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Recent Contacts */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5" />
              Recent Contacts
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {mockContacts.map((contact) => (
                <div 
                  key={contact.id} 
                  className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg transition-colors cursor-pointer"
                  onClick={() => setRecipient(contact.email)}
                >
                  <div className="flex items-center gap-3">
                    <Avatar className="h-10 w-10">
                      <AvatarImage src={contact.avatar} alt={contact.name} />
                      <AvatarFallback>{contact.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="font-medium text-gray-900">{contact.name}</div>
                      <div className="text-sm text-gray-500">{contact.email}</div>
                    </div>
                  </div>
                  <Button size="sm" variant="outline">
                    Select
                  </Button>
                </div>
              ))}
            </div>
            
            {mockContacts.length === 0 && (
              <div className="text-center py-6">
                <div className="text-gray-500">No recent contacts</div>
                <div className="text-sm text-gray-400 mt-1">
                  Your contacts will appear here after you send money
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default SendPage;