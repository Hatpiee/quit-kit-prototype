import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/db';
import { userChallenges, challenges } from '@/db/schema';
import { eq, and } from 'drizzle-orm';
import { getCurrentUser } from '@/lib/auth';

export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const user = await getCurrentUser(request);
    if (!user) {
      return NextResponse.json({ error: 'Authentication required' }, { status: 401 });
    }

    const challengeId = params.id;
    
    if (!challengeId || isNaN(parseInt(challengeId))) {
      return NextResponse.json({ 
        error: "Valid challenge ID is required",
        code: "INVALID_ID" 
      }, { status: 400 });
    }

    const requestBody = await request.json();
    
    // Security check: reject if userId provided in body
    if ('userId' in requestBody || 'user_id' in requestBody) {
      return NextResponse.json({ 
        error: "User ID cannot be provided in request body",
        code: "USER_ID_NOT_ALLOWED" 
      }, { status: 400 });
    }

    const { progress, completed } = requestBody;

    // Validate required fields
    if (progress === undefined && completed === undefined) {
      return NextResponse.json({ 
        error: "At least one field (progress or completed) must be provided",
        code: "MISSING_UPDATE_FIELDS" 
      }, { status: 400 });
    }

    // Validate progress is a number if provided
    if (progress !== undefined && (typeof progress !== 'number' || progress < 0)) {
      return NextResponse.json({ 
        error: "Progress must be a non-negative number",
        code: "INVALID_PROGRESS" 
      }, { status: 400 });
    }

    // Validate completed is 0 or 1 if provided
    if (completed !== undefined && (completed !== 0 && completed !== 1)) {
      return NextResponse.json({ 
        error: "Completed must be 0 or 1",
        code: "INVALID_COMPLETED" 
      }, { status: 400 });
    }

    // Check if challenge exists
    const challengeExists = await db.select()
      .from(challenges)
      .where(eq(challenges.id, parseInt(challengeId)))
      .limit(1);

    if (challengeExists.length === 0) {
      return NextResponse.json({ 
        error: 'Challenge not found',
        code: 'CHALLENGE_NOT_FOUND' 
      }, { status: 404 });
    }

    // Check if user challenge record exists and belongs to authenticated user
    const existingRecord = await db.select()
      .from(userChallenges)
      .where(and(
        eq(userChallenges.challengeId, parseInt(challengeId)),
        eq(userChallenges.userId, user.id)
      ))
      .limit(1);

    if (existingRecord.length === 0) {
      return NextResponse.json({ 
        error: 'User challenge progress not found',
        code: 'USER_CHALLENGE_NOT_FOUND' 
      }, { status: 404 });
    }

    // Prepare update data
    const updateData: any = {
      updatedAt: new Date().toISOString()
    };

    if (progress !== undefined) {
      updateData.progress = progress;
    }

    if (completed !== undefined) {
      updateData.completed = completed;
      
      // Auto-set completedAt timestamp when completed=1
      if (completed === 1) {
        updateData.completedAt = new Date().toISOString();
      } else {
        updateData.completedAt = null;
      }
    }

    // Update the user challenge progress
    const updatedRecord = await db.update(userChallenges)
      .set(updateData)
      .where(and(
        eq(userChallenges.challengeId, parseInt(challengeId)),
        eq(userChallenges.userId, user.id)
      ))
      .returning();

    if (updatedRecord.length === 0) {
      return NextResponse.json({ 
        error: 'Failed to update challenge progress',
        code: 'UPDATE_FAILED' 
      }, { status: 500 });
    }

    return NextResponse.json(updatedRecord[0], { status: 200 });

  } catch (error) {
    console.error('PUT error:', error);
    return NextResponse.json({ 
      error: 'Internal server error: ' + error 
    }, { status: 500 });
  }
}