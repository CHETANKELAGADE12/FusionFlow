export type UserRole = 'Employee' | 'Manager' | 'Admin';

export interface User {
  id: string;
  name: string;
  avatar: string;
  role: UserRole;
  email: string;
}

export type IdeaStatus = 'Submitted' | 'Reviewed' | 'Approved' | 'Rejected' | 'Sent Back';

export interface Idea {
  id: string;
  title: string;
  description: string;
  category: string;
  attachments?: { name: string; url: string }[];
  author: User;
  upvotes: number;
  comments: Comment[];
  status: IdeaStatus;
  createdAt: Date;
}

export interface Comment {
  id: string;
  text: string;
  author: User;
  createdAt: Date;
  replies?: Comment[];
}

export interface Notification {
  id: string;
  text: string;
  createdAt: Date;
  read: boolean;
}
