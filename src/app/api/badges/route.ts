import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/db';
import { badges } from '@/db/schema';
import { eq, like, and, or, desc, asc } from 'drizzle-orm';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    // Single badge fetch
    if (id) {
      if (!id || isNaN(parseInt(id))) {
        return NextResponse.json({ 
          error: "Valid ID is required",
          code: "INVALID_ID" 
        }, { status: 400 });
      }

      const badge = await db.select()
        .from(badges)
        .where(eq(badges.id, parseInt(id)))
        .limit(1);

      if (badge.length === 0) {
        return NextResponse.json({ error: 'Badge not found' }, { status: 404 });
      }

      return NextResponse.json(badge[0]);
    }

    // List badges with pagination, search, and filtering
    const limit = Math.min(parseInt(searchParams.get('limit') || '10'), 100);
    const offset = parseInt(searchParams.get('offset') || '0');
    const search = searchParams.get('search');
    const sort = searchParams.get('sort') || 'createdAt';
    const order = searchParams.get('order') || 'desc';

    let query = db.select().from(badges);

    // Apply search filter
    if (search) {
      query = query.where(
        or(
          like(badges.name, `%${search}%`),
          like(badges.description, `%${search}%`),
          like(badges.unlockCriteria, `%${search}%`)
        )
      );
    }

    // Apply sorting
    const orderBy = order === 'asc' ? asc : desc;
    if (sort === 'name') {
      query = query.orderBy(orderBy(badges.name));
    } else if (sort === 'id') {
      query = query.orderBy(orderBy(badges.id));
    } else {
      query = query.orderBy(orderBy(badges.createdAt));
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
    const { name, icon, description, unlockCriteria } = requestBody;

    // Validate required fields
    if (!name || typeof name !== 'string') {
      return NextResponse.json({ 
        error: "Name is required and must be a string",
        code: "MISSING_NAME" 
      }, { status: 400 });
    }

    if (!icon || typeof icon !== 'string') {
      return NextResponse.json({ 
        error: "Icon is required and must be a string",
        code: "MISSING_ICON" 
      }, { status: 400 });
    }

    if (!description || typeof description !== 'string') {
      return NextResponse.json({ 
        error: "Description is required and must be a string",
        code: "MISSING_DESCRIPTION" 
      }, { status: 400 });
    }

    if (!unlockCriteria || typeof unlockCriteria !== 'string') {
      return NextResponse.json({ 
        error: "Unlock criteria is required and must be a string",
        code: "MISSING_UNLOCK_CRITERIA" 
      }, { status: 400 });
    }

    // Sanitize inputs
    const sanitizedName = name.trim();
    const sanitizedIcon = icon.trim();
    const sanitizedDescription = description.trim();
    const sanitizedUnlockCriteria = unlockCriteria.trim();

    // Validate sanitized inputs are not empty
    if (!sanitizedName) {
      return NextResponse.json({ 
        error: "Name cannot be empty",
        code: "EMPTY_NAME" 
      }, { status: 400 });
    }

    if (!sanitizedIcon) {
      return NextResponse.json({ 
        error: "Icon cannot be empty",
        code: "EMPTY_ICON" 
      }, { status: 400 });
    }

    if (!sanitizedDescription) {
      return NextResponse.json({ 
        error: "Description cannot be empty",
        code: "EMPTY_DESCRIPTION" 
      }, { status: 400 });
    }

    if (!sanitizedUnlockCriteria) {
      return NextResponse.json({ 
        error: "Unlock criteria cannot be empty",
        code: "EMPTY_UNLOCK_CRITERIA" 
      }, { status: 400 });
    }

    // Create badge
    const newBadge = await db.insert(badges)
      .values({
        name: sanitizedName,
        icon: sanitizedIcon,
        description: sanitizedDescription,
        unlockCriteria: sanitizedUnlockCriteria,
        createdAt: new Date().toISOString()
      })
      .returning();

    return NextResponse.json(newBadge[0], { status: 201 });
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
    const { name, icon, description, unlockCriteria } = requestBody;

    // Check if badge exists
    const existingBadge = await db.select()
      .from(badges)
      .where(eq(badges.id, parseInt(id)))
      .limit(1);

    if (existingBadge.length === 0) {
      return NextResponse.json({ error: 'Badge not found' }, { status: 404 });
    }

    // Build update object with only provided fields
    const updates: any = {
      updatedAt: new Date().toISOString()
    };

    if (name !== undefined) {
      if (typeof name !== 'string') {
        return NextResponse.json({ 
          error: "Name must be a string",
          code: "INVALID_NAME" 
        }, { status: 400 });
      }
      const sanitizedName = name.trim();
      if (!sanitizedName) {
        return NextResponse.json({ 
          error: "Name cannot be empty",
          code: "EMPTY_NAME" 
        }, { status: 400 });
      }
      updates.name = sanitizedName;
    }

    if (icon !== undefined) {
      if (typeof icon !== 'string') {
        return NextResponse.json({ 
          error: "Icon must be a string",
          code: "INVALID_ICON" 
        }, { status: 400 });
      }
      const sanitizedIcon = icon.trim();
      if (!sanitizedIcon) {
        return NextResponse.json({ 
          error: "Icon cannot be empty",
          code: "EMPTY_ICON" 
        }, { status: 400 });
      }
      updates.icon = sanitizedIcon;
    }

    if (description !== undefined) {
      if (typeof description !== 'string') {
        return NextResponse.json({ 
          error: "Description must be a string",
          code: "INVALID_DESCRIPTION" 
        }, { status: 400 });
      }
      const sanitizedDescription = description.trim();
      if (!sanitizedDescription) {
        return NextResponse.json({ 
          error: "Description cannot be empty",
          code: "EMPTY_DESCRIPTION" 
        }, { status: 400 });
      }
      updates.description = sanitizedDescription;
    }

    if (unlockCriteria !== undefined) {
      if (typeof unlockCriteria !== 'string') {
        return NextResponse.json({ 
          error: "Unlock criteria must be a string",
          code: "INVALID_UNLOCK_CRITERIA" 
        }, { status: 400 });
      }
      const sanitizedUnlockCriteria = unlockCriteria.trim();
      if (!sanitizedUnlockCriteria) {
        return NextResponse.json({ 
          error: "Unlock criteria cannot be empty",
          code: "EMPTY_UNLOCK_CRITERIA" 
        }, { status: 400 });
      }
      updates.unlockCriteria = sanitizedUnlockCriteria;
    }

    const updatedBadge = await db.update(badges)
      .set(updates)
      .where(eq(badges.id, parseInt(id)))
      .returning();

    return NextResponse.json(updatedBadge[0]);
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

    // Check if badge exists
    const existingBadge = await db.select()
      .from(badges)
      .where(eq(badges.id, parseInt(id)))
      .limit(1);

    if (existingBadge.length === 0) {
      return NextResponse.json({ error: 'Badge not found' }, { status: 404 });
    }

    const deletedBadge = await db.delete(badges)
      .where(eq(badges.id, parseInt(id)))
      .returning();

    return NextResponse.json({
      message: 'Badge deleted successfully',
      badge: deletedBadge[0]
    });
  } catch (error) {
    console.error('DELETE error:', error);
    return NextResponse.json({ 
      error: 'Internal server error: ' + error 
    }, { status: 500 });
  }
}