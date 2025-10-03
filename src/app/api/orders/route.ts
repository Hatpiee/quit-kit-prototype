import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/db';
import { orders, users, products } from '@/db/schema';
import { eq, and, desc } from 'drizzle-orm';
import { getCurrentUser } from '@/lib/auth';

export async function GET(request: NextRequest) {
  try {
    const user = await getCurrentUser(request);
    if (!user) {
      return NextResponse.json({ error: 'Authentication required' }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const limit = Math.min(parseInt(searchParams.get('limit') || '10'), 100);
    const offset = parseInt(searchParams.get('offset') || '0');
    const userIdParam = searchParams.get('userId');

    let whereCondition;
    
    if (userIdParam) {
      const targetUserId = parseInt(userIdParam);
      if (isNaN(targetUserId)) {
        return NextResponse.json({ 
          error: "Valid user ID is required",
          code: "INVALID_USER_ID" 
        }, { status: 400 });
      }
      whereCondition = and(eq(orders.userId, targetUserId));
    } else {
      whereCondition = eq(orders.userId, user.id);
    }

    const results = await db.select({
      id: orders.id,
      userId: orders.userId,
      productId: orders.productId,
      quantity: orders.quantity,
      totalPrice: orders.totalPrice,
      status: orders.status,
      createdAt: orders.createdAt,
      product: {
        id: products.id,
        name: products.name,
        description: products.description,
        price: products.price,
        category: products.category,
        imageUrl: products.imageUrl,
        stock: products.stock,
        tags: products.tags
      }
    })
    .from(orders)
    .innerJoin(products, eq(orders.productId, products.id))
    .where(whereCondition)
    .orderBy(desc(orders.createdAt))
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
    const { userId, productId, quantity, totalPrice, status } = requestBody;

    // Security check: reject if userId provided in body
    if ('userId' in requestBody || 'user_id' in requestBody) {
      return NextResponse.json({ 
        error: "User ID cannot be provided in request body",
        code: "USER_ID_NOT_ALLOWED" 
      }, { status: 400 });
    }

    // Validate required fields
    if (!productId) {
      return NextResponse.json({ 
        error: "Product ID is required",
        code: "MISSING_PRODUCT_ID" 
      }, { status: 400 });
    }

    if (!quantity) {
      return NextResponse.json({ 
        error: "Quantity is required",
        code: "MISSING_QUANTITY" 
      }, { status: 400 });
    }

    if (!totalPrice) {
      return NextResponse.json({ 
        error: "Total price is required",
        code: "MISSING_TOTAL_PRICE" 
      }, { status: 400 });
    }

    if (!status) {
      return NextResponse.json({ 
        error: "Status is required",
        code: "MISSING_STATUS" 
      }, { status: 400 });
    }

    // Validate field formats and values
    const parsedProductId = parseInt(productId);
    if (isNaN(parsedProductId)) {
      return NextResponse.json({ 
        error: "Product ID must be a valid integer",
        code: "INVALID_PRODUCT_ID" 
      }, { status: 400 });
    }

    const parsedQuantity = parseInt(quantity);
    if (isNaN(parsedQuantity) || parsedQuantity <= 0) {
      return NextResponse.json({ 
        error: "Quantity must be a positive integer",
        code: "INVALID_QUANTITY" 
      }, { status: 400 });
    }

    const parsedTotalPrice = parseInt(totalPrice);
    if (isNaN(parsedTotalPrice) || parsedTotalPrice <= 0) {
      return NextResponse.json({ 
        error: "Total price must be a positive integer",
        code: "INVALID_TOTAL_PRICE" 
      }, { status: 400 });
    }

    // Validate status value
    const validStatuses = ["pending", "completed", "cancelled"];
    if (!validStatuses.includes(status)) {
      return NextResponse.json({ 
        error: "Status must be one of: pending, completed, cancelled",
        code: "INVALID_STATUS" 
      }, { status: 400 });
    }

    // Validate productId exists in products table
    const existingProduct = await db.select()
      .from(products)
      .where(eq(products.id, parsedProductId))
      .limit(1);

    if (existingProduct.length === 0) {
      return NextResponse.json({ 
        error: "Product not found",
        code: "PRODUCT_NOT_FOUND" 
      }, { status: 404 });
    }

    // Create new order with user ID from session
    const newOrder = await db.insert(orders)
      .values({
        userId: user.id,
        productId: parsedProductId,
        quantity: parsedQuantity,
        totalPrice: parsedTotalPrice,
        status: status,
        createdAt: new Date().toISOString()
      })
      .returning();

    return NextResponse.json(newOrder[0], { status: 201 });
  } catch (error) {
    console.error('POST error:', error);
    return NextResponse.json({ 
      error: 'Internal server error: ' + error 
    }, { status: 500 });
  }
}