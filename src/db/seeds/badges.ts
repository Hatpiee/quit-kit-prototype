import { db } from '@/db';
import { badges } from '@/db/schema';

async function main() {
    const sampleBadges = [
        {
            name: 'First Day',
            icon: '🎯',
            description: 'Completed your first day smoke-free',
            unlockCriteria: 'Complete 1 day without smoking',
            createdAt: new Date('2024-01-01').toISOString(),
        },
        {
            name: 'Week Warrior',
            icon: '⚡',
            description: 'One week of freedom from cigarettes',
            unlockCriteria: 'Complete 7 days without smoking',
            createdAt: new Date('2024-01-01').toISOString(),
        },
        {
            name: 'Money Saver',
            icon: '💰',
            description: 'Saved significant money by not smoking',
            unlockCriteria: 'Save over $1000 by not smoking',
            createdAt: new Date('2024-01-01').toISOString(),
        },
        {
            name: '21 Day Hero',
            icon: '🏆',
            description: '21 days of smoke-free living',
            unlockCriteria: 'Complete 21 days without smoking',
            createdAt: new Date('2024-01-01').toISOString(),
        },
        {
            name: '30 Days Strong',
            icon: '💪',
            description: 'One month of healthy choices',
            unlockCriteria: 'Complete 30 days without smoking',
            createdAt: new Date('2024-01-01').toISOString(),
        },
        {
            name: '100 Days Legend',
            icon: '👑',
            description: '100 days of smoke-free excellence',
            unlockCriteria: 'Complete 100 days without smoking',
            createdAt: new Date('2024-01-01').toISOString(),
        }
    ];

    await db.insert(badges).values(sampleBadges);
    
    console.log('✅ Badges seeder completed successfully');
}

main().catch((error) => {
    console.error('❌ Seeder failed:', error);
});