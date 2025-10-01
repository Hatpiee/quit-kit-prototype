"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { 
  Cigarette, 
  Heart, 
  Users, 
  Trophy, 
  Smartphone, 
  Package, 
  TrendingUp,
  Check,
  Sparkles,
  MessageCircle,
  BarChart3,
  Gift,
  ArrowRight
} from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-br from-primary/10 via-background to-accent/10 py-20 md:py-32">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-8">
                <Badge className="bg-primary/20 text-primary hover:bg-primary/30">
                  100M+ Smokers in India Want to Quit
                </Badge>
                <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                  Your Last Cigarette Starts Here
                </h1>
                <p className="text-xl text-muted-foreground">
                  India's first subscription-based smoking cessation platform combining physical quit kits, gamified tracking, and expert support to make quitting effective and engaging.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button size="lg" asChild className="text-lg">
                    <Link href="/plans">
                      Get Your Quit Kit <ArrowRight className="ml-2 h-5 w-5" />
                    </Link>
                  </Button>
                  <Button size="lg" variant="outline" asChild>
                    <Link href="/dashboard">Try Free App</Link>
                  </Button>
                </div>
                <div className="flex items-center gap-8 text-sm">
                  <div>
                    <p className="text-2xl font-bold text-primary">₹999</p>
                    <p className="text-muted-foreground">Starter Kit/month</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-primary">70%+</p>
                    <p className="text-muted-foreground">Success Rate</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-primary">10K+</p>
                    <p className="text-muted-foreground">Users Quit</p>
                  </div>
                </div>
              </div>
              
              <div className="relative">
                <div className="relative rounded-2xl overflow-hidden shadow-2xl border-8 border-primary/20">
                  <img 
                    src="https://images.unsplash.com/photo-1505751172876-fa1923c5c528?w=800&h=600&fit=crop" 
                    alt="Smart Quit Kit products"
                    className="w-full h-auto"
                  />
                </div>
                <div className="absolute -bottom-6 -right-6 bg-card border-4 border-background rounded-xl p-4 shadow-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                      <Trophy className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <p className="font-bold">21-Day Streak!</p>
                      <p className="text-sm text-muted-foreground">Keep going!</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Problem Section */}
        <section className="py-20 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center space-y-6">
              <Badge variant="outline" className="text-lg px-4 py-2">The Problem</Badge>
              <h2 className="text-3xl md:text-5xl font-bold">
                1 Billion People Smoke Worldwide
              </h2>
              <p className="text-xl text-muted-foreground">
                Cigarette addiction is both physical and psychological. Current solutions like patches, therapy, or basic apps address only one side of the problem.
              </p>
              <div className="grid md:grid-cols-3 gap-6 pt-8">
                <Card>
                  <CardContent className="pt-6 text-center space-y-2">
                    <div className="text-4xl font-bold text-destructive">100M+</div>
                    <p className="text-muted-foreground">Smokers in India</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="pt-6 text-center space-y-2">
                    <div className="text-4xl font-bold text-warning-amber">70%</div>
                    <p className="text-muted-foreground">Want to Quit</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="pt-6 text-center space-y-2">
                    <div className="text-4xl font-bold text-destructive">&lt;10%</div>
                    <p className="text-muted-foreground">Actually Succeed</p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Solution Section */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="text-center space-y-6 mb-16">
              <Badge variant="outline" className="text-lg px-4 py-2">The Solution</Badge>
              <h2 className="text-3xl md:text-5xl font-bold">
                Physical Kit + Digital App + Support
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                More engaging than patches or therapy alone. Gamified quitting motivates consistency and builds lasting habits.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <Card className="border-2 hover:border-primary transition-all">
                <CardContent className="pt-6 space-y-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center">
                    <Package className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold">Physical Kit</h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                      <span>Herbal inhalers & teas</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                      <span>Nicotine gums & patches</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                      <span>Stress-relief tools</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="border-2 hover:border-primary transition-all">
                <CardContent className="pt-6 space-y-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center">
                    <Smartphone className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold">Digital App</h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                      <span>Habit tracking & visualization</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                      <span>Gamification & streaks</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                      <span>AI craving support</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="border-2 hover:border-primary transition-all">
                <CardContent className="pt-6 space-y-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center">
                    <Users className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold">Community & Coaching</h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                      <span>Peer support groups</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                      <span>Buddy matching</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                      <span>Expert quit coaches</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 bg-gradient-to-br from-primary/5 to-accent/5">
          <div className="container mx-auto px-4">
            <div className="text-center space-y-6 mb-16">
              <h2 className="text-3xl md:text-5xl font-bold">
                Everything You Need to Quit
              </h2>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card>
                <CardContent className="pt-6 space-y-3">
                  <BarChart3 className="h-8 w-8 text-primary" />
                  <h4 className="font-bold">Progress Tracking</h4>
                  <p className="text-sm text-muted-foreground">
                    Track money saved, days quit, and health improvements
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6 space-y-3">
                  <Sparkles className="h-8 w-8 text-primary" />
                  <h4 className="font-bold">Gamification</h4>
                  <p className="text-sm text-muted-foreground">
                    Earn badges, maintain streaks, unlock achievements
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6 space-y-3">
                  <MessageCircle className="h-8 w-8 text-primary" />
                  <h4 className="font-bold">AI Craving Support</h4>
                  <p className="text-sm text-muted-foreground">
                    Get instant help when cravings strike
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6 space-y-3">
                  <Gift className="h-8 w-8 text-primary" />
                  <h4 className="font-bold">Rewards Marketplace</h4>
                  <p className="text-sm text-muted-foreground">
                    Redeem coins for wellness products and discounts
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="text-center space-y-6 mb-16">
              <h2 className="text-3xl md:text-5xl font-bold">
                How Smart Quit Kit Works
              </h2>
            </div>

            <div className="grid md:grid-cols-4 gap-8">
              {[
                { step: "1", title: "Choose Your Plan", desc: "Select Free app, Premium digital, or Full Kit subscription" },
                { step: "2", title: "Get Your Kit", desc: "Receive physical tools and access digital platform" },
                { step: "3", title: "Track & Engage", desc: "Log cravings, earn badges, join community" },
                { step: "4", title: "Stay Quit", desc: "Build lasting habits with ongoing support" }
              ].map((item, i) => (
                <div key={i} className="relative">
                  <div className="flex flex-col items-center text-center space-y-4">
                    <div className="w-16 h-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-2xl font-bold">
                      {item.step}
                    </div>
                    <h4 className="text-xl font-bold">{item.title}</h4>
                    <p className="text-muted-foreground">{item.desc}</p>
                  </div>
                  {i < 3 && (
                    <div className="hidden md:block absolute top-8 left-[60%] w-[80%] h-0.5 bg-border" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 text-center space-y-8">
            <h2 className="text-3xl md:text-5xl font-bold">
              Ready to Quit Smarter?
            </h2>
            <p className="text-xl opacity-90 max-w-2xl mx-auto">
              Join thousands of Indians who've successfully quit smoking with Smart Quit Kit. Start your journey today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" asChild className="text-lg">
                <Link href="/plans">View Pricing Plans</Link>
              </Button>
              <Button size="lg" variant="outline" className="text-lg border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary" asChild>
                <Link href="/corporate">Corporate Wellness</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}