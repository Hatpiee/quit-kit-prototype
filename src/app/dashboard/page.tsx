"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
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
  Coffee,
  Brain,
  Shield,
  Plus,
  Loader2,
  Users,
  MessageCircle
} from "lucide-react";
import Link from "next/link";
import { toast } from "sonner";
import { authClient, useSession } from "@/lib/auth-client";
import { MoodTracker } from "@/components/dashboard/MoodTracker";
import { CravingsHeatmap } from "@/components/dashboard/CravingsHeatmap";
import { BreathingExercise } from "@/components/dashboard/BreathingExercise";

interface UserData {
  id: number;
  name: string;
  email: string;
  daysQuit: number;
  currentStreak: number;
  longestStreak: number;
  moneySaved: number;
  cigarettesAvoided: number;
  healthScore: number;
  coinsEarned: number;
  badges?: Array<{
    id: number;
    badgeId: number;
    name: string;
    icon: string;
    description: string;
    unlockCriteria: string;
    unlockedAt: string;
  }>;
  challenges?: Array<{
    id: number;
    challengeId: number;
    name: string;
    description: string;
    progress: number;
    total: number;
    reward: number;
    completed: number;
  }>;
  healthMetrics?: {
    lungCapacity: number;
    coReduction: number;
    circulation: number;
    tasteSmell: number;
  } | null;
  cravingsCount?: number;
}

interface QuitPlanMilestone {
  id: number;
  weekNumber: number;
  title: string;
  description: string;
  status: string;
  progressPercentage: number;
}

interface BadgeData {
  id: number;
  name: string;
  icon: string;
  description: string;
  unlockCriteria: string;
}

