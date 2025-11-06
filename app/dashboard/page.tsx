import Dashboard from '@/components/Dashboard';
import Layout from '@/components/Layout';
import { mockUsers } from '@/lib/mockData';

export default function DashboardPage() {
  // For demo purposes, using the first mentor user
  const currentUser = mockUsers[0]; // John Smith (mentor)
  
  return (
    <Layout user={currentUser}>
      <div className="px-4 sm:px-6 lg:px-8">
        <Dashboard user={currentUser} />
      </div>
    </Layout>
  );
}