import React from 'react';
import { HelpCircle, MessageCircle, Phone, Mail, Search, FileText } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';

const HelpPage = () => {
  const faqItems = [
    {
      question: "How do I send money to someone?",
      answer: "You can send money by clicking 'Send & Request' in the navigation, entering the recipient's email or phone number, and specifying the amount."
    },
    {
      question: "What are PayPal's fees?",
      answer: "Sending money to friends and family in the US is free when funded by your bank account or PayPal balance. There's a small fee for credit card funding."
    },
    {
      question: "How do I add money to my PayPal balance?",
      answer: "Go to your Wallet, click 'Add Money', and transfer funds from your linked bank account. It usually takes 1-3 business days."
    },
    {
      question: "Is PayPal secure?",
      answer: "Yes, PayPal uses industry-leading security measures including 256-bit SSL encryption, fraud monitoring, and purchase protection."
    },
    {
      question: "How do I dispute a transaction?",
      answer: "Go to your Activity, find the transaction, and click 'Report a Problem'. You can open a dispute within 180 days of the payment."
    }
  ];

  const contactOptions = [
    {
      icon: MessageCircle,
      title: "Live Chat",
      description: "Chat with our support team",
      action: "Start Chat",
      available: "24/7"
    },
    {
      icon: Phone,
      title: "Call Us",
      description: "Speak with a representative",
      action: "1-888-221-1161",
      available: "Mon-Sun 6AM-12AM EST"
    },
    {
      icon: Mail,
      title: "Email Support",
      description: "Send us a detailed message",
      action: "Send Email",
      available: "Response within 24 hours"
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Help & Contact</h1>
        <p className="text-gray-600">Find answers to your questions or get in touch with our support team</p>
      </div>

      {/* Search */}
      <Card>
        <CardContent className="p-6">
          <div className="relative max-w-md mx-auto">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
            <Input
              placeholder="Search for help..."
              className="pl-10 text-center"
            />
          </div>
        </CardContent>
      </Card>

      {/* Contact Options */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {contactOptions.map((option, index) => {
          const Icon = option.icon;
          return (
            <Card key={index} className="text-center hover:shadow-md transition-shadow cursor-pointer">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-[#0070ba] rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="font-semibold mb-2">{option.title}</h3>
                <p className="text-sm text-gray-600 mb-3">{option.description}</p>
                <Button className="mb-2">{option.action}</Button>
                <div className="text-xs text-gray-500">{option.available}</div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* FAQ Section */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5" />
            Frequently Asked Questions
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {faqItems.map((item, index) => (
              <div key={index} className="border-b border-gray-200 last:border-b-0 pb-4 last:pb-0">
                <h3 className="font-medium text-gray-900 mb-2">{item.question}</h3>
                <p className="text-sm text-gray-600">{item.answer}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Quick Links */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Links</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <Button variant="outline" className="h-auto p-4 flex-col gap-2">
              <div className="text-sm font-medium">User Agreement</div>
            </Button>
            <Button variant="outline" className="h-auto p-4 flex-col gap-2">
              <div className="text-sm font-medium">Privacy Policy</div>
            </Button>
            <Button variant="outline" className="h-auto p-4 flex-col gap-2">
              <div className="text-sm font-medium">Fee Information</div>
            </Button>
            <Button variant="outline" className="h-auto p-4 flex-col gap-2">
              <div className="text-sm font-medium">Security Center</div>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default HelpPage;