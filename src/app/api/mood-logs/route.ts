import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/db';
import { moodLogs, users } from '@/db/schema';
import { eq, and, desc } from 'drizzle-orm';
import { getCurrentUser } from '@/lib/auth';

const validMoods = ["happy", "calm", "anxious", "stressed", "sad", "angry"];

export async function GET(request: NextRequest) {
  try {
    const user = await getCurrentUser(request);
    if (!user) {
      return NextResponse.json({ error: 'Authentication required' }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const limit = Math.min(parseInt(searchParams.get('limit') || '10'), 100);
    const offset = parseInt(searchParams.get('offset') || '0');

    const results = await db.select()
      .from(moodLogs)
      .where(eq(moodLogs.userId, user.id))
      .orderBy(desc(moodLogs.createdAt))
      .limit(limit)
      .offset(offset);

    return NextResponse.json(results);
  } catch (error) {
    console.error('GET error:', error);
    return NextResponse.json({ 
      error: 'Internal server error: ' + error 
    }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const user = await getCurrentUser(request);
    if (!user) {
      return NextResponse.json({ error: 'Authentication required' }, { status: 401 });
    }

    const requestBody = await request.json();
    const { mood, intensity, notes } = requestBody;

    // Security check: reject if userId provided in body
    if ('userId' in requestBody || 'user_id' in requestBody) {
      return NextResponse.json({ 
        error: "User ID cannot be provided in request body",
        code: "USER_ID_NOT_ALLOWED" 
      }, { status: 400 });
    }

    // Validate required fields
    if (!mood) {
      return NextResponse.json({ 
        error: "Mood is required",
        code: "MISSING_MOOD" 
      }, { status: 400 });
    }

    if (intensity === undefined || intensity === null) {
      return NextResponse.json({ 
        error: "Intensity is required",
        code: "MISSING_INTENSITY" 
      }, { status: 400 });
    }

    // Validate mood value
    if (!validMoods.includes(mood)) {
      return NextResponse.json({ 
        error: `Mood must be one of: ${validMoods.join(', ')}`,
        code: "INVALID_MOOD" 
      }, { status: 400 });
    }

    // Validate intensity range
    const intensityNum = parseInt(intensity);
    if (isNaN(intensityNum) || intensityNum < 1 || intensityNum > 10) {
      return NextResponse.json({ 
        error: "Intensity must be an integer between 1 and 10",
        code: "INVALID_INTENSITY" 
      }, { status: 400 });
    }

    // Validate notes if provided
    if (notes !== undefined && notes !== null && typeof notes !== 'string') {
      return NextResponse.json({ 
        error: "Notes must be a string",
        code: "INVALID_NOTES" 
      }, { status: 400 });
    }

    const insertData = {
      userId: user.id,
      mood: mood.trim(),
      intensity: intensityNum,
      notes: notes ? notes.trim() : null,
      createdAt: new Date().toISOString()
    };

    const newMoodLog = await db.insert(moodLogs)
      .values(insertData)
      .returning();

    return NextResponse.json(newMoodLog[0], { status: 201 });
  } catch (error) {
    console.error('POST error:', error);
    return NextResponse.json({ 
      error: 'Internal server error: ' + error 
    }, { status: 500 });
  }
}