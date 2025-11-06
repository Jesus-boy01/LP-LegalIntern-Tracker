'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/UI/Card';
import { Button } from '@/components/UI/Button';
import { Badge } from '@/components/UI/Badge';
import { mockUsers, getMentorInterns } from '@/lib/mockData';
import { getInitials } from '@/lib/utils';
import { Plus, Mail, Briefcase, Search, X } from 'lucide-react';

interface InternManagerProps {
  user: typeof mockUsers[0];
}

interface NewInternData {
  firstName: string;
  lastName: string;
  email: string;
}

export default function InternManager({ user }: InternManagerProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newIntern, setNewIntern] = useState<NewInternData>({
    firstName: '',
    lastName: '',
    email: ''
  });
  
  // Start with mock data and add to it locally
  const [interns, setInterns] = useState(() => getMentorInterns(user.id));

  const filteredInterns = interns.filter(intern => {
    const matchesSearch = intern.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         intern.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         intern.email.toLowerCase().includes(searchTerm.toLowerCase());
    
    return matchesSearch;
  });

  const handleCreateIntern = () => {
    if (!newIntern.firstName || !newIntern.lastName || !newIntern.email) {
      alert('Please fill in all required fields');
      return;
    }

    // Create simple intern object
    const newInternObject = {
      id: `intern-${Date.now()}`, // Simple unique ID
      email: newIntern.email,
      firstName: newIntern.firstName,
      lastName: newIntern.lastName,
      role: 'intern' as const,
      createdAt: new Date(),
    };

    // Add to local state - will persist while on this page
    setInterns(prev => [...prev, newInternObject]);

    // Show success message
    alert(`Intern "${newIntern.firstName} ${newIntern.lastName}" added successfully!`);

    // Reset form and close modal
    setNewIntern({
      firstName: '',
      lastName: '',
      email: ''
    });
    setIsModalOpen(false);
  };

  const handleInputChange = (field: keyof NewInternData, value: string) => {
    setNewIntern(prev => ({
      ...prev,
      [field]: value
    }));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Intern Management</h1>
          <p className="text-gray-600">View and manage your interns</p>
        </div>
        <Button 
          className="flex items-center gap-2"
          onClick={() => setIsModalOpen(true)}
        >
          <Plus className="w-4 h-4" />
          Add New Intern
        </Button>
      </div>

      {/* Search */}
      <Card>
        <CardContent className="p-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Search interns by name or email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
        </CardContent>
      </Card>

      {/* Interns Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredInterns.map((intern) => (
          <Card key={intern.id} className="hover:shadow-lg transition-shadow">
            <CardHeader className="pb-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="h-12 w-12 bg-linear-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold text-lg">
                    {getInitials(intern.firstName, intern.lastName)}
                  </div>
                  <div>
                    <CardTitle className="text-lg">
                      {intern.firstName} {intern.lastName}
                    </CardTitle>
                    <p className="text-sm text-gray-500">{intern.email}</p>
                  </div>
                </div>
                <Badge variant="success">
                  Active
                </Badge>
              </div>
            </CardHeader>

            <CardContent className="space-y-4">
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-600">
                  {intern.firstName} is currently working on assigned projects.
                </p>
              </div>

              <div className="flex gap-2 pt-2">
                <Button variant="outline" size="sm" className="flex-1 flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  Email
                </Button>
                <Button variant="outline" size="sm" className="flex-1">
                  View Profile
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Empty State */}
      {filteredInterns.length === 0 && (
        <Card>
          <CardContent className="p-12 text-center">
            <div className="text-gray-400 mb-4">
              <Briefcase className="w-12 h-12 mx-auto" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No interns found</h3>
            <p className="text-gray-500 mb-4">
              {searchTerm 
                ? 'Try adjusting your search criteria'
                : 'Get started by adding your first intern'
              }
            </p>
            <Button onClick={() => setIsModalOpen(true)}>
              <Plus className="w-4 h-4 mr-2" />
              Add New Intern
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Add Intern Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <h2 className="text-xl font-semibold text-gray-900">Add New Intern</h2>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    First Name *
                  </label>
                  <input
                    type="text"
                    value={newIntern.firstName}
                    onChange={(e) => handleInputChange('firstName', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="First name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Last Name *
                  </label>
                  <input
                    type="text"
                    value={newIntern.lastName}
                    onChange={(e) => handleInputChange('lastName', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Last name"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email Address *
                </label>
                <input
                  type="email"
                  value={newIntern.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="intern@company.com"
                />
              </div>
            </div>

            <div className="flex gap-3 p-6 border-t border-gray-200">
              <Button
                variant="outline"
                onClick={() => setIsModalOpen(false)}
                className="flex-1"
              >
                Cancel
              </Button>
              <Button
                onClick={handleCreateIntern}
                className="flex-1"
              >
                Add Intern
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}