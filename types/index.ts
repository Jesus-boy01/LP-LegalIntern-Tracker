export type UserRole = 'mentor' | 'intern';
export type TaskStatus = 'pending' | 'in_progress' | 'completed' | 'blocked';
export type TaskPriority = 'low' | 'medium' | 'high';
export type UpdateType = 'progress_update' | 'submission' | 'comment';
export type FeedbackStatus = 'approved' | 'revisions_requested';

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: UserRole;
  avatarUrl?: string;
  createdAt: Date;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  mentorId: string;
  internId: string;
  status: TaskStatus;
  priority: TaskPriority;
  deadline: Date;
  createdAt: Date;
  updatedAt: Date;
  assignedAt: Date;
}

export interface TaskUpdate {
  id: string;
  taskId: string;
  updateType: UpdateType;
  content: string;
  attachmentUrl?: string;
  createdById: string;
  createdAt: Date;
  readStatus: boolean;
}

export interface Feedback {
  id: string;
  taskId: string;
  taskUpdateId: string;
  content: string;
  rating?: number;
  givenById: string;
  createdAt: Date;
  status: FeedbackStatus;
}

export interface MentorInternRelationship {
  id: string;
  mentorId: string;
  internId: string;
  createdAt: Date;
}