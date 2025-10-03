"use client";

import { useMemo, memo } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Gift, 
  Zap, 
  Tag,
  Dumbbell,
  Coffee,
  Leaf,
  Book,
  Sparkles,
  ShoppingBag,
  TrendingUp
} from "lucide-react";
import Link from "next/link";

interface IconComponent {
  className?: string;
}

interface Reward {
  id: number;
  name: string;
  partner: string;
  category: string;
  icon: React.ComponentType<IconComponent>;
  discount: string;
  coins: number;
  value: string;
  image: string;
}

interface Redemption {
  name: string;
  coins: number;
  date: string;
}

// Memoized reward card component
const RewardCard = memo(({ reward, userCoins }: { reward: Reward; userCoins: number }) => {
  const Icon = reward.icon;
  const canAfford = userCoins >= reward.coins;
  
  return (
    <Card 
      className={`hover:border-primary transition-all ${
        !canAfford ? 'opacity-60' : ''
      }`}
    >
      <div className="relative h-48 overflow-hidden rounded-t-lg">
        <img 
          src={reward.image} 
          alt={reward.name}
          className="w-full h-full object-cover"
          loading="lazy"
        />
        <Badge className="absolute top-3 right-3 bg-amber-500 text-white">
          <Zap className="h-3 w-3 mr-1" />
          {reward.coins} coins
        </Badge>
      </div>
      
      <CardHeader>
        <div className="flex items-start gap-2">
          <Icon className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
          <div className="flex-1">
            <CardTitle className="text-lg">{reward.name}</CardTitle>
            <CardDescription className="mt-1">{reward.partner}</CardDescription>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-3">
        <div className="flex items-center justify-between text-sm">
          <Badge variant="secondary">{reward.category}</Badge>
          <span className="font-bold text-green-600">{reward.value}</span>
        </div>
        
        <div className="p-3 bg-primary/5 rounded-lg">
          <div className="flex items-center gap-2">
            <Tag className="h-4 w-4 text-primary" />
            <span className="font-medium text-sm">{reward.discount}</span>
          </div>
        </div>

        <Button 
          className="w-full" 
          disabled={!canAfford}
        >
          {canAfford ? 'Redeem Now' : `Need ${reward.coins - userCoins} more coins`}
        </Button>
      </CardContent>
    </Card>
  );
});
RewardCard.displayName = "RewardCard";

// Memoized redemption card
const RedemptionCard = memo(({ redemption }: { redemption: Redemption }) => (
  <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
    <div className="flex items-center gap-3">
      <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
        <Gift className="h-5 w-5 text-primary" />
      </div>
      <div>
        <p className="font-medium">{redemption.name}</p>
        <p className="text-sm text-muted-foreground">{redemption.date}</p>
      </div>
    </div>
    <Badge variant="outline" className="flex items-center gap-1">
      <Zap className="h-3 w-3" />
      {redemption.coins} coins
    </Badge>
  </div>
));
RedemptionCard.displayName = "RedemptionCard";

