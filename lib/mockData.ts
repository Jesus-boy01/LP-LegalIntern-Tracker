import { User, MentorInternRelationship, Task, TaskUpdate, Feedback } from '@/types';

// Re-export types from the types file
export type { 
  User, 
  Task, 
  TaskUpdate, 
  Feedback, 
  MentorInternRelationship,
  UserRole,
  TaskStatus, 
  TaskPriority, 
  UpdateType, 
  FeedbackStatus 
} from '@/types';

// Mock Users
export const mockUsers: User[] = [
  {
    id: '1',
    email: 'john.mentor@lawtech.com',
    firstName: 'John',
    lastName: 'Smith',
    role: 'mentor',
    avatarUrl: '/avatars/mentor1.jpg',
    createdAt: new Date('2024-01-15'),
  },
  {
    id: '2',
    email: 'sarah.mentor@lawtech.com',
    firstName: 'Sarah',
    lastName: 'Johnson',
    role: 'mentor',
    avatarUrl: '/avatars/mentor2.jpg',
    createdAt: new Date('2024-01-15'),
  },
  {
    id: '3',
    email: 'mike.intern@lawtech.com',
    firstName: 'Mike',
    lastName: 'Chen',
    role: 'intern',
    avatarUrl: '/avatars/intern1.jpg',
    createdAt: new Date('2024-06-01'),
  },
  {
    id: '4',
    email: 'emma.intern@lawtech.com',
    firstName: 'Emma',
    lastName: 'Davis',
    role: 'intern',
    avatarUrl: '/avatars/intern2.jpg',
    createdAt: new Date('2024-06-01'),
  },
  {
    id: '5',
    email: 'alex.intern@lawtech.com',
    firstName: 'Alex',
    lastName: 'Brown',
    role: 'intern',
    createdAt: new Date('2024-06-01'),
  },
];

// Mock Relationships
export const mockRelationships: MentorInternRelationship[] = [
  { id: '1', mentorId: '1', internId: '3', createdAt: new Date('2024-06-01') },
  { id: '2', mentorId: '1', internId: '4', createdAt: new Date('2024-06-01') },
  { id: '3', mentorId: '2', internId: '5', createdAt: new Date('2024-06-01') },
];

// Mock Tasks
export const mockTasks: Task[] = [
  {
    id: '1',
    title: 'Case Research: Intellectual Property Law',
    description: 'Research recent IP law cases and prepare a summary report of key findings and implications for our clients.',
    mentorId: '1',
    internId: '3',
    status: 'in_progress',
    priority: 'high',
    deadline: new Date('2024-02-20'),
    createdAt: new Date('2024-02-10'),
    updatedAt: new Date('2024-02-15'),
    assignedAt: new Date('2024-02-10'),
  },
  {
    id: '2',
    title: 'Document Review: Contract Agreements',
    description: 'Review and annotate client contract agreements for potential legal issues.',
    mentorId: '1',
    internId: '4',
    status: 'completed',
    priority: 'medium',
    deadline: new Date('2024-02-18'),
    createdAt: new Date('2024-02-08'),
    updatedAt: new Date('2024-02-16'),
    assignedAt: new Date('2024-02-08'),
  },
  {
    id: '3',
    title: 'Client Meeting Preparation',
    description: 'Prepare briefing documents for upcoming client meeting regarding merger proceedings.',
    mentorId: '2',
    internId: '5',
    status: 'pending',
    priority: 'high',
    deadline: new Date('2024-02-25'),
    createdAt: new Date('2024-02-12'),
    updatedAt: new Date('2024-02-12'),
    assignedAt: new Date('2024-02-12'),
  },
  {
    id: '4',
    title: 'Legal Database Migration Testing',
    description: 'Test the new legal document database migration and report any issues found.',
    mentorId: '1',
    internId: '3',
    status: 'blocked',
    priority: 'low',
    deadline: new Date('2024-03-01'),
    createdAt: new Date('2024-02-14'),
    updatedAt: new Date('2024-02-17'),
    assignedAt: new Date('2024-02-14'),
  },
];

// Mock Task Updates
export const mockTaskUpdates: TaskUpdate[] = [
  {
    id: '1',
    taskId: '1',
    updateType: 'progress_update',
    content: 'Completed initial research phase. Found 15 relevant cases from the past year. Currently analyzing patterns and preparing summary.',
    createdById: '3',
    createdAt: new Date('2024-02-15'),
    readStatus: true,
  },
  {
    id: '2',
    taskId: '1',
    updateType: 'submission',
    content: 'Submitted draft report for review. Please find the attached document with detailed case analysis.',
    attachmentUrl: '/documents/ip-research-draft.pdf',
    createdById: '3',
    createdAt: new Date('2024-02-16'),
    readStatus: false,
  },
  {
    id: '3',
    taskId: '2',
    updateType: 'submission',
    content: 'Completed contract review. Flagged 3 agreements that need legal team attention.',
    createdById: '4',
    createdAt: new Date('2024-02-16'),
    readStatus: true,
  },
];

// Mock Feedback
export const mockFeedback: Feedback[] = [
  {
    id: '1',
    taskId: '2',
    taskUpdateId: '3',
    content: 'Excellent work on the contract review! Your attention to detail on the liability clauses was particularly impressive. The client appreciated your thorough analysis.',
    rating: 5,
    givenById: '1',
    createdAt: new Date('2024-02-16'),
    status: 'approved',
  },
];

// Helper functions to get related data
export const getMentorInterns = (mentorId: string) => {
  const relationships = mockRelationships.filter(rel => rel.mentorId === mentorId);
  return relationships.map(rel => mockUsers.find(user => user.id === rel.internId)!);
};

export const getInternMentor = (internId: string) => {
  const relationship = mockRelationships.find(rel => rel.internId === internId);
  return relationship ? mockUsers.find(user => user.id === relationship.mentorId) : null;
};

export const getTasksByMentor = (mentorId: string) => {
  return mockTasks.filter(task => task.mentorId === mentorId);
};

export const getTasksByIntern = (internId: string) => {
  return mockTasks.filter(task => task.internId === internId);
};

export const getTaskUpdates = (taskId: string) => {
  return mockTaskUpdates.filter(update => update.taskId === taskId);
};

export const getTaskFeedback = (taskId: string) => {
  return mockFeedback.filter(feedback => feedback.taskId === taskId);
};