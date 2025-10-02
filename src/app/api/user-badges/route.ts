import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/db';
import { userBadges, users, badges } from '@/db/schema';
import { eq, and } from 'drizzle-orm';

export async function POST(request: NextRequest) {
  try {
    const { userId, badgeId } = await request.json();

    // Validate required fields
    if (!userId) {
      return NextResponse.json({ 
        error: "User ID is required",
        code: "MISSING_USER_ID" 
      }, { status: 400 });
    }

    if (!badgeId) {
      return NextResponse.json({ 
        error: "Badge ID is required",
        code: "MISSING_BADGE_ID" 
      }, { status: 400 });
    }

    // Validate IDs are valid integers
    if (isNaN(parseInt(userId))) {
      return NextResponse.json({ 
        error: "Valid user ID is required",
        code: "INVALID_USER_ID" 
      }, { status: 400 });
    }

    if (isNaN(parseInt(badgeId))) {
      return NextResponse.json({ 
        error: "Valid badge ID is required",
        code: "INVALID_BADGE_ID" 
      }, { status: 400 });
    }

    const userIdInt = parseInt(userId);
    const badgeIdInt = parseInt(badgeId);

    // Validate user exists
    const user = await db.select()
      .from(users)
      .where(eq(users.id, userIdInt))
      .limit(1);

    if (user.length === 0) {
      return NextResponse.json({ 
        error: "User not found",
        code: "USER_NOT_FOUND" 
      }, { status: 404 });
    }

    // Validate badge exists
    const badge = await db.select()
      .from(badges)
      .where(eq(badges.id, badgeIdInt))
      .limit(1);

    if (badge.length === 0) {
      return NextResponse.json({ 
        error: "Badge not found",
        code: "BADGE_NOT_FOUND" 
      }, { status: 404 });
    }

    // Check if user already has this badge
    const existingUserBadge = await db.select()
      .from(userBadges)
      .where(and(
        eq(userBadges.userId, userIdInt),
        eq(userBadges.badgeId, badgeIdInt)
      ))
      .limit(1);

    if (existingUserBadge.length > 0) {
      return NextResponse.json({ 
        error: "User already has this badge",
        code: "BADGE_ALREADY_UNLOCKED" 
      }, { status: 400 });
    }

    // Create user badge with auto-generated timestamps
    const currentTime = new Date().toISOString();
    const newUserBadge = await db.insert(userBadges)
      .values({
        userId: userIdInt,
        badgeId: badgeIdInt,
        unlockedAt: currentTime,
        createdAt: currentTime
      })
      .returning();

    return NextResponse.json(newUserBadge[0], { status: 201 });

  } catch (error) {
    console.error('POST error:', error);
    return NextResponse.json({ 
      error: 'Internal server error: ' + error 
    }, { status: 500 });
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    const userId = searchParams.get('userId');
    const badgeId = searchParams.get('badgeId');
    const limit = Math.min(parseInt(searchParams.get('limit') || '10'), 100);
    const offset = parseInt(searchParams.get('offset') || '0');
    const search = searchParams.get('search');

    // Single record fetch
    if (id) {
      if (isNaN(parseInt(id))) {
        return NextResponse.json({ 
          error: "Valid ID is required",
          code: "INVALID_ID" 
        }, { status: 400 });
      }

      const userBadge = await db.select()
        .from(userBadges)
        .where(eq(userBadges.id, parseInt(id)))
        .limit(1);

      if (userBadge.length === 0) {
        return NextResponse.json({ 
          error: 'User badge not found' 
        }, { status: 404 });
      }

      return NextResponse.json(userBadge[0]);
    }

    // List with filtering
    let query = db.select().from(userBadges);
    let conditions = [];

    if (userId) {
      if (isNaN(parseInt(userId))) {
        return NextResponse.json({ 
          error: "Valid user ID is required",
          code: "INVALID_USER_ID" 
        }, { status: 400 });
      }
      conditions.push(eq(userBadges.userId, parseInt(userId)));
    }

    if (badgeId) {
      if (isNaN(parseInt(badgeId))) {
        return NextResponse.json({ 
          error: "Valid badge ID is required",
          code: "INVALID_BADGE_ID" 
        }, { status: 400 });
      }
      conditions.push(eq(userBadges.badgeId, parseInt(badgeId)));
    }

    if (conditions.length > 0) {
      query = query.where(and(...conditions));
    }

    const results = await query.limit(limit).offset(offset);

    return NextResponse.json(results);

  } catch (error) {
    console.error('GET error:', error);
    return NextResponse.json({ 
      error: 'Internal server error: ' + error 
    }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id || isNaN(parseInt(id))) {
      return NextResponse.json({ 
        error: "Valid ID is required",
        code: "INVALID_ID" 
      }, { status: 400 });
    }

    const idInt = parseInt(id);

    // Check if record exists
    const existingRecord = await db.select()
      .from(userBadges)
      .where(eq(userBadges.id, idInt))
      .limit(1);

    if (existingRecord.length === 0) {
      return NextResponse.json({ 
        error: 'User badge not found' 
      }, { status: 404 });
    }

    // Delete the record
    const deleted = await db.delete(userBadges)
      .where(eq(userBadges.id, idInt))
      .returning();

    return NextResponse.json({
      message: 'User badge deleted successfully',
      deletedRecord: deleted[0]
    });

  } catch (error) {
    console.error('DELETE error:', error);
    return NextResponse.json({ 
      error: 'Internal server error: ' + error 
    }, { status: 500 });
  }
}