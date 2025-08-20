import type { User, Idea, Comment, Notification } from './types';
import { User as UserModel, Idea as IdeaModel, Comment as CommentModel } from './sequelize';
import { v4 as uuidv4 } from 'uuid';
import { Op } from 'sequelize';

// Helper function to map Sequelize instances to our types
const mapUser = (user: UserModel): User => ({
 id: user.id,
 name: user.name,
 avatar: user.avatar,
 role: user.role,
 email: user.email,
});

const mapComment = (comment: CommentModel): Comment => ({
 id: comment.id,
 text: comment.text,
 author: mapUser(comment.Author!),
 createdAt: comment.createdAt,
 replies: comment.Replies?.map(mapComment) || [],
});

const mapIdea = (idea: IdeaModel): Idea => ({
 id: idea.id,
 title: idea.title,
 description: idea.description,
 category: idea.category,
 author: mapUser(idea.Author!),
 upvotes: idea.upvotes,
 status: idea.status,
 createdAt: idea.createdAt,
 attachments: idea.attachments || [],
 comments: idea.Comments?.map(mapComment) || [],
});

export async function getUsers(): Promise<User[]> {
 const users = await UserModel.findAll();
 return users.map(mapUser);
}

export async function getUserByEmail(email: string): Promise<User | null> {
 const user = await UserModel.findOne({ where: { email } });
 return user ? mapUser(user) : null;
}

export async function getUserById(id: string): Promise<User | null> {
 const user = await UserModel.findByPk(id);
 return user ? mapUser(user) : null;
}

export async function getIdeas(): Promise<Idea[]> {
 const ideas = await IdeaModel.findAll({
 include: [
 { model: UserModel, as: 'Author' },
 {
 model: CommentModel,
 as: 'Comments',
 include: [
 { model: UserModel, as: 'Author' },
 { model: CommentModel, as: 'Replies', include: [{ model: UserModel, as: 'Author' }] }
 ],
 where: { parentCommentId: null }, // Only fetch top-level comments initially
 required: false
 }
 ],
 order: [['createdAt', 'DESC']],
 });
 return ideas.map(mapIdea);
}

export async function getIdeaById(id: string): Promise<Idea | null> {
 const idea = await IdeaModel.findByPk(id, {
 include: [
 { model: UserModel, as: 'Author' },
 {
 model: CommentModel,
 as: 'Comments',
 include: [
 { model: UserModel, as: 'Author' },
 { model: CommentModel, as: 'Replies', include: [{ model: UserModel, as: 'Author' }] }
 ],
 where: { parentCommentId: null },
 required: false
 }
 ],
 });
 return idea ? mapIdea(idea) : null;
}

export async function getIdeasByAuthor(authorId: string): Promise<Idea[]> {
 const ideas = await IdeaModel.findAll({
 where: { authorId },
 include: [
 { model: UserModel, as: 'Author' },
 {
 model: CommentModel,
 as: 'Comments',
 include: [
 { model: UserModel, as: 'Author' },
 { model: CommentModel, as: 'Replies', include: [{ model: UserModel, as: 'Author' }] }
 ],
 where: { parentCommentId: null },
 required: false
 }
 ],
 order: [['createdAt', 'DESC']],
 });
 return ideas.map(mapIdea);
}

export async function getAwaitingReviewIdeas(): Promise<Idea[]> {
 const ideas = await IdeaModel.findAll({
 where: { status: 'Submitted' },
 include: [
 { model: UserModel, as: 'Author' },
 {
 model: CommentModel,
 as: 'Comments',
 include: [
 { model: UserModel, as: 'Author' },
 { model: CommentModel, as: 'Replies', include: [{ model: UserModel, as: 'Author' }] }
 ],
 where: { parentCommentId: null },
 required: false
 }
 ],
 order: [['createdAt', 'DESC']],
 });
 return ideas.map(mapIdea);
}

