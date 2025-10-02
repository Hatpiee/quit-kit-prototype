import { db } from '@/db';
import { quitPlanMilestones } from '@/db/schema';

async function main() {
    const sampleMilestones = [
        {
            userId: 1,
            weekNumber: 1,
            title: 'First Week Victory',
            description: 'Complete your first week smoke-free',
            status: 'completed',
            progressPercentage: 100,
            createdAt: new Date('2024-01-01').toISOString(),
        },
        {
            userId: 1,
            weekNumber: 2,
            title: 'Building Momentum',
            description: 'Establish healthy routines and habits',
            status: 'completed',
            progressPercentage: 100,
            createdAt: new Date('2024-01-08').toISOString(),
        },
        {
            userId: 1,
            weekNumber: 3,
            title: 'Overcoming Challenges',
            description: 'Navigate difficult situations without smoking',
            status: 'in_progress',
            progressPercentage: 71,
            createdAt: new Date('2024-01-15').toISOString(),
        },
        {
            userId: 1,
            weekNumber: 4,
            title: 'Strengthening Resolve',
            description: 'Build long-term commitment to quitting',
            status: 'locked',
            progressPercentage: 0,
            createdAt: new Date('2024-01-22').toISOString(),
        }
    ];

    await db.insert(quitPlanMilestones).values(sampleMilestones);
    
    console.log('✅ Quit plan milestones seeder completed successfully');
}

main().catch((error) => {
    console.error('❌ Seeder failed:', error);
});