import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/db';
import { quitPlanMilestones } from '@/db/schema';
import { eq, and } from 'drizzle-orm';
import { getCurrentUser } from '@/lib/auth';

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const user = await getCurrentUser(request);
    if (!user) {
      return NextResponse.json({ error: 'Authentication required' }, { status: 401 });
    }

    const id = params.id;
    if (!id || isNaN(parseInt(id))) {
      return NextResponse.json({ 
        error: "Valid milestone ID is required",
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

    const { status, progressPercentage } = requestBody;

    // Validate status if provided
    if (status && !['completed', 'in_progress', 'locked'].includes(status)) {
      return NextResponse.json({
        error: "Status must be one of: completed, in_progress, locked",
        code: "INVALID_STATUS"
      }, { status: 400 });
    }

    // Validate progressPercentage if provided
    if (progressPercentage !== undefined && (progressPercentage < 0 || progressPercentage > 100)) {
      return NextResponse.json({
        error: "Progress percentage must be between 0 and 100",
        code: "INVALID_PROGRESS_PERCENTAGE"
      }, { status: 400 });
    }

    // Check if milestone exists and belongs to authenticated user
    const existingMilestone = await db.select()
      .from(quitPlanMilestones)
      .where(and(
        eq(quitPlanMilestones.id, parseInt(id)),
        eq(quitPlanMilestones.userId, user.id)
      ))
      .limit(1);

    if (existingMilestone.length === 0) {
      return NextResponse.json({ 
        error: 'Milestone not found' 
      }, { status: 404 });
    }

    // Prepare update data
    const updateData: any = {};
    
    if (status !== undefined) {
      updateData.status = status;
    }
    
    if (progressPercentage !== undefined) {
      updateData.progressPercentage = progressPercentage;
    }

    // If status is completed, set progress to 100%
    if (status === 'completed') {
      updateData.progressPercentage = 100;
    }

    // Update the milestone
    const updated = await db.update(quitPlanMilestones)
      .set(updateData)
      .where(and(
        eq(quitPlanMilestones.id, parseInt(id)),
        eq(quitPlanMilestones.userId, user.id)
      ))
      .returning();

    if (updated.length === 0) {
      return NextResponse.json({ 
        error: 'Failed to update milestone' 
      }, { status: 500 });
    }

    return NextResponse.json(updated[0]);

  } catch (error) {
    console.error('PUT milestone error:', error);
    return NextResponse.json({ 
      error: 'Internal server error: ' + error 
    }, { status: 500 });
  }
}