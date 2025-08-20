import { sequelize, Idea, User, Comment } from '../src/lib/sequelize';
import { users, ideas, comments } from '../src/lib/data';
import { User as InmemoryUser, Idea as InmemoryIdea, Comment as InmemoryComment } from '../src/lib/types';

const migrateData = async () => {
  try {
    await sequelize.sync({ force: true });
    console.log('Database synced.');

    // Migrate users
    const userMap = new Map<string, User>();
    for (const user of users) {
      const createdUser = await User.create({
        id: user.id,
        name: user.name,
        email: user.email,
        // Add other user fields as necessary
      });
      userMap.set(user.id, createdUser);
    }
    console.log('Users migrated.');

    // Migrate ideas
    const ideaMap = new Map<string, Idea>();
    for (const idea of ideas) {
      const createdIdea = await Idea.create({
        id: idea.id,
        title: idea.title,
        description: idea.description,
        status: idea.status,
        userId: idea.userId, // Link to the user
        createdAt: idea.createdAt,
        updatedAt: idea.updatedAt,
      });
      ideaMap.set(idea.id, createdIdea);
    }
    console.log('Ideas migrated.');

    // Migrate comments
    for (const comment of comments) {
      await Comment.create({
        id: comment.id,
        text: comment.text,
        userId: comment.userId, // Link to the user
        ideaId: comment.ideaId, // Link to the idea
        createdAt: comment.createdAt,
        updatedAt: comment.updatedAt,
      });
    }
    console.log('Comments migrated.');

    console.log('Data migration complete.');
  } catch (error) {
    console.error('Error migrating data:', error);
  } finally {
    await sequelize.close();
  }
};

migrateData();