"use client";

import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Trophy, 
  Flame, 
  Heart, 
  Wallet, 
  Calendar, 
  Target,
  TrendingUp,
  Award,
  Zap,
  Wind,
  Coffee,
  Brain,
  Shield,
  Plus
} from "lucide-react";
import Link from "next/link";

export default function DashboardPage() {
  const [cravingCount, setCravingCount] = useState(3);

  // Mock data
  const userData = {
    daysQuit: 21,
    streak: 21,
    moneySaved: 3150, // in rupees
    cigarettesAvoided: 210,
    longestStreak: 21,
    coinsEarned: 420,
    healthScore: 78,
  };

  const badges = [
    { id: 1, name: "First Day", icon: "🎯", unlocked: true },
    { id: 2, name: "Week Warrior", icon: "⚡", unlocked: true },
    { id: 3, name: "Money Saver", icon: "💰", unlocked: true },
    { id: 4, name: "21 Day Hero", icon: "🏆", unlocked: true },
    { id: 5, name: "30 Days Strong", icon: "💪", unlocked: false },
    { id: 6, name: "100 Days Legend", icon: "👑", unlocked: false },
  ];

  const challenges = [
    { 
      id: 1, 
      name: "Morning Champion", 
      description: "Complete 7 craving-free mornings", 
      progress: 5, 
      total: 7,
      reward: 50 
    },
    { 
      id: 2, 
      name: "Social Butterfly", 
      description: "Join 3 community discussions", 
      progress: 1, 
      total: 3,
      reward: 30 
    },
    { 
      id: 3, 
      name: "Kit Master", 
      description: "Use all kit tools this week", 
      progress: 3, 
      total: 5,
      reward: 75 
    },
  ];

  const handleCravingLog = () => {
    setCravingCount(cravingCount + 1);
    // In real app, this would save to database
  };

  return (
    <div className="min-h-screen flex flex-col bg-muted/30">
      <Header />
      
      <main className="flex-1 py-8">
        <div className="container mx-auto px-4 space-y-8">
          {/* Welcome Section */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold">Welcome back, Rahul! 👋</h1>
              <p className="text-muted-foreground mt-2">
                You're doing amazing! Keep up the great work.
              </p>
            </div>
            <div className="flex gap-3">
              <Button onClick={handleCravingLog} variant="destructive" className="gap-2">
                <Plus className="h-4 w-4" />
                Log Craving
              </Button>
              <Button asChild variant="outline" className="gap-2">
                <Link href="/community">
                  Get Support
                </Link>
              </Button>
            </div>
          </div>

          {/* Key Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="border-2 border-primary/20 bg-gradient-to-br from-primary/10 to-primary/5">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    Days Quit
                  </CardTitle>
                  <Calendar className="h-4 w-4 text-primary" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-primary">{userData.daysQuit}</div>
                <p className="text-xs text-muted-foreground mt-1">
                  Keep going! 💪
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 border-orange-500/20 bg-gradient-to-br from-orange-500/10 to-orange-500/5">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    Current Streak
                  </CardTitle>
                  <Flame className="h-4 w-4 text-orange-500" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-orange-500">{userData.streak} 🔥</div>
                <p className="text-xs text-muted-foreground mt-1">
                  Longest: {userData.longestStreak} days
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 border-green-500/20 bg-gradient-to-br from-green-500/10 to-green-500/5">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    Money Saved
                  </CardTitle>
                  <Wallet className="h-4 w-4 text-green-500" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-green-500">₹{userData.moneySaved.toLocaleString()}</div>
                <p className="text-xs text-muted-foreground mt-1">
                  {userData.cigarettesAvoided} cigarettes avoided
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 border-blue-500/20 bg-gradient-to-br from-blue-500/10 to-blue-500/5">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    Health Score
                  </CardTitle>
                  <Heart className="h-4 w-4 text-blue-500" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-blue-500">{userData.healthScore}%</div>
                <Progress value={userData.healthScore} className="mt-2" />
              </CardContent>
            </Card>
          </div>

          <Tabs defaultValue="progress" className="space-y-6">
            <TabsList className="grid w-full grid-cols-4 lg:w-auto">
              <TabsTrigger value="progress">Progress</TabsTrigger>
              <TabsTrigger value="badges">Badges</TabsTrigger>
              <TabsTrigger value="challenges">Challenges</TabsTrigger>
              <TabsTrigger value="relief">Relief Tools</TabsTrigger>
            </TabsList>

            {/* Progress Tab */}
            <TabsContent value="progress" className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                {/* Health Improvements */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <TrendingUp className="h-5 w-5 text-primary" />
                      Health Improvements
                    </CardTitle>
                    <CardDescription>Your body is healing!</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span>Lung Capacity</span>
                        <span className="font-bold text-primary">+15%</span>
                      </div>
                      <Progress value={15} className="h-2" />
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span>CO Reduction</span>
                        <span className="font-bold text-primary">+42%</span>
                      </div>
                      <Progress value={42} className="h-2" />
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span>Circulation</span>
                        <span className="font-bold text-primary">+28%</span>
                      </div>
                      <Progress value={28} className="h-2" />
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span>Taste & Smell</span>
                        <span className="font-bold text-primary">+65%</span>
                      </div>
                      <Progress value={65} className="h-2" />
                    </div>
                  </CardContent>
                </Card>

                {/* Quit Plan Progress */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Target className="h-5 w-5 text-primary" />
                      Your Quit Plan
                    </CardTitle>
                    <CardDescription>Stay on track with milestones</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-3">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm">
                          ✓
                        </div>
                        <div className="flex-1">
                          <p className="font-medium">Week 1: Breaking the habit</p>
                          <p className="text-sm text-muted-foreground">Completed</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm">
                          ✓
                        </div>
                        <div className="flex-1">
                          <p className="font-medium">Week 2: Managing cravings</p>
                          <p className="text-sm text-muted-foreground">Completed</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">
                          3
                        </div>
                        <div className="flex-1">
                          <p className="font-medium">Week 3: Building new habits</p>
                          <p className="text-sm text-muted-foreground">In Progress - 71%</p>
                          <Progress value={71} className="mt-1 h-2" />
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full border-2 border-muted flex items-center justify-center text-sm text-muted-foreground">
                          4
                        </div>
                        <div className="flex-1">
                          <p className="font-medium text-muted-foreground">Week 4: Staying strong</p>
                          <p className="text-sm text-muted-foreground">Locked</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Daily Craving Log */}
              <Card>
                <CardHeader>
                  <CardTitle>Today's Craving Log</CardTitle>
                  <CardDescription>Track and overcome each craving</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
                    <div>
                      <p className="font-bold text-2xl">{cravingCount} cravings today</p>
                      <p className="text-sm text-muted-foreground">Average: 4-6 per day at this stage</p>
                    </div>
                    <Button onClick={handleCravingLog} variant="outline">
                      Log Another
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Badges Tab */}
            <TabsContent value="badges" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Award className="h-5 w-5 text-primary" />
                    Achievement Badges
                  </CardTitle>
                  <CardDescription>
                    You've unlocked {badges.filter(b => b.unlocked).length} of {badges.length} badges
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                    {badges.map((badge) => (
                      <div
                        key={badge.id}
                        className={`flex flex-col items-center p-4 rounded-lg border-2 transition-all ${
                          badge.unlocked
                            ? 'border-primary bg-primary/5'
                            : 'border-muted bg-muted/30 opacity-50'
                        }`}
                      >
                        <div className="text-4xl mb-2">{badge.icon}</div>
                        <p className="text-sm font-medium text-center">{badge.name}</p>
                        {badge.unlocked && (
                          <Badge variant="secondary" className="mt-2">Unlocked</Badge>
                        )}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Streak Insurance */}
              <Card className="border-2 border-orange-500/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Shield className="h-5 w-5 text-orange-500" />
                    Streak Insurance
                  </CardTitle>
                  <CardDescription>
                    Protect your streak! Available for Premium members
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Save your streak if you slip up</p>
                      <p className="text-sm text-muted-foreground">Use once per month</p>
                    </div>
                    <Button asChild>
                      <Link href="/plans">Unlock Premium</Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Challenges Tab */}
            <TabsContent value="challenges" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Trophy className="h-5 w-5 text-primary" />
                    Active Challenges
                  </CardTitle>
                  <CardDescription>Complete challenges to earn coins</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {challenges.map((challenge) => (
                    <div
                      key={challenge.id}
                      className="p-4 border rounded-lg space-y-3 hover:border-primary transition-colors"
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h4 className="font-bold">{challenge.name}</h4>
                          <p className="text-sm text-muted-foreground">{challenge.description}</p>
                        </div>
                        <Badge className="flex items-center gap-1">
                          <Zap className="h-3 w-3" />
                          +{challenge.reward} coins
                        </Badge>
                      </div>
                      <div>
                        <div className="flex justify-between text-sm mb-2">
                          <span>Progress</span>
                          <span className="font-bold">
                            {challenge.progress}/{challenge.total}
                          </span>
                        </div>
                        <Progress 
                          value={(challenge.progress / challenge.total) * 100} 
                          className="h-3"
                        />
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Coins Balance */}
              <Card className="border-2 border-amber-500/20 bg-gradient-to-br from-amber-500/10 to-amber-500/5">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Zap className="h-5 w-5 text-amber-500" />
                    Your Coins Balance
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-4xl font-bold text-amber-500">{userData.coinsEarned}</p>
                      <p className="text-sm text-muted-foreground mt-1">Coins earned</p>
                    </div>
                    <Button asChild>
                      <Link href="/rewards">Redeem Rewards</Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Relief Tools Tab */}
            <TabsContent value="relief" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Craving Relief Tools</CardTitle>
                  <CardDescription>Use these when a craving strikes</CardDescription>
                </CardHeader>
                <CardContent className="grid md:grid-cols-2 gap-4">
                  <Button variant="outline" className="h-24 flex flex-col gap-2" size="lg">
                    <Wind className="h-8 w-8 text-primary" />
                    <span>Breathing Exercise</span>
                  </Button>
                  <Button variant="outline" className="h-24 flex flex-col gap-2" size="lg">
                    <Brain className="h-8 w-8 text-primary" />
                    <span>Guided Meditation</span>
                  </Button>
                  <Button variant="outline" className="h-24 flex flex-col gap-2" size="lg">
                    <Coffee className="h-8 w-8 text-primary" />
                    <span>Distraction Tips</span>
                  </Button>
                  <Button variant="outline" className="h-24 flex flex-col gap-2" size="lg" asChild>
                    <Link href="/community">
                      <Heart className="h-8 w-8 text-primary" />
                      <span>Talk to Community</span>
                    </Link>
                  </Button>
                </CardContent>
              </Card>

              {/* Motivational Quote */}
              <Card className="border-2 border-primary/20 bg-gradient-to-br from-primary/10 to-primary/5">
                <CardContent className="pt-6">
                  <blockquote className="text-center space-y-4">
                    <p className="text-xl font-medium italic">
                      "You don't have to see the whole staircase, just take the first step."
                    </p>
                    <footer className="text-sm text-muted-foreground">
                      - Martin Luther King Jr.
                    </footer>
                  </blockquote>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>

      <Footer />
    </div>
  );
}