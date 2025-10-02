import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/db';
import { users, badges, userBadges, challenges, userChallenges, cravings, healthMetrics } from '@/db/schema';
import { eq, count } from 'drizzle-orm';

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;

    if (!id || isNaN(parseInt(id))) {
      return NextResponse.json({
        error: "Valid ID is required",
        code: "INVALID_ID"
      }, { status: 400 });
    }

    const userId = parseInt(id);

    // Get user data
    const userData = await db.select()
      .from(users)
      .where(eq(users.id, userId))
      .limit(1);

    if (userData.length === 0) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    const user = userData[0];

    // Get user badges with badge details
    const userBadgesData = await db.select({
      id: userBadges.id,
      badgeId: userBadges.badgeId,
      unlockedAt: userBadges.unlockedAt,
      name: badges.name,
      icon: badges.icon,
      description: badges.description,
      unlockCriteria: badges.unlockCriteria
    })
    .from(userBadges)
    .leftJoin(badges, eq(userBadges.badgeId, badges.id))
    .where(eq(userBadges.userId, userId));

    // Get user challenges with challenge details
    const userChallengesData = await db.select({
      id: userChallenges.id,
      challengeId: userChallenges.challengeId,
      progress: userChallenges.progress,
      completed: userChallenges.completed,
      completedAt: userChallenges.completedAt,
      name: challenges.name,
      description: challenges.description,
      total: challenges.total,
      reward: challenges.reward
    })
    .from(userChallenges)
    .leftJoin(challenges, eq(userChallenges.challengeId, challenges.id))
    .where(eq(userChallenges.userId, userId));

    // Get health metrics
    const healthMetricsData = await db.select()
      .from(healthMetrics)
      .where(eq(healthMetrics.userId, userId))
      .limit(1);

    // Get cravings count
    const cravingsCountData = await db.select({ count: count() })
      .from(cravings)
      .where(eq(cravings.userId, userId));

    const cravingsCount = cravingsCountData[0]?.count || 0;

    const userWithRelatedData = {
      ...user,
      badges: userBadgesData,
      challenges: userChallengesData,
      healthMetrics: healthMetricsData[0] || null,
      cravingsCount
    };

    return NextResponse.json(userWithRelatedData);
  } catch (error) {
    console.error('GET error:', error);
    return NextResponse.json({
      error: 'Internal server error: ' + error
    }, { status: 500 });
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;

    if (!id || isNaN(parseInt(id))) {
      return NextResponse.json({
        error: "Valid ID is required",
        code: "INVALID_ID"
      }, { status: 400 });
    }

    const userId = parseInt(id);
    const requestBody = await request.json();

    // Security check: reject if user ID provided in body
    if ('userId' in requestBody || 'user_id' in requestBody || 'id' in requestBody) {
      return NextResponse.json({
        error: "User ID cannot be provided in request body",
        code: "USER_ID_NOT_ALLOWED"
      }, { status: 400 });
    }

    const {
      daysQuit,
      currentStreak,
      longestStreak,
      moneySaved,
      cigarettesAvoided,
      healthScore,
      coinsEarned,
      quitDate
    } = requestBody;

    // Check if user exists
    const existingUser = await db.select()
      .from(users)
      .where(eq(users.id, userId))
      .limit(1);

    if (existingUser.length === 0) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    // Validate numeric fields if provided
    const updates: any = {};

    if (daysQuit !== undefined) {
      if (typeof daysQuit !== 'number' || daysQuit < 0) {
        return NextResponse.json({
          error: "daysQuit must be a non-negative number",
          code: "INVALID_DAYS_QUIT"
        }, { status: 400 });
      }
      updates.daysQuit = daysQuit;
    }

    if (currentStreak !== undefined) {
      if (typeof currentStreak !== 'number' || currentStreak < 0) {
        return NextResponse.json({
          error: "currentStreak must be a non-negative number",
          code: "INVALID_CURRENT_STREAK"
        }, { status: 400 });
      }
      updates.currentStreak = currentStreak;
    }

    if (longestStreak !== undefined) {
      if (typeof longestStreak !== 'number' || longestStreak < 0) {
        return NextResponse.json({
          error: "longestStreak must be a non-negative number",
          code: "INVALID_LONGEST_STREAK"
        }, { status: 400 });
      }
      updates.longestStreak = longestStreak;
    }

    if (moneySaved !== undefined) {
      if (typeof moneySaved !== 'number' || moneySaved < 0) {
        return NextResponse.json({
          error: "moneySaved must be a non-negative number",
          code: "INVALID_MONEY_SAVED"
        }, { status: 400 });
      }
      updates.moneySaved = moneySaved;
    }

    if (cigarettesAvoided !== undefined) {
      if (typeof cigarettesAvoided !== 'number' || cigarettesAvoided < 0) {
        return NextResponse.json({
          error: "cigarettesAvoided must be a non-negative number",
          code: "INVALID_CIGARETTES_AVOIDED"
        }, { status: 400 });
      }
      updates.cigarettesAvoided = cigarettesAvoided;
    }

    if (healthScore !== undefined) {
      if (typeof healthScore !== 'number' || healthScore < 0 || healthScore > 100) {
        return NextResponse.json({
          error: "healthScore must be a number between 0 and 100",
          code: "INVALID_HEALTH_SCORE"
        }, { status: 400 });
      }
      updates.healthScore = healthScore;
    }

    if (coinsEarned !== undefined) {
      if (typeof coinsEarned !== 'number' || coinsEarned < 0) {
        return NextResponse.json({
          error: "coinsEarned must be a non-negative number",
          code: "INVALID_COINS_EARNED"
        }, { status: 400 });
      }
      updates.coinsEarned = coinsEarned;
    }

    if (quitDate !== undefined) {
      if (typeof quitDate !== 'string' || quitDate.trim() === '') {
        return NextResponse.json({
          error: "quitDate must be a non-empty string",
          code: "INVALID_QUIT_DATE"
        }, { status: 400 });
      }
      updates.quitDate = quitDate.trim();
    }

    // Check if any valid updates provided
    if (Object.keys(updates).length === 0) {
      return NextResponse.json({
        error: "No valid fields provided for update",
        code: "NO_UPDATES"
      }, { status: 400 });
    }

    // Perform update
    const updated = await db.update(users)
      .set(updates)
      .where(eq(users.id, userId))
      .returning();

    if (updated.length === 0) {
      return NextResponse.json({ error: 'Failed to update user' }, { status: 500 });
    }

    return NextResponse.json(updated[0]);
  } catch (error) {
    console.error('PUT error:', error);
    return NextResponse.json({
      error: 'Internal server error: ' + error
    }, { status: 500 });
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;

    if (!id || isNaN(parseInt(id))) {
      return NextResponse.json({
        error: "Valid ID is required",
        code: "INVALID_ID"
      }, { status: 400 });
    }

    const userId = parseInt(id);

    // Check if user exists
    const existingUser = await db.select()
      .from(users)
      .where(eq(users.id, userId))
      .limit(1);

    if (existingUser.length === 0) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    // Delete user (cascade should handle related records)
    const deleted = await db.delete(users)
      .where(eq(users.id, userId))
      .returning();

    if (deleted.length === 0) {
      return NextResponse.json({ error: 'Failed to delete user' }, { status: 500 });
    }

    return NextResponse.json({
      message: 'User deleted successfully',
      deletedUser: deleted[0]
    });
  } catch (error) {
    console.error('DELETE error:', error);
    return NextResponse.json({
      error: 'Internal server error: ' + error
    }, { status: 500 });
  }
}