import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/db';
import { challenges } from '@/db/schema';
import { eq, like, and, or, desc, asc } from 'drizzle-orm';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    
    // Handle single record fetch
    const id = searchParams.get('id');
    if (id) {
      if (!id || isNaN(parseInt(id))) {
        return NextResponse.json({ 
          error: "Valid ID is required",
          code: "INVALID_ID" 
        }, { status: 400 });
      }

      const challenge = await db.select()
        .from(challenges)
        .where(eq(challenges.id, parseInt(id)))
        .limit(1);

      if (challenge.length === 0) {
        return NextResponse.json({ error: 'Challenge not found' }, { status: 404 });
      }

      return NextResponse.json(challenge[0]);
    }

    // Handle list with pagination, search, and filtering
    const limit = Math.min(parseInt(searchParams.get('limit') || '10'), 100);
    const offset = parseInt(searchParams.get('offset') || '0');
    const search = searchParams.get('search');
    const sort = searchParams.get('sort') || 'createdAt';
    const order = searchParams.get('order') || 'desc';

    let query = db.select().from(challenges);

    // Apply search filter
    if (search) {
      const searchCondition = or(
        like(challenges.name, `%${search}%`),
        like(challenges.description, `%${search}%`)
      );
      query = query.where(searchCondition);
    }

    // Apply sorting
    const orderBy = order === 'asc' ? asc : desc;
    if (sort === 'name') {
      query = query.orderBy(orderBy(challenges.name));
    } else if (sort === 'total') {
      query = query.orderBy(orderBy(challenges.total));
    } else if (sort === 'reward') {
      query = query.orderBy(orderBy(challenges.reward));
    } else {
      query = query.orderBy(orderBy(challenges.createdAt));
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

export async function POST(request: NextRequest) {
  try {
    const requestBody = await request.json();
    const { name, description, total, reward } = requestBody;

    // Validate required fields
    if (!name) {
      return NextResponse.json({ 
        error: "Name is required",
        code: "MISSING_REQUIRED_FIELD" 
      }, { status: 400 });
    }

    if (!description) {
      return NextResponse.json({ 
        error: "Description is required",
        code: "MISSING_REQUIRED_FIELD" 
      }, { status: 400 });
    }

    if (total === undefined || total === null) {
      return NextResponse.json({ 
        error: "Total is required",
        code: "MISSING_REQUIRED_FIELD" 
      }, { status: 400 });
    }

    if (reward === undefined || reward === null) {
      return NextResponse.json({ 
        error: "Reward is required",
        code: "MISSING_REQUIRED_FIELD" 
      }, { status: 400 });
    }

    // Validate field types
    if (typeof name !== 'string') {
      return NextResponse.json({ 
        error: "Name must be a string",
        code: "INVALID_FIELD_TYPE" 
      }, { status: 400 });
    }

    if (typeof description !== 'string') {
      return NextResponse.json({ 
        error: "Description must be a string",
        code: "INVALID_FIELD_TYPE" 
      }, { status: 400 });
    }

    if (!Number.isInteger(total) || total <= 0) {
      return NextResponse.json({ 
        error: "Total must be a positive integer",
        code: "INVALID_FIELD_VALUE" 
      }, { status: 400 });
    }

    if (!Number.isInteger(reward) || reward <= 0) {
      return NextResponse.json({ 
        error: "Reward must be a positive integer",
        code: "INVALID_FIELD_VALUE" 
      }, { status: 400 });
    }

    // Sanitize inputs
    const sanitizedName = name.trim();
    const sanitizedDescription = description.trim();

    if (!sanitizedName) {
      return NextResponse.json({ 
        error: "Name cannot be empty",
        code: "EMPTY_FIELD" 
      }, { status: 400 });
    }

    if (!sanitizedDescription) {
      return NextResponse.json({ 
        error: "Description cannot be empty",
        code: "EMPTY_FIELD" 
      }, { status: 400 });
    }

    // Create new challenge
    const newChallenge = await db.insert(challenges)
      .values({
        name: sanitizedName,
        description: sanitizedDescription,
        total: total,
        reward: reward,
        createdAt: new Date().toISOString()
      })
      .returning();

    return NextResponse.json(newChallenge[0], { status: 201 });
  } catch (error) {
    console.error('POST error:', error);
    return NextResponse.json({ 
      error: 'Internal server error: ' + error 
    }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id || isNaN(parseInt(id))) {
      return NextResponse.json({ 
        error: "Valid ID is required",
        code: "INVALID_ID" 
      }, { status: 400 });
    }

    const requestBody = await request.json();
    const { name, description, total, reward } = requestBody;

    // Check if challenge exists
    const existingChallenge = await db.select()
      .from(challenges)
      .where(eq(challenges.id, parseInt(id)))
      .limit(1);

    if (existingChallenge.length === 0) {
      return NextResponse.json({ error: 'Challenge not found' }, { status: 404 });
    }

    // Prepare update data
    const updates: any = {
      updatedAt: new Date().toISOString()
    };

    // Validate and add fields if provided
    if (name !== undefined) {
      if (typeof name !== 'string') {
        return NextResponse.json({ 
          error: "Name must be a string",
          code: "INVALID_FIELD_TYPE" 
        }, { status: 400 });
      }
      const sanitizedName = name.trim();
      if (!sanitizedName) {
        return NextResponse.json({ 
          error: "Name cannot be empty",
          code: "EMPTY_FIELD" 
        }, { status: 400 });
      }
      updates.name = sanitizedName;
    }

    if (description !== undefined) {
      if (typeof description !== 'string') {
        return NextResponse.json({ 
          error: "Description must be a string",
          code: "INVALID_FIELD_TYPE" 
        }, { status: 400 });
      }
      const sanitizedDescription = description.trim();
      if (!sanitizedDescription) {
        return NextResponse.json({ 
          error: "Description cannot be empty",
          code: "EMPTY_FIELD" 
        }, { status: 400 });
      }
      updates.description = sanitizedDescription;
    }

    if (total !== undefined) {
      if (!Number.isInteger(total) || total <= 0) {
        return NextResponse.json({ 
          error: "Total must be a positive integer",
          code: "INVALID_FIELD_VALUE" 
        }, { status: 400 });
      }
      updates.total = total;
    }

    if (reward !== undefined) {
      if (!Number.isInteger(reward) || reward <= 0) {
        return NextResponse.json({ 
          error: "Reward must be a positive integer",
          code: "INVALID_FIELD_VALUE" 
        }, { status: 400 });
      }
      updates.reward = reward;
    }

    const updatedChallenge = await db.update(challenges)
      .set(updates)
      .where(eq(challenges.id, parseInt(id)))
      .returning();

    return NextResponse.json(updatedChallenge[0]);
  } catch (error) {
    console.error('PUT error:', error);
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

    // Check if challenge exists
    const existingChallenge = await db.select()
      .from(challenges)
      .where(eq(challenges.id, parseInt(id)))
      .limit(1);

    if (existingChallenge.length === 0) {
      return NextResponse.json({ error: 'Challenge not found' }, { status: 404 });
    }

    const deletedChallenge = await db.delete(challenges)
      .where(eq(challenges.id, parseInt(id)))
      .returning();

    return NextResponse.json({
      message: 'Challenge deleted successfully',
      deletedChallenge: deletedChallenge[0]
    });
  } catch (error) {
    console.error('DELETE error:', error);
    return NextResponse.json({ 
      error: 'Internal server error: ' + error 
    }, { status: 500 });
  }
}