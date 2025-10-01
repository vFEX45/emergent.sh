// Mock data for PayPal clone

export const mockUser = {
  id: '1',
  name: 'John Doe',
  email: 'john.doe@email.com',
  phone: '+1 (555) 123-4567',
  avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
  balance: 2847.63,
  accountType: 'Personal',
  verified: true,
  memberSince: '2019'
};

export const mockTransactions = [
  {
    id: 'txn_001',
    type: 'received',
    amount: 150.00,
    currency: 'USD',
    from: 'Sarah Johnson',
    email: 'sarah.j@email.com',
    description: 'Payment for freelance work',
    date: '2025-01-15T14:30:00Z',
    status: 'completed',
    fee: 0.00
  },
  {
    id: 'txn_002',
    type: 'sent',
    amount: 75.50,
    currency: 'USD',
    to: 'Mike Chen',
    email: 'mike.chen@email.com',
    description: 'Dinner split',
    date: '2025-01-14T19:15:00Z',
    status: 'completed',
    fee: 2.50
  },
  {
    id: 'txn_003',
    type: 'received',
    amount: 300.00,
    currency: 'USD',
    from: 'Emma Wilson',
    email: 'emma.w@email.com',
    description: 'Rent payment',
    date: '2025-01-13T10:00:00Z',
    status: 'completed',
    fee: 0.00
  },
  {
    id: 'txn_004',
    type: 'sent',
    amount: 45.99,
    currency: 'USD',
    to: 'Amazon',
    email: 'orders@amazon.com',
    description: 'Online purchase',
    date: '2025-01-12T16:45:00Z',
    status: 'completed',
    fee: 1.50
  },
  {
    id: 'txn_005',
    type: 'received',
    amount: 200.00,
    currency: 'USD',
    from: 'David Smith',
    email: 'david.smith@email.com',
    description: 'Consulting services',
    date: '2025-01-11T09:30:00Z',
    status: 'completed',
    fee: 0.00
  }
];

export const mockCards = [
  {
    id: 'card_001',
    type: 'debit',
    last4: '4567',
    brand: 'Visa',
    bankName: 'Chase Bank',
    isDefault: true
  },
  {
    id: 'card_002',
    type: 'credit',
    last4: '8901',
    brand: 'Mastercard',
    bankName: 'Bank of America',
    isDefault: false
  }
];

export const mockContacts = [
  {
    id: 'contact_001',
    name: 'Sarah Johnson',
    email: 'sarah.j@email.com',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b5e7049b?w=100&h=100&fit=crop&crop=face',
    lastSent: '2025-01-15'
  },
  {
    id: 'contact_002',
    name: 'Mike Chen',
    email: 'mike.chen@email.com',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
    lastSent: '2025-01-14'
  },
  {
    id: 'contact_003',
    name: 'Emma Wilson',
    email: 'emma.w@email.com',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
    lastSent: '2025-01-10'
  }
];

export const mockNotifications = [
  {
    id: 'notif_001',
    type: 'payment_received',
    title: 'Payment received',
    message: 'You received $150.00 from Sarah Johnson',
    date: '2025-01-15T14:30:00Z',
    read: false
  },
  {
    id: 'notif_002',
    type: 'payment_sent',
    title: 'Payment sent',
    message: 'You sent $75.50 to Mike Chen',
    date: '2025-01-14T19:15:00Z',
    read: true
  }
];