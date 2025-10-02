import { sqliteTable, integer, text } from 'drizzle-orm/sqlite-core';

export const users = sqliteTable('users', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  name: text('name').notNull(),
  email: text('email').notNull().unique(),
  daysQuit: integer('days_quit').default(0),
  currentStreak: integer('current_streak').default(0),
  longestStreak: integer('longest_streak').default(0),
  moneySaved: integer('money_saved').default(0),
  cigarettesAvoided: integer('cigarettes_avoided').default(0),
  healthScore: integer('health_score').default(0),
  coinsEarned: integer('coins_earned').default(0),
  quitDate: text('quit_date'),
  createdAt: text('created_at').notNull(),
});

export const badges = sqliteTable('badges', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  name: text('name').notNull(),
  icon: text('icon').notNull(),
  description: text('description').notNull(),
  unlockCriteria: text('unlock_criteria').notNull(),
  createdAt: text('created_at').notNull(),
});

export const userBadges = sqliteTable('user_badges', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  userId: integer('user_id').references(() => users.id),
  badgeId: integer('badge_id').references(() => badges.id),
  unlockedAt: text('unlocked_at').notNull(),
  createdAt: text('created_at').notNull(),
});

export const challenges = sqliteTable('challenges', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  name: text('name').notNull(),
  description: text('description').notNull(),
  total: integer('total').notNull(),
  reward: integer('reward').notNull(),
  createdAt: text('created_at').notNull(),
});

export const userChallenges = sqliteTable('user_challenges', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  userId: integer('user_id').references(() => users.id),
  challengeId: integer('challenge_id').references(() => challenges.id),
  progress: integer('progress').default(0),
  completed: integer('completed').default(0),
  completedAt: text('completed_at'),
  createdAt: text('created_at').notNull(),
});

export const cravings = sqliteTable('cravings', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  userId: integer('user_id').references(() => users.id),
  loggedAt: text('logged_at').notNull(),
  notes: text('notes'),
  intensity: integer('intensity').notNull(),
  createdAt: text('created_at').notNull(),
});

export const healthMetrics = sqliteTable('health_metrics', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  userId: integer('user_id').references(() => users.id),
  lungCapacity: integer('lung_capacity').notNull(),
  coReduction: integer('co_reduction').notNull(),
  circulation: integer('circulation').notNull(),
  tasteSmell: integer('taste_smell').notNull(),
  updatedAt: text('updated_at').notNull(),
});

export const quitPlanMilestones = sqliteTable('quit_plan_milestones', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  userId: integer('user_id').references(() => users.id),
  weekNumber: integer('week_number').notNull(),
  title: text('title').notNull(),
  description: text('description').notNull(),
  status: text('status').notNull(),
  progressPercentage: integer('progress_percentage').default(0),
  createdAt: text('created_at').notNull(),
});