export async function createIdea(idea: Omit<Idea, 'id' | 'upvotes' | 'status' | 'createdAt' | 'comments' | 'attachments'> & { authorId: string, attachments?: { name: string, url: string }[] }): Promise<Idea> {
 const newIdea = await IdeaModel.create({
 id: uuidv4(),
 title: idea.title,
 description: idea.description,
 category: idea.category,
 authorId: idea.authorId,
 upvotes: 0,
 status: 'Submitted',
 attachments: idea.attachments,
 });
 const createdIdea = await getIdeaById(newIdea.id); // Fetch with associations
 if (!createdIdea) {
 throw new Error('Failed to create idea.');
 }
 return createdIdea;
}

export async function addComment(comment: Omit<Comment, 'id' | 'author' | 'createdAt' | 'replies'> & { authorId: string, ideaId: string, parentCommentId?: string }): Promise<Comment> {
 const newComment = await CommentModel.create({
 id: uuidv4(),
 text: comment.text,
 authorId: comment.authorId,
 ideaId: comment.ideaId,
 parentCommentId: comment.parentCommentId,
 });

 const createdComment = await CommentModel.findByPk(newComment.id, {
 include: [
 { model: UserModel, as: 'Author' },
 { model: CommentModel, as: 'Replies', include: [{ model: UserModel, as: 'Author' }] }
 ]
 });

 if (!createdComment) {
 throw new Error('Failed to create comment.');
 }
 return mapComment(createdComment);
}

export async function updateIdeaStatus(id: string, status: 'Submitted' | 'Reviewed' | 'Approved' | 'Rejected'): Promise<Idea | null> {
 const idea = await IdeaModel.findByPk(id);
 if (!idea) {
 return null;
 }
 idea.status = status;
 await idea.save();
 const updatedIdea = await getIdeaById(idea.id);
 if (!updatedIdea) {
 throw new Error('Failed to update idea status.');
 }
 return updatedIdea;
}

export async function upvoteIdea(id: string): Promise<Idea | null> {
 const idea = await IdeaModel.findByPk(id);
 if (!idea) {
 return null;
 }
 idea.upvotes += 1;
 await idea.save();
 const updatedIdea = await getIdeaById(idea.id);
 if (!updatedIdea) {
 throw new Error('Failed to upvote idea.');
 }
 return updatedIdea;
}

export async function searchIdeas(query: string): Promise<Idea[]> {
 const ideas = await IdeaModel.findAll({
 where: {
 [Op.or]: [
 { title: { [Op.like]: `%${query}%` } },
 { description: { [Op.like]: `%${query}%` } },
 { category: { [Op.like]: `%${query}%` } },
 ],
 },
 include: [
 { model: UserModel, as: 'Author' },
 {
 model: CommentModel,
 as: 'Comments',
 include: [
 { model: UserModel, as: 'Author' },
 { model: CommentModel, as: 'Replies', include: [{ model: UserModel, as: 'Author' }] }
 ],
 where: { parentCommentId: null },
 required: false
 }
 ],
 order: [['createdAt', 'DESC']],
 });
 return ideas.map(mapIdea);

}

// Notifications (basic implementation, can be expanded)
export async function getNotifications(): Promise<Notification[]> {
 // For now, returning a static list or fetch from a dedicated table if created
 return [
 { id: 'notif-1', text: 'New comment on an idea', createdAt: new Date(), read: false },
 ];
}

export async function markNotificationAsRead(id: string): Promise<void> {
 // Implement logic to mark a notification as read
}

export async function addNotification(notification: Omit<Notification, 'id'>): Promise<Notification> {
 // Implement logic to add a new notification
 return { id: uuidv4(), ...notification, read: false }; // Placeholder
}

