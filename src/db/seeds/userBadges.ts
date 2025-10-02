import { db } from '@/db';
import { userBadges } from '@/db/schema';

async function main() {
    const sampleUserBadges = [
        {
            userId: 1,
            badgeId: 1,
            unlockedAt: new Date('2024-11-15T10:30:00Z').toISOString(),
            createdAt: new Date('2024-11-15T10:30:00Z').toISOString(),
        },
        {
            userId: 1,
            badgeId: 2,
            unlockedAt: new Date('2024-11-18T14:45:00Z').toISOString(),
            createdAt: new Date('2024-11-18T14:45:00Z').toISOString(),
        },
        {
            userId: 1,
            badgeId: 3,
            unlockedAt: new Date('2024-11-22T09:15:00Z').toISOString(),
            createdAt: new Date('2024-11-22T09:15:00Z').toISOString(),
        },
        {
            userId: 1,
            badgeId: 4,
            unlockedAt: new Date('2024-11-25T16:20:00Z').toISOString(),
            createdAt: new Date('2024-11-25T16:20:00Z').toISOString(),
        }
    ];

    await db.insert(userBadges).values(sampleUserBadges);
    
    console.log('✅ User badges seeder completed successfully');
}

main().catch((error) => {
    console.error('❌ Seeder failed:', error);
});