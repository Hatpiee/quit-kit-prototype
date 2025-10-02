import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/db';
import { quitPlanMilestones, users } from '@/db/schema';
import { eq, asc } from 'drizzle-orm';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const userId = searchParams.get('userId');

    if (!userId || isNaN(parseInt(userId))) {
      return NextResponse.json({ 
        error: "Valid user ID is required",
        code: "INVALID_USER_ID" 
      }, { status: 400 });
    }

    const userIdInt = parseInt(userId);

    // Check if user exists
    const userExists = await db.select()
      .from(users)
      .where(eq(users.id, userIdInt))
      .limit(1);

    if (userExists.length === 0) {
      return NextResponse.json({ 
        error: 'User not found',
        code: 'USER_NOT_FOUND' 
      }, { status: 404 });
    }

    // Get all quit plan milestones for the user, ordered by weekNumber
    const milestones = await db.select()
      .from(quitPlanMilestones)
      .where(eq(quitPlanMilestones.userId, userIdInt))
      .orderBy(asc(quitPlanMilestones.weekNumber));

    return NextResponse.json(milestones, { status: 200 });

  } catch (error) {
    console.error('GET error:', error);
    return NextResponse.json({ 
      error: 'Internal server error: ' + error 
    }, { status: 500 });
  }
}