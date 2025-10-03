import { db } from '@/db';
import { products } from '@/db/schema';

async function main() {
    const sampleProducts = [
        {
            name: 'Herbal Inhaler',
            description: 'Natural herbal inhaler designed to satisfy oral fixation habits during your quit journey. Made with organic peppermint, eucalyptus, and lavender to provide a refreshing alternative when cravings hit.',
            price: 299,
            category: 'single',
            imageUrl: 'https://images.unsplash.com/photo-1559181567-c3190ca9959b?w=400&h=400&fit=crop',
            stock: 25,
            tags: ['herbal', 'oral-fixation', 'natural', 'portable', 'craving-relief'],
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
        },
        {
            name: 'Stress Relief Tea',
            description: 'Calming herbal tea blend featuring chamomile, passionflower, and lemon balm. Perfect for managing stress and anxiety during your smoke-free journey. Caffeine-free and naturally soothing.',
            price: 199,
            category: 'single',
            imageUrl: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=400&h=400&fit=crop',
            stock: 50,
            tags: ['herbal', 'stress-relief', 'anxiety', 'natural', 'caffeine-free'],
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
        },
        {
            name: 'Nicotine Patches',
            description: 'Medical-grade nicotine patches for gradual nicotine reduction. Helps manage withdrawal symptoms while you build new habits. Available in multiple strengths for personalized quit plan.',
            price: 499,
            category: 'single',
            imageUrl: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&h=400&fit=crop',
            stock: 15,
            tags: ['nicotine-replacement', 'withdrawal', 'medical', 'gradual-reduction'],
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
        },
        {
            name: 'Meditation Guide',
            description: 'Comprehensive mindfulness and meditation guide specifically designed for your quit smoking journey. Includes breathing exercises, stress management techniques, and daily practices to build mental resilience.',
            price: 99,
            category: 'single',
            imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=400&fit=crop',
            stock: 100,
            tags: ['meditation', 'mindfulness', 'mental-health', 'guide', 'stress-management'],
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
        },
        {
            name: 'Starter Pack',
            description: 'Complete beginner kit including Herbal Inhaler, Stress Relief Tea, and Meditation Guide. Everything you need to begin your smoke-free journey with confidence and support.',
            price: 899,
            category: 'bundle',
            imageUrl: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop',
            stock: 10,
            tags: ['starter-kit', 'bundle', 'beginner', 'complete-support', 'value-pack'],
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
        },
        {
            name: 'Stress Relief Pack',
            description: 'Focused stress management bundle featuring Stress Relief Tea, therapeutic stress ball, and guided meditation resources. Ideal for managing anxiety and tension during your quit process.',
            price: 699,
            category: 'bundle',
            imageUrl: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=400&fit=crop',
            stock: 8,
            tags: ['stress-relief', 'bundle', 'anxiety-management', 'therapeutic', 'wellness'],
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
        },
        {
            name: 'Herbal Wellness Pack',
            description: 'Premium comprehensive bundle including Herbal Inhaler, Nicotine Patches, Stress Relief Tea, and Meditation Guide. The ultimate support system for your complete smoke-free transformation.',
            price: 1299,
            category: 'bundle',
            imageUrl: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=400&fit=crop',
            stock: 5,
            tags: ['premium', 'bundle', 'complete-kit', 'herbal-wellness', 'transformation'],
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
        }
    ];

    await db.insert(products).values(sampleProducts);
    
    console.log('✅ Products seeder completed successfully');
}

main().catch((error) => {
    console.error('❌ Seeder failed:', error);
});