export default function RewardsPage() {
  const userCoins = 420;

  // Memoize all static data
  const rewards = useMemo(() => [
    {
      id: 1,
      name: "CureFit Gym Membership",
      partner: "CureFit",
      category: "Fitness",
      icon: Dumbbell,
      discount: "20% off 3-month plan",
      coins: 150,
      value: "₹800 saved",
      image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&h=300&fit=crop",
    },
    {
      id: 2,
      name: "Organic India Herbal Teas",
      partner: "Organic India",
      category: "Wellness",
      icon: Coffee,
      discount: "₹500 voucher",
      coins: 100,
      value: "₹500 worth",
      image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400&h=300&fit=crop",
    },
    {
      id: 3,
      name: "Yoga Studio Membership",
      partner: "The Yoga Institute",
      category: "Fitness",
      icon: Leaf,
      discount: "1 month free",
      coins: 200,
      value: "₹1,500 worth",
      image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&h=300&fit=crop",
    },
    {
      id: 4,
      name: "Mindfulness App Subscription",
      partner: "Calm & Headspace",
      category: "Mental Wellness",
      icon: Sparkles,
      discount: "3 months premium",
      coins: 180,
      value: "₹1,200 worth",
      image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=400&h=300&fit=crop",
    },
    {
      id: 5,
      name: "Health Books Bundle",
      partner: "Amazon",
      category: "Education",
      icon: Book,
      discount: "₹300 book voucher",
      coins: 80,
      value: "₹300 worth",
      image: "https://images.unsplash.com/photo-1524578271613-d550eacf6090?w=400&h=300&fit=crop",
    },
    {
      id: 6,
      name: "Premium Herbal Inhalers",
      partner: "Smart Quit Kit",
      category: "Quit Tools",
      icon: Leaf,
      discount: "Extra kit items",
      coins: 120,
      value: "₹600 worth",
      image: "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?w=400&h=300&fit=crop",
    },
    {
      id: 7,
      name: "Healthy Meal Plan",
      partner: "FreshMenu",
      category: "Nutrition",
      icon: Coffee,
      discount: "₹1,000 off",
      coins: 250,
      value: "₹1,000 worth",
      image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop",
    },
    {
      id: 8,
      name: "Fitness Tracker Watch",
      partner: "Mi & Fitbit",
      category: "Fitness",
      icon: TrendingUp,
      discount: "25% discount",
      coins: 300,
      value: "₹1,500 saved",
      image: "https://images.unsplash.com/photo-1557935728-e6d1eaabe558?w=400&h=300&fit=crop",
    },
  ], []);

  const categories = useMemo(() => ["All", "Fitness", "Wellness", "Mental Wellness", "Education", "Quit Tools", "Nutrition"], []);

  const recentRedemptions = useMemo(() => [
    { name: "Organic India Tea Voucher", coins: 100, date: "2 days ago" },
    { name: "Gym Membership Discount", coins: 150, date: "5 days ago" },
    { name: "Book Voucher", coins: 80, date: "1 week ago" },
  ], []);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-br from-primary/10 to-accent/10">
          <div className="container mx-auto px-4 text-center space-y-6">
            <Badge className="bg-primary/20 text-primary hover:bg-primary/30">
              Rewards Marketplace
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold">
              Turn Your Progress into Rewards
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Earn coins by staying smoke-free and redeem them for exclusive wellness products, gym memberships, and more.
            </p>
            <div className="flex items-center justify-center gap-6 pt-4">
              <div className="text-center">
                <div className="text-4xl font-bold text-primary">{userCoins}</div>
                <div className="text-sm text-muted-foreground">Your Coins</div>
              </div>
            </div>
          </div>
        </section>

        {/* How to Earn */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Gift className="h-5 w-5 text-primary" />
              How to Earn Coins
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-4 gap-4">
              <div className="text-center p-4 bg-muted rounded-lg">
                <p className="text-3xl font-bold text-primary">+10</p>
                <p className="text-sm text-muted-foreground mt-2">Daily Login</p>
              </div>
              <div className="text-center p-4 bg-muted rounded-lg">
                <p className="text-3xl font-bold text-primary">+50</p>
                <p className="text-sm text-muted-foreground mt-2">Complete Challenge</p>
              </div>
              <div className="text-center p-4 bg-muted rounded-lg">
                <p className="text-3xl font-bold text-primary">+20</p>
                <p className="text-sm text-muted-foreground mt-2">7-Day Streak</p>
              </div>
              <div className="text-center p-4 bg-muted rounded-lg">
                <p className="text-3xl font-bold text-primary">+100</p>
                <p className="text-sm text-muted-foreground mt-2">Unlock Badge</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Available Rewards */}
        <Tabs defaultValue="All" className="space-y-6">
          <TabsList className="flex-wrap h-auto gap-2">
            {categories.map((cat) => (
              <TabsTrigger key={cat} value={cat}>
                {cat}
              </TabsTrigger>
            ))}
          </TabsList>

          {categories.map((category) => (
            <TabsContent key={category} value={category} className="space-y-6">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {rewards
                  .filter((reward) => category === "All" || reward.category === category)
                  .map((reward) => (
                    <RewardCard key={reward.id} reward={reward} userCoins={userCoins} />
                  ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>

        {/* CTA Section */}
        <section className="py-20 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 text-center space-y-8">
            <h2 className="text-3xl md:text-5xl font-bold">
              Start Earning Rewards Today
            </h2>
            <p className="text-xl opacity-90 max-w-2xl mx-auto">
              Every day smoke-free brings you closer to amazing rewards. Join Quit-Kit now!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" asChild className="text-lg">
                <Link href="/register" prefetch={true}>Get Started Free</Link>
              </Button>
              <Button size="lg" variant="outline" className="text-lg border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary" asChild>
                <Link href="/dashboard" prefetch={true}>Go to Dashboard</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Recent Redemptions */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ShoppingBag className="h-5 w-5 text-primary" />
              Your Recent Redemptions
            </CardTitle>
          </CardHeader>
          <CardContent>
            {recentRedemptions.length > 0 ? (
              <div className="space-y-3">
                {recentRedemptions.map((redemption, i) => (
                  <RedemptionCard key={i} redemption={redemption} />
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-muted-foreground">
                <Gift className="h-12 w-12 mx-auto mb-3 opacity-50" />
                <p>No redemptions yet. Start earning coins and redeem rewards!</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Partner Section */}
        <Card className="border-2 border-primary/20 bg-gradient-to-br from-primary/5 to-accent/5">
          <CardHeader>
            <CardTitle>Partner Brands</CardTitle>
            <CardDescription>
              We partner with India's leading wellness brands to bring you exclusive discounts
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {["CureFit", "Organic India", "The Yoga Institute", "FreshMenu", "Amazon", "Mi", "Fitbit", "Calm"].map((brand) => (
                <div key={brand} className="flex items-center justify-center p-4 bg-card rounded-lg border hover:border-primary transition-colors">
                  <span className="font-semibold text-muted-foreground">{brand}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </main>

      <Footer />
    </div>
  );
}