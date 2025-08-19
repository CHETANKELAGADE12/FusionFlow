import type { User, Idea, Notification } from './types';

export const users: User[] = [
  { id: 'user-1', name: 'Alice Johnson', avatar: 'https://placehold.co/100x100.png', role: 'Employee', email: 'alice@fusionflow.com' },
  { id: 'user-2', name: 'Bob Williams', avatar: 'https://placehold.co/100x100.png', role: 'Manager', email: 'bob@fusionflow.com' },
  { id: 'user-3', name: 'Charlie Brown', avatar: 'https://placehold.co/100x100.png', role: 'Admin', email: 'charlie@fusionflow.com' },
  { id: 'user-4', name: 'Diana Prince', avatar: 'https://placehold.co/100x100.png', role: 'Employee', email: 'diana@fusionflow.com' },
];

export const ideas: Idea[] = [
  {
    id: 'idea-1',
    title: 'Gamified Onboarding Process',
    description: 'Create a gamified onboarding experience for new hires to improve engagement and knowledge retention. It could include quizzes, badges, and a leaderboard.',
    category: 'Human Resources',
    author: users[0],
    upvotes: 128,
    status: 'Approved',
    createdAt: new Date('2023-10-26T10:00:00Z'),
    attachments: [{ name: 'Onboarding-Mockup.pdf', url: '#' }],
    comments: [
      {
        id: 'comment-1',
        text: "This is a fantastic idea! It would have made my first week so much more fun.",
        author: users[3],
        createdAt: new Date('2023-10-26T11:30:00Z'),
      },
      {
        id: 'comment-2',
        text: "I agree. We should form a team to prototype this. I've reviewed the initial plan, and it looks solid.",
        author: users[1],
        createdAt: new Date('2023-10-27T09:05:00Z'),
      },
    ],
  },
  {
    id: 'idea-2',
    title: 'AI-Powered Customer Support Chatbot',
    description: 'Implement an AI chatbot on our website to handle common customer queries 24/7. This would reduce the load on our support team and provide instant help to users.',
    category: 'Customer Support',
    author: users[3],
    upvotes: 76,
    status: 'Reviewed',
    createdAt: new Date('2023-11-05T14:20:00Z'),
    comments: [
      {
        id: 'comment-3',
        text: 'How would we handle complex queries that the AI cannot answer?',
        author: users[0],
        createdAt: new Date('2023-11-05T16:00:00Z'),
        replies: [
          {
            id: 'reply-1',
            text: 'Good question. We can have a seamless handover to a live agent.',
            author: users[3],
            createdAt: new Date('2023-11-05T16:15:00Z'),
          }
        ]
      },
    ],
  },
  {
    id: 'idea-3',
    title: 'Internal Carbon Footprint Tracker',
    description: 'Develop a dashboard that tracks our company\'s carbon footprint in real-time. Departments can compete to reduce their emissions.',
    category: 'Sustainability',
    author: users[0],
    upvotes: 45,
    status: 'Submitted',
    createdAt: new Date('2023-11-12T08:45:00Z'),
    comments: [],
  },
  {
    id: 'idea-4',
    title: 'Four-Day Work Week Trial',
    description: 'Proposing a 3-month trial of a 4-day work week to improve work-life balance and productivity. We can measure KPIs before and after to assess the impact.',
    category: 'Company Culture',
    author: users[3],
    upvotes: 210,
    status: 'Rejected',
    createdAt: new Date('2023-09-15T18:00:00Z'),
    comments: [
        {
            id: 'comment-4',
            text: 'While interesting, the operational complexities are too high for us at this stage. Rejected for now, but we can revisit in the future.',
            author: users[2],
            createdAt: new Date('2023-09-20T14:00:00Z'),
        }
    ],
  },
];

export const notifications: Notification[] = [
    { id: 'notif-1', text: 'Bob Williams commented on your idea "Gamified Onboarding Process".', createdAt: new Date(new Date().getTime() - 1000 * 60 * 5), read: false },
    { id: 'notif-2', text: 'Your idea "Internal Carbon Footprint Tracker" has been submitted successfully.', createdAt: new Date(new Date().getTime() - 1000 * 60 * 60 * 2), read: false },
    { id: 'notif-3', text: 'A new idea "AI-Powered Customer Support Chatbot" was posted in Customer Support.', createdAt: new Date(new Date().getTime() - 1000 * 60 * 60 * 24), read: true },
    { id: 'notif-4', text: 'Diana Prince upvoted your idea "Gamified Onboarding Process".', createdAt: new Date(new Date().getTime() - 1000 * 60 * 60 * 48), read: true },
]
