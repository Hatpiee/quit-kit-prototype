import { db } from '@/db';
import { challenges } from '@/db/schema';

async function main() {
    const sampleChallenges = [
        {
            name: 'Morning Champion',
            description: 'Start your day without reaching for a cigarette',
            total: 7,
            reward: 50,
            createdAt: new Date('2024-01-15').toISOString(),
        },
        {
            name: 'Social Butterfly',
            description: 'Attend social events without smoking',
            total: 3,
            reward: 30,
            createdAt: new Date('2024-01-20').toISOString(),
        },
        {
            name: 'Kit Master',
            description: 'Use your quit kit tools effectively',
            total: 5,
            reward: 75,
            createdAt: new Date('2024-01-25').toISOString(),
        }
    ];

    await db.insert(challenges).values(sampleChallenges);
    
    console.log('✅ Challenges seeder completed successfully');
}

main().catch((error) => {
    console.error('❌ Seeder failed:', error);
});