import { db } from '@/db';
import { moodLogs } from '@/db/schema';

async function main() {
    const sampleMoodLogs = [
        {
            userId: 1,
            mood: 'anxious',
            intensity: 8,
            notes: 'First day without cigarettes. Really struggling with the urge to smoke, especially during my usual smoke breaks.',
            createdAt: new Date('2024-01-15T09:30:00').toISOString(),
        },
        {
            userId: 1,
            mood: 'angry',
            intensity: 7,
            notes: 'Got into an argument at work and really wanted to step outside for a smoke. Had to take deep breaths instead.',
            createdAt: new Date('2024-01-15T14:45:00').toISOString(),
        },
        {
            userId: 1,
            mood: 'stressed',
            intensity: 9,
            notes: 'Craving hit during coffee break. Almost gave in but reminded myself why I started this journey.',
            createdAt: new Date('2024-01-16T10:15:00').toISOString(),
        },
        {
            userId: 1,
            mood: 'sad',
            intensity: 6,
            notes: 'Feeling overwhelmed. Smoking used to be my way to cope with difficult emotions. Learning new ways is hard.',
            createdAt: new Date('2024-01-17T19:20:00').toISOString(),
        },
        {
            userId: 1,
            mood: 'anxious',
            intensity: 7,
            notes: 'Social gathering tonight. Everyone is smoking and I feel left out. Stayed strong though.',
            createdAt: new Date('2024-01-18T21:30:00').toISOString(),
        },
        {
            userId: 1,
            mood: 'happy',
            intensity: 5,
            notes: 'Made it through day 4! Feeling proud of my progress, even though it is still challenging.',
            createdAt: new Date('2024-01-19T16:00:00').toISOString(),
        },
        {
            userId: 1,
            mood: 'stressed',
            intensity: 8,
            notes: 'Work deadline stress made me want to smoke so badly. Used the breathing app instead.',
            createdAt: new Date('2024-01-20T13:45:00').toISOString(),
        },
        {
            userId: 1,
            mood: 'calm',
            intensity: 4,
            notes: 'Starting to notice I can focus better without cigarette breaks interrupting my workflow.',
            createdAt: new Date('2024-01-21T11:30:00').toISOString(),
        },
        {
            userId: 1,
            mood: 'happy',
            intensity: 6,
            notes: 'One week smoke-free! Treating myself to a nice dinner with the money I would have spent on cigarettes.',
            createdAt: new Date('2024-01-22T18:15:00').toISOString(),
        },
        {
            userId: 1,
            mood: 'anxious',
            intensity: 5,
            notes: 'Had a moment of weakness after a stressful phone call, but the urge passed quicker than before.',
            createdAt: new Date('2024-01-24T15:20:00').toISOString(),
        },
        {
            userId: 1,
            mood: 'calm',
            intensity: 3,
            notes: 'Woke up and didn not immediately think about cigarettes. Progress feels real now.',
            createdAt: new Date('2024-01-25T08:00:00').toISOString(),
        },
        {
            userId: 1,
            mood: 'happy',
            intensity: 7,
            notes: 'Friend commented that I smell better and my teeth look whiter. Really happy I did not give in!',
            createdAt: new Date('2024-01-26T12:30:00').toISOString(),
        },
        {
            userId: 1,
            mood: 'calm',
            intensity: 3,
            notes: 'Two weeks in and the constant cravings are becoming less frequent. Feeling more like myself.',
            createdAt: new Date('2024-01-29T14:00:00').toISOString(),
        },
        {
            userId: 1,
            mood: 'happy',
            intensity: 8,
            notes: 'Went for a run today and could breathe so much better! Motivation to keep going is stronger than ever.',
            createdAt: new Date('2024-01-31T17:45:00').toISOString(),
        },
        {
            userId: 1,
            mood: 'calm',
            intensity: 2,
            notes: 'Had coffee with a friend who smokes and barely thought about cigarettes. This new normal feels good.',
            createdAt: new Date('2024-02-02T10:20:00').toISOString(),
        }
    ];

    await db.insert(moodLogs).values(sampleMoodLogs);
    
    console.log('✅ Mood logs seeder completed successfully');
}

main().catch((error) => {
    console.error('❌ Seeder failed:', error);
});