import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/db';
import { products } from '@/db/schema';
import { eq, like, and, or, desc, asc } from 'drizzle-orm';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    // Single product by ID
    if (id) {
      if (!id || isNaN(parseInt(id))) {
        return NextResponse.json({ 
          error: "Valid ID is required",
          code: "INVALID_ID" 
        }, { status: 400 });
      }

      const product = await db.select()
        .from(products)
        .where(eq(products.id, parseInt(id)))
        .limit(1);

      if (product.length === 0) {
        return NextResponse.json({ 
          error: 'Product not found',
          code: 'PRODUCT_NOT_FOUND' 
        }, { status: 404 });
      }

      return NextResponse.json(product[0]);
    }

    // List products with pagination, search, and filtering
    const limit = Math.min(parseInt(searchParams.get('limit') || '10'), 100);
    const offset = parseInt(searchParams.get('offset') || '0');
    const search = searchParams.get('search');
    const category = searchParams.get('category');
    const sort = searchParams.get('sort') || 'createdAt';
    const order = searchParams.get('order') || 'desc';

    let query = db.select().from(products);
    
    const conditions = [];
    
    if (search) {
      conditions.push(
        or(
          like(products.name, `%${search}%`),
          like(products.description, `%${search}%`)
        )
      );
    }

    if (category) {
      conditions.push(eq(products.category, category));
    }

    if (conditions.length > 0) {
      query = query.where(and(...conditions));
    }

    // Add sorting
    const sortColumn = sort === 'name' ? products.name :
                      sort === 'price' ? products.price :
                      sort === 'category' ? products.category :
                      sort === 'stock' ? products.stock :
                      sort === 'updatedAt' ? products.updatedAt :
                      products.createdAt;

    if (order === 'asc') {
      query = query.orderBy(asc(sortColumn));
    } else {
      query = query.orderBy(desc(sortColumn));
    }

    const results = await query.limit(limit).offset(offset);

    return NextResponse.json(results);
  } catch (error) {
    console.error('GET error:', error);
    return NextResponse.json({ 
      error: 'Internal server error: ' + error,
      code: 'INTERNAL_ERROR' 
    }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const requestBody = await request.json();
    const { name, description, price, category, imageUrl, stock, tags } = requestBody;

    // Validate required fields
    if (!name || typeof name !== 'string' || name.trim().length === 0) {
      return NextResponse.json({ 
        error: "Name is required and must be a non-empty string",
        code: "INVALID_NAME" 
      }, { status: 400 });
    }

    if (!description || typeof description !== 'string' || description.trim().length === 0) {
      return NextResponse.json({ 
        error: "Description is required and must be a non-empty string",
        code: "INVALID_DESCRIPTION" 
      }, { status: 400 });
    }

    if (!price || typeof price !== 'number' || price <= 0) {
      return NextResponse.json({ 
        error: "Price is required and must be a positive number",
        code: "INVALID_PRICE" 
      }, { status: 400 });
    }

    if (!category || (category !== 'single' && category !== 'bundle')) {
      return NextResponse.json({ 
        error: "Category is required and must be 'single' or 'bundle'",
        code: "INVALID_CATEGORY" 
      }, { status: 400 });
    }

    if (!imageUrl || typeof imageUrl !== 'string' || imageUrl.trim().length === 0) {
      return NextResponse.json({ 
        error: "Image URL is required and must be a non-empty string",
        code: "INVALID_IMAGE_URL" 
      }, { status: 400 });
    }

    if (stock === undefined || stock === null || typeof stock !== 'number' || stock < 0) {
      return NextResponse.json({ 
        error: "Stock is required and must be a non-negative number",
        code: "INVALID_STOCK" 
      }, { status: 400 });
    }

    // Validate tags if provided
    if (tags !== undefined && tags !== null && !Array.isArray(tags)) {
      return NextResponse.json({ 
        error: "Tags must be an array if provided",
        code: "INVALID_TAGS" 
      }, { status: 400 });
    }

    const now = new Date().toISOString();
    
    const newProduct = await db.insert(products)
      .values({
        name: name.trim(),
        description: description.trim(),
        price: parseInt(price),
        category,
        imageUrl: imageUrl.trim(),
        stock: parseInt(stock),
        tags: tags || [],
        createdAt: now,
        updatedAt: now
      })
      .returning();

    return NextResponse.json(newProduct[0], { status: 201 });
  } catch (error) {
    console.error('POST error:', error);
    return NextResponse.json({ 
      error: 'Internal server error: ' + error,
      code: 'INTERNAL_ERROR' 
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
    const { name, description, price, category, imageUrl, stock, tags } = requestBody;

    // Check if product exists
    const existingProduct = await db.select()
      .from(products)
      .where(eq(products.id, parseInt(id)))
      .limit(1);

    if (existingProduct.length === 0) {
      return NextResponse.json({ 
        error: 'Product not found',
        code: 'PRODUCT_NOT_FOUND' 
      }, { status: 404 });
    }

    const updates: any = {
      updatedAt: new Date().toISOString()
    };

    // Validate and set fields only if provided
    if (name !== undefined) {
      if (typeof name !== 'string' || name.trim().length === 0) {
        return NextResponse.json({ 
          error: "Name must be a non-empty string if provided",
          code: "INVALID_NAME" 
        }, { status: 400 });
      }
      updates.name = name.trim();
    }

    if (description !== undefined) {
      if (typeof description !== 'string' || description.trim().length === 0) {
        return NextResponse.json({ 
          error: "Description must be a non-empty string if provided",
          code: "INVALID_DESCRIPTION" 
        }, { status: 400 });
      }
      updates.description = description.trim();
    }

    if (price !== undefined) {
      if (typeof price !== 'number' || price <= 0) {
        return NextResponse.json({ 
          error: "Price must be a positive number if provided",
          code: "INVALID_PRICE" 
        }, { status: 400 });
      }
      updates.price = parseInt(price);
    }

    if (category !== undefined) {
      if (category !== 'single' && category !== 'bundle') {
        return NextResponse.json({ 
          error: "Category must be 'single' or 'bundle' if provided",
          code: "INVALID_CATEGORY" 
        }, { status: 400 });
      }
      updates.category = category;
    }

    if (imageUrl !== undefined) {
      if (typeof imageUrl !== 'string' || imageUrl.trim().length === 0) {
        return NextResponse.json({ 
          error: "Image URL must be a non-empty string if provided",
          code: "INVALID_IMAGE_URL" 
        }, { status: 400 });
      }
      updates.imageUrl = imageUrl.trim();
    }

    if (stock !== undefined) {
      if (typeof stock !== 'number' || stock < 0) {
        return NextResponse.json({ 
          error: "Stock must be a non-negative number if provided",
          code: "INVALID_STOCK" 
        }, { status: 400 });
      }
      updates.stock = parseInt(stock);
    }

    if (tags !== undefined) {
      if (tags !== null && !Array.isArray(tags)) {
        return NextResponse.json({ 
          error: "Tags must be an array if provided",
          code: "INVALID_TAGS" 
        }, { status: 400 });
      }
      updates.tags = tags;
    }

    const updatedProduct = await db.update(products)
      .set(updates)
      .where(eq(products.id, parseInt(id)))
      .returning();

    return NextResponse.json(updatedProduct[0]);
  } catch (error) {
    console.error('PUT error:', error);
    return NextResponse.json({ 
      error: 'Internal server error: ' + error,
      code: 'INTERNAL_ERROR' 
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

    // Check if product exists
    const existingProduct = await db.select()
      .from(products)
      .where(eq(products.id, parseInt(id)))
      .limit(1);

    if (existingProduct.length === 0) {
      return NextResponse.json({ 
        error: 'Product not found',
        code: 'PRODUCT_NOT_FOUND' 
      }, { status: 404 });
    }

    const deletedProduct = await db.delete(products)
      .where(eq(products.id, parseInt(id)))
      .returning();

    return NextResponse.json({ 
      message: 'Product deleted successfully',
      product: deletedProduct[0]
    });
  } catch (error) {
    console.error('DELETE error:', error);
    return NextResponse.json({ 
      error: 'Internal server error: ' + error,
      code: 'INTERNAL_ERROR' 
    }, { status: 500 });
  }
}