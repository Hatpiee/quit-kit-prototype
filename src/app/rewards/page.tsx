"use client";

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

export default function RewardsPage() {
  const userCoins = 420;

  const rewards = [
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
  ];

  const categories = ["All", "Fitness", "Wellness", "Mental Wellness", "Education", "Quit Tools", "Nutrition"];

  const recentRedemptions = [
    { name: "Organic India Tea Voucher", coins: 100, date: "2 days ago" },
    { name: "Gym Membership Discount", coins: 150, date: "5 days ago" },
    { name: "Book Voucher", coins: 80, date: "1 week ago" },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-muted/30">
      <Header />
      
      <main className="flex-1 py-8">
        <div className="container mx-auto px-4 space-y-8">
          {/* Header */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold">Rewards Marketplace</h1>
              <p className="text-muted-foreground mt-2">
                Redeem your coins for wellness rewards
              </p>
            </div>
          </div>

          {/* Coins Balance Card */}
          <Card className="border-2 border-amber-500/20 bg-gradient-to-br from-amber-500/10 to-orange-500/10">
            <CardContent className="pt-6">
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-amber-500/20 flex items-center justify-center">
                    <Zap className="h-8 w-8 text-amber-500" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Your Balance</p>
                    <p className="text-4xl font-bold text-amber-500">{userCoins}</p>
                    <p className="text-sm text-muted-foreground">Smart Quit Coins</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="p-4 bg-card rounded-lg">
                    <p className="text-muted-foreground">Earned This Month</p>
                    <p className="text-2xl font-bold text-primary">+120</p>
                  </div>
                  <div className="p-4 bg-card rounded-lg">
                    <p className="text-muted-foreground">Total Earned</p>
                    <p className="text-2xl font-bold text-primary">750</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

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

          {/* Rewards Grid */}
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
                    .map((reward) => {
                      const Icon = reward.icon;
                      const canAfford = userCoins >= reward.coins;
                      
                      return (
                        <Card 
                          key={reward.id} 
                          className={`hover:border-primary transition-all ${
                            !canAfford ? 'opacity-60' : ''
                          }`}
                        >
                          <div className="relative h-48 overflow-hidden rounded-t-lg">
                            <img 
                              src={reward.image} 
                              alt={reward.name}
                              className="w-full h-full object-cover"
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
                    })}
                </div>
              </TabsContent>
            ))}
          </Tabs>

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
                    <div key={i} className="flex items-center justify-between p-4 bg-muted rounded-lg">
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
        </div>
      </main>

      <Footer />
    </div>
  );
}