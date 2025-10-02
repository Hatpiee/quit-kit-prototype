import { db } from '@/db';
import { healthMetrics } from '@/db/schema';

async function main() {
    const sampleHealthMetrics = [
        {
            userId: 1,
            lungCapacity: 15,
            coReduction: 42,
            circulation: 28,
            tasteSmell: 65,
            updatedAt: new Date().toISOString(),
        }
    ];

    await db.insert(healthMetrics).values(sampleHealthMetrics);
    
    console.log('✅ Health metrics seeder completed successfully');
}

main().catch((error) => {
    console.error('❌ Seeder failed:', error);
});