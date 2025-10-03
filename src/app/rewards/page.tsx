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
      className={`transition-all duration-300 hover:shadow-xl hover:-translate-y-1 ${
        !canAfford ? 'opacity-60' : 'border-primary/20 hover:border-primary'
      }`}
    >
      <div className="relative h-56 overflow-hidden rounded-t-lg group">
        <img 
          src={reward.image} 
          alt={reward.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <Badge className="absolute top-4 right-4 bg-amber-500 text-white shadow-lg">
          <Zap className="h-3 w-3 mr-1" />
          {reward.coins} coins
        </Badge>
      </div>
      
      <CardHeader className="space-y-3">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
            <Icon className="h-5 w-5 text-primary" />
          </div>
          <div className="flex-1">
            <CardTitle className="text-lg leading-tight">{reward.name}</CardTitle>
            <CardDescription className="mt-1.5 text-sm">{reward.partner}</CardDescription>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="flex items-center justify-between">
          <Badge variant="secondary" className="text-xs">{reward.category}</Badge>
          <span className="font-bold text-green-600 text-sm">{reward.value}</span>
        </div>
        
        <div className="p-3 bg-gradient-to-r from-primary/10 to-primary/5 rounded-lg border border-primary/20">
          <div className="flex items-center gap-2">
            <Tag className="h-4 w-4 text-primary" />
            <span className="font-medium text-sm">{reward.discount}</span>
          </div>
        </div>

        <Button 
          className="w-full shadow-md hover:shadow-lg transition-all duration-300" 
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
  <div className="flex items-center justify-between p-4 bg-muted/50 rounded-xl hover:bg-muted transition-colors duration-300 border border-border">
    <div className="flex items-center gap-3">
      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center shadow-md">
        <Gift className="h-6 w-6 text-primary-foreground" />
      </div>
      <div>
        <p className="font-medium">{redemption.name}</p>
        <p className="text-sm text-muted-foreground">{redemption.date}</p>
      </div>
    </div>
    <Badge variant="outline" className="flex items-center gap-1.5 px-3 py-1">
      <Zap className="h-3 w-3 text-amber-500" />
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
    <div className="min-h-screen">
      <Header />
      
      <main className="smooth-scroll">
        {/* Hero Section */}
        <section className="relative overflow-hidden py-20 md:py-28 bg-gradient-to-br from-amber-500/10 via-primary/10 to-accent/10">
          <div className="absolute inset-0 bg-grid-pattern opacity-5" />
          <div className="container mx-auto px-4 relative z-10 text-center space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <Badge className="bg-amber-500/20 text-amber-700 hover:bg-amber-500/30 border-amber-500/30 text-sm px-5 py-2">
              <Gift className="h-3.5 w-3.5 mr-1.5" />
              Rewards Marketplace
            </Badge>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight">
              Turn Your Progress into <span className="bg-gradient-to-r from-amber-500 to-primary bg-clip-text text-transparent">Rewards</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Earn coins by staying smoke-free and redeem them for exclusive wellness products, gym memberships, and more.
            </p>
            <div className="flex items-center justify-center gap-8 pt-6">
              <Card className="border-2 border-primary/20 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
                <CardContent className="pt-6 pb-6 px-8">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-amber-500 to-amber-600 flex items-center justify-center shadow-lg">
                      <Zap className="h-8 w-8 text-white" />
                    </div>
                    <div className="text-left">
                      <div className="text-4xl font-bold bg-gradient-to-r from-amber-500 to-primary bg-clip-text text-transparent">{userCoins}</div>
                      <div className="text-sm text-muted-foreground font-medium">Your Coins</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* How to Earn */}
        <section className="py-20 md:py-28">
          <div className="container mx-auto px-4 space-y-12">
            <div className="text-center space-y-6">
              <h2 className="text-3xl md:text-5xl font-bold">How to Earn Coins</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Every action towards being smoke-free rewards you
              </p>
            </div>
            
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { coins: "+10", label: "Daily Login", color: "from-blue-500 to-blue-600" },
                { coins: "+50", label: "Complete Challenge", color: "from-green-500 to-green-600" },
                { coins: "+20", label: "7-Day Streak", color: "from-purple-500 to-purple-600" },
                { coins: "+100", label: "Unlock Badge", color: "from-amber-500 to-amber-600" },
              ].map((item, i) => (
                <Card key={i} className="text-center transition-all duration-300 hover:shadow-xl hover:-translate-y-1 border-2 hover:border-primary/30">
                  <CardContent className="pt-8 pb-8">
                    <div className={`text-5xl font-bold bg-gradient-to-r ${item.color} bg-clip-text text-transparent mb-3`}>
                      {item.coins}
                    </div>
                    <p className="text-sm font-medium text-muted-foreground">{item.label}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Available Rewards */}
        <section className="py-20 md:py-28 bg-muted/30">
          <div className="container mx-auto px-4 space-y-12">
            <div className="text-center space-y-6">
              <h2 className="text-3xl md:text-5xl font-bold">Available Rewards</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Redeem your hard-earned coins for amazing wellness rewards
              </p>
            </div>

            <Tabs defaultValue="All" className="space-y-8">
              <TabsList className="flex-wrap h-auto gap-2 bg-background p-2 shadow-md">
                {categories.map((cat) => (
                  <TabsTrigger 
                    key={cat} 
                    value={cat}
                    className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground transition-all duration-300"
                  >
                    {cat}
                  </TabsTrigger>
                ))}
              </TabsList>

              {categories.map((category) => (
                <TabsContent key={category} value={category}>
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
          </div>
        </section>

        {/* Recent Redemptions */}
        <section className="py-20 md:py-28">
          <div className="container mx-auto px-4">
            <Card className="border-2 shadow-xl">
              <CardHeader className="space-y-3">
                <CardTitle className="flex items-center gap-3 text-2xl">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                    <ShoppingBag className="h-6 w-6 text-primary" />
                  </div>
                  Your Recent Redemptions
                </CardTitle>
                <CardDescription className="text-base">
                  Track your reward history and see what you've redeemed
                </CardDescription>
              </CardHeader>
              <CardContent>
                {recentRedemptions.length > 0 ? (
                  <div className="space-y-4">
                    {recentRedemptions.map((redemption, i) => (
                      <RedemptionCard key={i} redemption={redemption} />
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-16 space-y-4">
                    <div className="w-20 h-20 rounded-full bg-muted mx-auto flex items-center justify-center">
                      <Gift className="h-10 w-10 text-muted-foreground opacity-50" />
                    </div>
                    <div>
                      <p className="font-medium text-lg mb-2">No redemptions yet</p>
                      <p className="text-muted-foreground">Start earning coins and redeem rewards!</p>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Partner Section */}
        <section className="py-20 md:py-28 bg-gradient-to-br from-primary/5 to-accent/5">
          <div className="container mx-auto px-4">
            <Card className="border-2 border-primary/20 shadow-xl">
              <CardHeader className="text-center space-y-4">
                <CardTitle className="text-3xl md:text-4xl font-bold">Partner Brands</CardTitle>
                <CardDescription className="text-base max-w-2xl mx-auto">
                  We partner with India's leading wellness brands to bring you exclusive discounts and offers
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-8">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                  {["CureFit", "Organic India", "The Yoga Institute", "FreshMenu", "Amazon", "Mi", "Fitbit", "Calm"].map((brand) => (
                    <div 
                      key={brand} 
                      className="flex items-center justify-center p-6 bg-card rounded-xl border-2 border-border hover:border-primary transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
                    >
                      <span className="font-bold text-lg text-foreground">{brand}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 md:py-28 bg-gradient-to-br from-primary via-primary to-primary/90 text-primary-foreground relative overflow-hidden">
          <div className="absolute inset-0 bg-grid-pattern opacity-10" />
          <div className="container mx-auto px-4 text-center space-y-8 relative z-10">
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold leading-tight">
              Start Earning Rewards Today
            </h2>
            <p className="text-lg md:text-xl opacity-95 max-w-3xl mx-auto leading-relaxed">
              Every day smoke-free brings you closer to amazing rewards. Join Quit-Kit now and transform your journey into tangible benefits!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Button size="lg" variant="secondary" asChild className="text-lg shadow-xl hover:shadow-2xl transition-all duration-300">
                <Link href="/register" prefetch={true}>Get Started Free</Link>
              </Button>
              <Button size="lg" variant="outline" className="text-lg border-2 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary transition-all duration-300" asChild>
                <Link href="/dashboard" prefetch={true}>Go to Dashboard</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}