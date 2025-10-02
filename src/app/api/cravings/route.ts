import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/db';
import { cravings, users } from '@/db/schema';
import { eq } from 'drizzle-orm';

export async function POST(request: NextRequest) {
  try {
    const requestBody = await request.json();
    const { userId, notes, intensity } = requestBody;

    // Validate required fields
    if (!userId) {
      return NextResponse.json({ 
        error: "User ID is required",
        code: "MISSING_USER_ID" 
      }, { status: 400 });
    }

    if (!intensity) {
      return NextResponse.json({ 
        error: "Intensity is required",
        code: "MISSING_INTENSITY" 
      }, { status: 400 });
    }

    // Validate userId is valid integer
    if (isNaN(parseInt(userId))) {
      return NextResponse.json({ 
        error: "Valid user ID is required",
        code: "INVALID_USER_ID" 
      }, { status: 400 });
    }

    // Validate intensity is 1-10
    const intensityValue = parseInt(intensity);
    if (isNaN(intensityValue) || intensityValue < 1 || intensityValue > 10) {
      return NextResponse.json({ 
        error: "Intensity must be a number between 1 and 10",
        code: "INVALID_INTENSITY" 
      }, { status: 400 });
    }

    // Validate user exists
    const existingUser = await db.select()
      .from(users)
      .where(eq(users.id, parseInt(userId)))
      .limit(1);

    if (existingUser.length === 0) {
      return NextResponse.json({ 
        error: "User not found",
        code: "USER_NOT_FOUND" 
      }, { status: 404 });
    }

    // Create craving with auto-generated timestamps
    const currentTimestamp = new Date().toISOString();
    
    const newCraving = await db.insert(cravings)
      .values({
        userId: parseInt(userId),
        notes: notes ? notes.trim() : null,
        intensity: intensityValue,
        loggedAt: currentTimestamp,
        createdAt: currentTimestamp
      })
      .returning();

    return NextResponse.json(newCraving[0], { status: 201 });

  } catch (error) {
    console.error('POST error:', error);
    return NextResponse.json({ 
      error: 'Internal server error: ' + error 
    }, { status: 500 });
  }
}