import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/db';
import { userChallenges, challenges, users } from '@/db/schema';
import { eq } from 'drizzle-orm';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const userId = searchParams.get('userId');
    
    // Validate userId parameter
    if (!userId || isNaN(parseInt(userId))) {
      return NextResponse.json({ 
        error: "Valid user ID is required",
        code: "INVALID_USER_ID" 
      }, { status: 400 });
    }

    const userIdInt = parseInt(userId);

    // Check if user exists
    const userExists = await db.select({ id: users.id })
      .from(users)
      .where(eq(users.id, userIdInt))
      .limit(1);

    if (userExists.length === 0) {
      return NextResponse.json({ 
        error: "User not found",
        code: "USER_NOT_FOUND" 
      }, { status: 404 });
    }

    // Get user challenges with challenge details
    const userChallengesData = await db.select({
      id: userChallenges.id,
      userId: userChallenges.userId,
      challengeId: userChallenges.challengeId,
      progress: userChallenges.progress,
      completed: userChallenges.completed,
      completedAt: userChallenges.completedAt,
      createdAt: userChallenges.createdAt,
      challengeName: challenges.name,
      challengeDescription: challenges.description,
      challengeTotal: challenges.total,
      challengeReward: challenges.reward
    })
    .from(userChallenges)
    .innerJoin(challenges, eq(userChallenges.challengeId, challenges.id))
    .where(eq(userChallenges.userId, userIdInt));

    return NextResponse.json(userChallengesData);

  } catch (error) {
    console.error('GET error:', error);
    return NextResponse.json({ 
      error: 'Internal server error: ' + error 
    }, { status: 500 });
  }
}