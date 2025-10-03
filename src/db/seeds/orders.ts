import { db } from '@/db';
import { orders } from '@/db/schema';

async function main() {
    const sampleOrders = [
        {
            userId: 1,
            productId: 7, // Quit Smoking Starter Pack (bundle)
            quantity: 1,
            totalPrice: 4999,
            status: 'completed',
            createdAt: new Date('2024-11-01T09:15:00Z').toISOString(),
        },
        {
            userId: 1,
            productId: 3, // Stress Relief Tea
            quantity: 2,
            totalPrice: 3998,
            status: 'completed',
            createdAt: new Date('2024-11-08T14:30:00Z').toISOString(),
        },
        {
            userId: 1,
            productId: 1, // Nicotine Gum 4mg
            quantity: 1,
            totalPrice: 1299,
            status: 'completed',
            createdAt: new Date('2024-11-15T11:45:00Z').toISOString(),
        },
        {
            userId: 1,
            productId: 4, // Herbal Inhaler
            quantity: 1,
            totalPrice: 899,
            status: 'completed',
            createdAt: new Date('2024-11-22T16:20:00Z').toISOString(),
        },
        {
            userId: 1,
            productId: 2, // Nicotine Patches 21mg
            quantity: 1,
            totalPrice: 2499,
            status: 'cancelled',
            createdAt: new Date('2024-11-28T10:10:00Z').toISOString(),
        },
        {
            userId: 1,
            productId: 5, // Mindfulness Journal
            quantity: 1,
            totalPrice: 1599,
            status: 'completed',
            createdAt: new Date('2024-12-05T13:25:00Z').toISOString(),
        },
        {
            userId: 1,
            productId: 3, // Stress Relief Tea (reorder)
            quantity: 1,
            totalPrice: 1999,
            status: 'pending',
            createdAt: new Date('2024-12-18T08:40:00Z').toISOString(),
        },
        {
            userId: 1,
            productId: 4, // Herbal Inhaler (replacement)
            quantity: 2,
            totalPrice: 1798,
            status: 'pending',
            createdAt: new Date('2024-12-22T15:55:00Z').toISOString(),
        }
    ];

    await db.insert(orders).values(sampleOrders);
    
    console.log('✅ Orders seeder completed successfully');
}

main().catch((error) => {
    console.error('❌ Seeder failed:', error);
});