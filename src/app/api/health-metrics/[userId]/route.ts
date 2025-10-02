import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/db';
import { healthMetrics } from '@/db/schema';
import { eq, and } from 'drizzle-orm';

export async function GET(
  request: NextRequest,
  { params }: { params: { userId: string } }
) {
  try {
    const { userId } = params;

    if (!userId || isNaN(parseInt(userId))) {
      return NextResponse.json({ 
        error: "Valid user ID is required",
        code: "INVALID_USER_ID" 
      }, { status: 400 });
    }

    const metrics = await db.select()
      .from(healthMetrics)
      .where(eq(healthMetrics.userId, parseInt(userId)))
      .limit(1);

    if (metrics.length === 0) {
      return NextResponse.json({ 
        error: 'Health metrics not found for this user' 
      }, { status: 404 });
    }

    return NextResponse.json(metrics[0]);
  } catch (error) {
    console.error('GET error:', error);
    return NextResponse.json({ 
      error: 'Internal server error: ' + error 
    }, { status: 500 });
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { userId: string } }
) {
  try {
    const { userId } = params;

    if (!userId || isNaN(parseInt(userId))) {
      return NextResponse.json({ 
        error: "Valid user ID is required",
        code: "INVALID_USER_ID" 
      }, { status: 400 });
    }

    const requestBody = await request.json();
    const { lungCapacity, coReduction, circulation, tasteSmell } = requestBody;

    // Security check: reject if userId provided in body
    if ('userId' in requestBody || 'user_id' in requestBody) {
      return NextResponse.json({ 
        error: "User ID cannot be provided in request body",
        code: "USER_ID_NOT_ALLOWED" 
      }, { status: 400 });
    }

    // Check if record exists for this user
    const existingMetrics = await db.select()
      .from(healthMetrics)
      .where(eq(healthMetrics.userId, parseInt(userId)))
      .limit(1);

    if (existingMetrics.length === 0) {
      return NextResponse.json({ 
        error: 'Health metrics not found for this user' 
      }, { status: 404 });
    }

    // Validate required fields if provided
    if (lungCapacity !== undefined && (typeof lungCapacity !== 'number' || lungCapacity < 0)) {
      return NextResponse.json({ 
        error: "Lung capacity must be a valid positive number",
        code: "INVALID_LUNG_CAPACITY" 
      }, { status: 400 });
    }

    if (coReduction !== undefined && (typeof coReduction !== 'number' || coReduction < 0)) {
      return NextResponse.json({ 
        error: "CO reduction must be a valid positive number",
        code: "INVALID_CO_REDUCTION" 
      }, { status: 400 });
    }

    if (circulation !== undefined && (typeof circulation !== 'number' || circulation < 0)) {
      return NextResponse.json({ 
        error: "Circulation must be a valid positive number",
        code: "INVALID_CIRCULATION" 
      }, { status: 400 });
    }

    if (tasteSmell !== undefined && (typeof tasteSmell !== 'number' || tasteSmell < 0)) {
      return NextResponse.json({ 
        error: "Taste and smell must be a valid positive number",
        code: "INVALID_TASTE_SMELL" 
      }, { status: 400 });
    }

    // Prepare update object with only provided fields
    const updates: any = {
      updatedAt: new Date().toISOString()
    };

    if (lungCapacity !== undefined) updates.lungCapacity = lungCapacity;
    if (coReduction !== undefined) updates.coReduction = coReduction;
    if (circulation !== undefined) updates.circulation = circulation;
    if (tasteSmell !== undefined) updates.tasteSmell = tasteSmell;

    const updated = await db.update(healthMetrics)
      .set(updates)
      .where(eq(healthMetrics.userId, parseInt(userId)))
      .returning();

    if (updated.length === 0) {
      return NextResponse.json({ 
        error: 'Failed to update health metrics' 
      }, { status: 500 });
    }

    return NextResponse.json(updated[0]);
  } catch (error) {
    console.error('PUT error:', error);
    return NextResponse.json({ 
      error: 'Internal server error: ' + error 
    }, { status: 500 });
  }
}