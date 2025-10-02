import { db } from '@/db';
import { users } from '@/db/schema';

async function main() {
    const sampleUser = {
        name: 'Rahul',
        email: 'rahul@example.com',
        daysQuit: 21,
        currentStreak: 21,
        longestStreak: 21,
        moneySaved: 3150,
        cigarettesAvoided: 210,
        healthScore: 78,
        coinsEarned: 420,
        quitDate: '2024-12-01',
        createdAt: new Date().toISOString(),
    };

    await db.insert(users).values(sampleUser);
    
    console.log('✅ Users seeder completed successfully');
}

main().catch((error) => {
    console.error('❌ Seeder failed:', error);
});