export default function DashboardPage() {
  const [userData, setUserData] = useState<UserData | null>(null);
  const [allBadges, setAllBadges] = useState<BadgeData[]>([]);
  const [quitPlan, setQuitPlan] = useState<QuitPlanMilestone[]>([]);
  const [cravings, setCravings] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isLoggingCraving, setIsLoggingCraving] = useState(false);
  const { data: session, isPending } = useSession();
  const router = useRouter();

  // Redirect if not authenticated
  useEffect(() => {
    if (!isPending && !session?.user) {
      router.push("/login");
    }
  }, [session, isPending, router]);

  // Fetch all dashboard data
  const fetchDashboardData = async () => {
    if (!session?.user) return;

    try {
      setIsLoading(true);
      const token = localStorage.getItem("bearer_token");
      
      // Fetch user data with all related information
      const userRes = await fetch(`/api/users/1`);
      if (!userRes.ok) throw new Error('Failed to fetch user data');
      const user = await userRes.json();
      
      // Fetch all badges
      const badgesRes = await fetch('/api/badges?limit=100');
      if (!badgesRes.ok) throw new Error('Failed to fetch badges');
      const badges = await badgesRes.json();
      
      // Fetch quit plan - now using query parameter
      const quitPlanRes = await fetch(`/api/quit-plan?userId=1`);
      if (!quitPlanRes.ok) throw new Error('Failed to fetch quit plan');
      const plan = await quitPlanRes.json();
      
      // Fetch cravings for heatmap
      const cravingsRes = await fetch('/api/cravings/1', {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (cravingsRes.ok) {
        const cravingsData = await cravingsRes.json();
        setCravings(cravingsData);
      }
      
      setUserData(user);
      setAllBadges(badges);
      setQuitPlan(plan);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      toast.error('Failed to load dashboard data');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (session?.user) {
      fetchDashboardData();
    }
  }, [session]);

  const handleCravingLog = async () => {
    try {
      setIsLoggingCraving(true);
      
      const response = await fetch('/api/cravings', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          userId: 1,
          intensity: Math.floor(Math.random() * 5) + 5,
          notes: 'Logged from dashboard'
        })
      });
      
      if (!response.ok) throw new Error('Failed to log craving');
      
      toast.success('Craving logged successfully! 💪');
      await fetchDashboardData();
    } catch (error) {
      console.error('Error logging craving:', error);
      toast.error('Failed to log craving');
    } finally {
      setIsLoggingCraving(false);
    }
  };

  // Merge user badges with all badges to show locked/unlocked status
  const badgesWithStatus = allBadges.map(badge => {
    const userBadge = userData?.badges?.find(ub => ub.badgeId === badge.id);
    return {
      ...badge,
      unlocked: !!userBadge,
      unlockedAt: userBadge?.unlockedAt
    };
  });

  if (isPending || isLoading) {
    return (
      <div className="min-h-screen flex flex-col bg-muted/30">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <div className="flex flex-col items-center gap-4">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
            <p className="text-muted-foreground">Loading your dashboard...</p>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (!session?.user) {
    return null;
  }

  if (!userData) {
    return (
      <div className="min-h-screen flex flex-col bg-muted/30">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <Card className="max-w-md">
            <CardHeader>
              <CardTitle>Error Loading Dashboard</CardTitle>
              <CardDescription>Unable to load your dashboard data</CardDescription>
            </CardHeader>
            <CardContent>
              <Button onClick={fetchDashboardData}>Retry</Button>
            </CardContent>
          </Card>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-muted/30">
      <Header />
      
      <main className="flex-1 py-8">
        <div className="container mx-auto px-4 space-y-8">
          {/* Welcome Section */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold">Welcome back, {session.user.name}! 👋</h1>
              <p className="text-muted-foreground mt-2">
                You're doing amazing! Keep up the great work.
              </p>
            </div>
            <div className="flex gap-3">
              <Button 
                onClick={handleCravingLog} 
                disabled={isLoggingCraving}
                variant="destructive" 
                className="gap-2"
              >
                {isLoggingCraving ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Plus className="h-4 w-4" />
                )}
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
                <div className="text-3xl font-bold text-orange-500">{userData.currentStreak} 🔥</div>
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

          <Tabs defaultValue="overview" className="space-y-6">
            <TabsList className="grid w-full grid-cols-5 lg:w-auto">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="progress">Progress</TabsTrigger>
              <TabsTrigger value="badges">Badges</TabsTrigger>
              <TabsTrigger value="challenges">Challenges</TabsTrigger>
              <TabsTrigger value="relief">Relief Tools</TabsTrigger>
            </TabsList>

            {/* New Overview Tab */}
            <TabsContent value="overview" className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                {/* Cravings Heatmap */}
                <CravingsHeatmap cravings={cravings} />

                {/* Mood Tracker */}
                <MoodTracker onMoodLogged={fetchDashboardData} />
              </div>

              {/* Community Feed Preview */}
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="flex items-center gap-2">
                        <Users className="h-5 w-5 text-primary" />
                        Community Feed
                      </CardTitle>
                      <CardDescription>Recent updates from your quit journey community</CardDescription>
                    </div>
                    <Button asChild variant="outline">
                      <Link href="/community">View All</Link>
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      {
                        name: "Raj Kumar",
                        time: "2 hours ago",
                        message: "Just completed my first week smoke-free! The cravings are getting easier to manage. 💪",
                        likes: 12,
                      },
                      {
                        name: "Priya Singh",
                        time: "5 hours ago",
                        message: "Had a tough moment today but the breathing exercises really helped. Thank you for the support!",
                        likes: 8,
                      },
                      {
                        name: "Amit Patel",
                        time: "1 day ago",
                        message: "One month milestone! Feeling healthier and saving so much money. You can do this too! 🎉",
                        likes: 24,
                      },
                    ].map((post, i) => (
                      <div key={i} className="p-4 border rounded-lg space-y-2 hover:border-primary transition-colors">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium">{post.name}</p>
                            <p className="text-xs text-muted-foreground">{post.time}</p>
                          </div>
                          <Button variant="ghost" size="sm" className="gap-1">
                            <Heart className="h-4 w-4" />
                            {post.likes}
                          </Button>
                        </div>
                        <p className="text-sm">{post.message}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Quick Actions */}
              <Card>
                <CardHeader>
                  <CardTitle>Quick Actions</CardTitle>
                  <CardDescription>Tools to help you stay on track</CardDescription>
                </CardHeader>
                <CardContent className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <Button variant="outline" className="h-24 flex flex-col gap-2" onClick={handleCravingLog}>
                    <Plus className="h-6 w-6" />
                    <span className="text-sm">Log Craving</span>
                  </Button>
                  <Button variant="outline" className="h-24 flex flex-col gap-2" asChild>
                    <Link href="/rewards">
                      <Zap className="h-6 w-6" />
                      <span className="text-sm">Redeem Coins</span>
                    </Link>
                  </Button>
                  <Button variant="outline" className="h-24 flex flex-col gap-2" asChild>
                    <Link href="/community">
                      <MessageCircle className="h-6 w-6" />
                      <span className="text-sm">Join Chat</span>
                    </Link>
                  </Button>
                  <Button variant="outline" className="h-24 flex flex-col gap-2" asChild>
                    <Link href="/plans">
                      <Trophy className="h-6 w-6" />
                      <span className="text-sm">Upgrade Plan</span>
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>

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
                    {userData.healthMetrics ? (
                      <>
                        <div>
                          <div className="flex justify-between text-sm mb-2">
                            <span>Lung Capacity</span>
                            <span className="font-bold text-primary">+{userData.healthMetrics.lungCapacity}%</span>
                          </div>
                          <Progress value={userData.healthMetrics.lungCapacity} className="h-2" />
                        </div>
                        <div>
                          <div className="flex justify-between text-sm mb-2">
                            <span>CO Reduction</span>
                            <span className="font-bold text-primary">+{userData.healthMetrics.coReduction}%</span>
                          </div>
                          <Progress value={userData.healthMetrics.coReduction} className="h-2" />
                        </div>
                        <div>
                          <div className="flex justify-between text-sm mb-2">
                            <span>Circulation</span>
                            <span className="font-bold text-primary">+{userData.healthMetrics.circulation}%</span>
                          </div>
                          <Progress value={userData.healthMetrics.circulation} className="h-2" />
                        </div>
                        <div>
                          <div className="flex justify-between text-sm mb-2">
                            <span>Taste & Smell</span>
                            <span className="font-bold text-primary">+{userData.healthMetrics.tasteSmell}%</span>
                          </div>
                          <Progress value={userData.healthMetrics.tasteSmell} className="h-2" />
                        </div>
                      </>
                    ) : (
                      <p className="text-muted-foreground">No health metrics available</p>
                    )}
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
                      {quitPlan.map((milestone) => (
                        <div key={milestone.id} className="flex items-center gap-3">
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm ${
                            milestone.status === 'completed' 
                              ? 'bg-primary text-primary-foreground' 
                              : milestone.status === 'in_progress'
                              ? 'bg-primary text-primary-foreground font-bold'
                              : 'border-2 border-muted text-muted-foreground'
                          }`}>
                            {milestone.status === 'completed' ? '✓' : milestone.weekNumber}
                          </div>
                          <div className="flex-1">
                            <p className={`font-medium ${milestone.status === 'locked' ? 'text-muted-foreground' : ''}`}>
                              Week {milestone.weekNumber}: {milestone.title}
                            </p>
                            <p className="text-sm text-muted-foreground">
                              {milestone.status === 'completed' ? 'Completed' : 
                               milestone.status === 'in_progress' ? `In Progress - ${milestone.progressPercentage}%` :
                               'Locked'}
                            </p>
                            {milestone.status === 'in_progress' && (
                              <Progress value={milestone.progressPercentage} className="mt-1 h-2" />
                            )}
                          </div>
                        </div>
                      ))}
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
                      <p className="font-bold text-2xl">{userData.cravingsCount || 0} cravings total</p>
                      <p className="text-sm text-muted-foreground">You're managing them well!</p>
                    </div>
                    <Button onClick={handleCravingLog} disabled={isLoggingCraving} variant="outline">
                      {isLoggingCraving ? (
                        <Loader2 className="h-4 w-4 animate-spin mr-2" />
                      ) : null}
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
                    You've unlocked {badgesWithStatus.filter(b => b.unlocked).length} of {badgesWithStatus.length} badges
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                    {badgesWithStatus.map((badge) => (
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
                  {userData.challenges && userData.challenges.length > 0 ? (
                    userData.challenges.map((challenge) => (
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
                    ))
                  ) : (
                    <p className="text-muted-foreground">No active challenges</p>
                  )}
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

            {/* Enhanced Relief Tools Tab */}
            <TabsContent value="relief" className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <BreathingExercise />
                
                <Card>
                  <CardHeader>
                    <CardTitle>More Relief Tools</CardTitle>
                    <CardDescription>Additional resources to manage cravings</CardDescription>
                  </CardHeader>
                  <CardContent className="grid grid-cols-2 gap-4">
                    <Button variant="outline" className="h-24 flex flex-col gap-2" size="lg">
                      <Brain className="h-8 w-8 text-primary" />
                      <span>Meditation</span>
                    </Button>
                    <Button variant="outline" className="h-24 flex flex-col gap-2" size="lg">
                      <Coffee className="h-8 w-8 text-primary" />
                      <span>Distraction Tips</span>
                    </Button>
                    <Button variant="outline" className="h-24 flex flex-col gap-2" size="lg" asChild>
                      <Link href="/community">
                        <Heart className="h-8 w-8 text-primary" />
                        <span>Community</span>
                      </Link>
                    </Button>
                    <Button variant="outline" className="h-24 flex flex-col gap-2" size="lg" asChild>
                      <Link href="/rewards">
                        <Zap className="h-8 w-8 text-primary" />
                        <span>Rewards</span>
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              </div>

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