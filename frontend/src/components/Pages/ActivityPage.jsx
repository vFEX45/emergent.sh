import React, { useState } from 'react';
import { Filter, Download, Search } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import { mockTransactions } from '../../data/mock';
import RecentActivity from '../Dashboard/RecentActivity';

const ActivityPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');

  const filteredTransactions = mockTransactions.filter(transaction => {
    const matchesSearch = 
      transaction.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (transaction.from && transaction.from.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (transaction.to && transaction.to.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesFilter = filterType === 'all' || transaction.type === filterType;
    
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Activity</h1>
          <p className="text-gray-600 mt-1">View and manage your transaction history</p>
        </div>
        
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Filter className="h-4 w-4 mr-2" />
            Filter
          </Button>
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Search and Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Search transactions..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            
            <div className="flex gap-2">
              <Button
                variant={filterType === 'all' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setFilterType('all')}
              >
                All
              </Button>
              <Button
                variant={filterType === 'received' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setFilterType('received')}
              >
                Received
              </Button>
              <Button
                variant={filterType === 'sent' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setFilterType('sent')}
              >
                Sent
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Activity List */}
      <RecentActivity />
      
      {/* Additional transactions would show here in a full implementation */}
      {filteredTransactions.length === 0 && searchTerm && (
        <Card>
          <CardContent className="p-8 text-center">
            <div className="text-gray-500 mb-2">No transactions found</div>
            <div className="text-sm text-gray-400">
              Try adjusting your search terms or filters
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default ActivityPage;