import { db } from '@/db';
import { userChallenges } from '@/db/schema';

async function main() {
    const sampleUserChallenges = [
        {
            userId: 1,
            challengeId: 1,
            progress: 5,
            completed: 0,
            completedAt: null,
            createdAt: new Date('2024-01-15').toISOString(),
        },
        {
            userId: 1,
            challengeId: 2,
            progress: 1,
            completed: 0,
            completedAt: null,
            createdAt: new Date('2024-01-16').toISOString(),
        },
        {
            userId: 1,
            challengeId: 3,
            progress: 3,
            completed: 0,
            completedAt: null,
            createdAt: new Date('2024-01-17').toISOString(),
        }
    ];

    await db.insert(userChallenges).values(sampleUserChallenges);
    
    console.log('✅ User challenges seeder completed successfully');
}

main().catch((error) => {
    console.error('❌ Seeder failed:', error);
});