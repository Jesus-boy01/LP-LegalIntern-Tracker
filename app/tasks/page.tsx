import TaskManager from '@/components/TaskManager';
import Layout from '@/components/Layout';
import { mockUsers } from '@/lib/mockData';

export default function TasksPage() {
  // For demo purposes, using the first mentor user
  const currentUser = mockUsers[0]; // John Smith (mentor)
  
  return (
    <Layout user={currentUser}>
      <div className="px-4 sm:px-6 lg:px-8">
        <TaskManager user={currentUser} />
      </div>
    </Layout>
  );
}