// Initialize with some dummy data if the database is empty
export async function initializeDatabaseWithDummyData() {
 const userCount = await UserModel.count();
 if (userCount === 0) {
 await UserModel.bulkCreate([
 { id: 'user-1', name: 'Alice Johnson', avatar: 'https://placehold.co/100x100.png', role: 'Employee', email: 'alice@fusionflow.com' },
 { id: 'user-2', name: 'Bob Williams', avatar: 'https://placehold.co/100x100.png', role: 'Manager', email: 'bob@fusionflow.com' },
 { id: 'user-3', name: 'Charlie Brown', avatar: 'https://placehold.co/100x100.png', role: 'Admin', email: 'charlie@fusionflow.com' },
 { id: 'user-4', name: 'Diana Prince', avatar: 'https://placehold.co/100x100.png', role: 'Employee', email: 'diana@fusionflow.com' },
 ]);

 const users = await getUsers();

 const idea1 = await IdeaModel.create({
 id: 'idea-1',
 title: 'Gamified Onboarding Process',
 description: 'Create a gamified onboarding experience for new hires to improve engagement and knowledge retention. It could include quizzes, badges, and a leaderboard.',
 category: 'Human Resources',
 authorId: users.find(u => u.email === 'alice@fusionflow.com')!.id,
 upvotes: 128,
 status: 'Approved',
 attachments: [{ name: 'Onboarding-Mockup.pdf', url: '#' }],
 });

 const comment1_1 = await CommentModel.create({
 id: 'comment-1',
 text: 'This is a fantastic idea! It would have made my first week so much more fun.',
 authorId: users.find(u => u.email === 'diana@fusionflow.com')!.id,
 ideaId: idea1.id,
 });

 const comment1_2 = await CommentModel.create({
 id: 'comment-2',
 text: "I agree with Diana. We should definitely explore this. I've assigned it for review.",
 authorId: users.find(u => u.email === 'bob@fusionflow.com')!.id,
 ideaId: idea1.id,
 });

 const idea2 = await IdeaModel.create({
 id: 'idea-2',
 title: 'AI-Powered Customer Support Chatbot',
 description: 'Implement an AI chatbot on our website to handle common customer queries 24/7. This would reduce the load on our support team and provide instant help to users.',
 category: 'Customer Support',
 authorId: users.find(u => u.email === 'diana@fusionflow.com')!.id,
 upvotes: 76,
 status: 'Reviewed',
 });

 const comment2_1 = await CommentModel.create({
 id: 'comment-3',
 text: 'How would we handle complex queries that the AI cannot answer?',
 authorId: users.find(u => u.email === 'alice@fusionflow.com')!.id,
 ideaId: idea2.id,
 });

 const reply2_1 = await CommentModel.create({
 id: 'reply-1',
 text: 'Good question. We can have a seamless handover to a live agent.',
 authorId: users.find(u => u.email === 'diana@fusionflow.com')!.id,
 ideaId: idea2.id,
 parentCommentId: comment2_1.id,
 });

 const idea3 = await IdeaModel.create({
 id: 'idea-3',
 title: 'Internal Carbon Footprint Tracker',
 description: "Develop a dashboard that tracks our company's carbon footprint in real-time. Departments can compete to reduce their emissions.",
 category: 'Sustainability',
 authorId: users.find(u => u.email === 'alice@fusionflow.com')!.id,
 upvotes: 45,
 status: 'Submitted',
 });

 const idea4 = await IdeaModel.create({
 id: 'idea-4',
 title: 'Four-Day Work Week Trial',
 description: 'Proposing a 3-month trial of a 4-day work week to improve work-life balance and productivity. We can measure KPIs before and after to assess the impact.',
 category: 'Company Culture',
 authorId: users.find(u => u.email === 'diana@fusionflow.com')!.id,
 upvotes: 210,
 status: 'Rejected',
 });

 const comment4_1 = await CommentModel.create({
 id: 'comment-4',
 text: 'While interesting, the operational complexities are too high for us at this stage. Rejected for now, but we can revisit in the future.',
 authorId: users.find(u => u.email === 'charlie@fusionflow.com')!.id,
 ideaId: idea4.id,
 });
    }
}