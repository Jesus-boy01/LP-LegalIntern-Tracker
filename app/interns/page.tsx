import InternManager from '@/components/InternManager';
import Layout from '@/components/Layout';
import { mockUsers } from '@/lib/mockData';

export default function InternsPage() {
  // For demo purposes, using the first mentor user
  const currentUser = mockUsers[0]; // John Smith (mentor)
  
  return (
    <Layout user={currentUser}>
      <div className="px-4 sm:px-6 lg:px-8">
        <InternManager user={currentUser} />
      </div>
    </Layout>
  );
}