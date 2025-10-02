import { db } from '@/db';
import { cravings } from '@/db/schema';

async function main() {
    const today = new Date();
    const morningTime = new Date(today.getFullYear(), today.getMonth(), today.getDate(), 8, 30);
    const afternoonTime = new Date(today.getFullYear(), today.getMonth(), today.getDate(), 14, 15);
    const eveningTime = new Date(today.getFullYear(), today.getMonth(), today.getDate(), 19, 45);
    
    const sampleCravings = [
        {
            userId: 1,
            loggedAt: morningTime.toISOString(),
            intensity: 7,
            notes: 'Strong morning craving after coffee',
            createdAt: morningTime.toISOString(),
        },
        {
            userId: 1,
            loggedAt: afternoonTime.toISOString(),
            intensity: 5,
            notes: 'Mild craving during work break',
            createdAt: afternoonTime.toISOString(),
        },
        {
            userId: 1,
            loggedAt: eveningTime.toISOString(),
            intensity: 8,
            notes: 'Social setting triggered strong urge',
            createdAt: eveningTime.toISOString(),
        }
    ];

    await db.insert(cravings).values(sampleCravings);
    
    console.log('✅ Cravings seeder completed successfully');
}

main().catch((error) => {
    console.error('❌ Seeder failed:', error);
});