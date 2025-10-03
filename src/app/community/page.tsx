"use client";

import { useState, useMemo, useCallback, memo } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Users, 
  MessageCircle, 
  Video, 
  UserPlus, 
  Heart,
  ThumbsUp,
  Send,
  Search,
  Filter,
  Clock,
  Star
} from "lucide-react";
import Link from "next/link";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

// Types
interface Group {
  id: number;
  name: string;
  members: number;
  description: string;
  activity: "Very Active" | "Active" | "Moderate";
  isJoined: boolean;
}

interface Buddy {
  id: number;
  name: string;
  avatar: string;
  daysQuit: number;
  matchScore: number;
  interests: string[];
  status: "Online" | "Away";
}

interface Coach {
  id: number;
  name: string;
  title: string;
  avatar: string;
  experience: string;
  rating: number;
  sessions: number;
  availability: string;
}

interface Post {
  id: number;
  author: string;
  avatar: string;
  time: string;
  content: string;
  likes: number;
  comments: number;
  group: string;
}

// Memoized group card component
const GroupCard = memo(({ group }: { group: Group }) => (
  <Card className="transition-all duration-300 hover:shadow-xl hover:-translate-y-1 border-2 hover:border-primary/30">
    <CardHeader className="space-y-4">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <CardTitle className="flex items-center gap-3 text-xl">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center shadow-md">
              <Users className="h-6 w-6 text-primary-foreground" />
            </div>
            {group.name}
          </CardTitle>
          <CardDescription className="mt-3 text-sm leading-relaxed">{group.description}</CardDescription>
        </div>
        {group.isJoined && (
          <Badge className="bg-green-500/20 text-green-700 border-green-500/30">Joined</Badge>
        )}
      </div>
    </CardHeader>
    <CardContent className="space-y-4">
      <div className="flex items-center justify-between text-sm p-3 bg-muted/50 rounded-lg">
        <div className="flex items-center gap-2 text-muted-foreground">
          <Users className="h-4 w-4" />
          <span className="font-medium">{group.members.toLocaleString()} members</span>
        </div>
        <Badge variant={
          group.activity === "Very Active" ? "default" :
          group.activity === "Active" ? "secondary" : "outline"
        } className="font-medium">
          {group.activity}
        </Badge>
      </div>
      <Button 
        className="w-full shadow-md hover:shadow-lg transition-all duration-300" 
        variant={group.isJoined ? "outline" : "default"}
      >
        {group.isJoined ? "View Group" : "Join Group"}
      </Button>
    </CardContent>
  </Card>
));
GroupCard.displayName = "GroupCard";

// Memoized buddy card
const BuddyCard = memo(({ buddy }: { buddy: Buddy }) => (
  <Card className="transition-all duration-300 hover:shadow-xl hover:-translate-y-1 border-2 hover:border-primary/30">
    <CardHeader className="space-y-4">
      <div className="flex items-center gap-4">
        <div className="relative">
          <Avatar className="h-16 w-16 border-4 border-background shadow-lg">
            <AvatarFallback className="bg-gradient-to-br from-primary to-primary/70 text-primary-foreground text-lg font-bold">
              {buddy.avatar}
            </AvatarFallback>
          </Avatar>
          <div className={`absolute -bottom-1 -right-1 w-5 h-5 rounded-full border-2 border-background ${
            buddy.status === "Online" ? "bg-green-500" : "bg-amber-500"
          } shadow-md`} />
        </div>
        <div className="flex-1">
          <CardTitle className="text-lg">{buddy.name}</CardTitle>
          <div className="flex items-center gap-2 mt-2">
            <Badge variant="secondary" className="text-xs font-medium">
              {buddy.daysQuit} days quit
            </Badge>
          </div>
        </div>
      </div>
    </CardHeader>
    <CardContent className="space-y-4">
      <div className="flex items-center justify-between p-3 bg-gradient-to-r from-primary/10 to-primary/5 rounded-lg border border-primary/20">
        <span className="text-sm font-medium text-muted-foreground">Match Score</span>
        <Badge className="bg-gradient-to-r from-primary to-primary/80 text-white shadow-md">{buddy.matchScore}%</Badge>
      </div>
      <div>
        <p className="text-sm font-medium text-muted-foreground mb-3">Interests:</p>
        <div className="flex flex-wrap gap-2">
          {buddy.interests.map((interest: string, i: number) => (
            <Badge key={i} variant="outline" className="text-xs border-primary/30">
              {interest}
            </Badge>
          ))}
        </div>
      </div>
      <Button className="w-full gap-2 shadow-md hover:shadow-lg transition-all duration-300">
        <MessageCircle className="h-4 w-4" />
        Connect
      </Button>
    </CardContent>
  </Card>
));
BuddyCard.displayName = "BuddyCard";

// Memoized coach card
const CoachCard = memo(({ coach }: { coach: Coach }) => (
  <Card className="transition-all duration-300 hover:shadow-xl hover:-translate-y-1 border-2 hover:border-primary/30">
    <CardContent className="pt-6">
      <div className="flex flex-col md:flex-row gap-6">
        <Avatar className="h-28 w-28 border-4 border-primary/20 shadow-xl">
          <AvatarFallback className="bg-gradient-to-br from-primary to-primary/70 text-primary-foreground text-3xl font-bold">
            {coach.avatar}
          </AvatarFallback>
        </Avatar>
        
        <div className="flex-1 space-y-5">
          <div>
            <h3 className="text-2xl font-bold">{coach.name}</h3>
            <p className="text-muted-foreground text-base mt-1">{coach.title}</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-4">
            {[
              { label: "Experience", value: coach.experience },
              { 
                label: "Rating", 
                value: (
                  <div className="flex items-center gap-1.5">
                    <Star className="h-4 w-4 fill-amber-500 text-amber-500" />
                    <span className="font-bold">{coach.rating}</span>
                    <span className="text-muted-foreground text-xs">({coach.sessions})</span>
                  </div>
                )
              },
              { label: "Availability", value: <span className="text-green-600 font-bold">{coach.availability}</span> }
            ].map((item, i) => (
              <div key={i} className="p-3 bg-muted/50 rounded-lg">
                <p className="text-xs text-muted-foreground font-medium mb-1">{item.label}</p>
                <div className="font-bold text-sm">{typeof item.value === 'string' ? item.value : item.value}</div>
              </div>
            ))}
          </div>
          
          <div className="flex gap-3 pt-2">
            <Button className="gap-2 shadow-md hover:shadow-lg transition-all duration-300">
              <Video className="h-4 w-4" />
              Book Video Session
            </Button>
            <Button variant="outline" className="gap-2 hover:bg-accent transition-all duration-300">
              <MessageCircle className="h-4 w-4" />
              Chat Now
            </Button>
          </div>
        </div>
      </div>
    </CardContent>
  </Card>
));
CoachCard.displayName = "CoachCard";

// Memoized post card
const PostCard = memo(({ post }: { post: Post }) => (
  <Card className="hover:shadow-lg transition-all duration-300 border hover:border-primary/30">
    <CardContent className="pt-6 space-y-4">
      <div className="flex items-start gap-4">
        <Avatar className="h-12 w-12 shadow-md">
          <AvatarFallback className="bg-gradient-to-br from-primary to-primary/70 text-primary-foreground font-bold">
            {post.avatar}
          </AvatarFallback>
        </Avatar>
        <div className="flex-1 space-y-3">
          <div>
            <p className="font-bold text-base">{post.author}</p>
            <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
              <Clock className="h-3.5 w-3.5" />
              <span>{post.time}</span>
              <span>•</span>
              <span className="font-medium">{post.group}</span>
            </div>
          </div>
          <p className="leading-relaxed">{post.content}</p>
          <div className="flex items-center gap-4 pt-2">
            <Button variant="ghost" size="sm" className="gap-2 hover:bg-primary/10 hover:text-primary transition-all duration-300">
              <ThumbsUp className="h-4 w-4" />
              <span className="font-medium">{post.likes}</span>
            </Button>
            <Button variant="ghost" size="sm" className="gap-2 hover:bg-primary/10 hover:text-primary transition-all duration-300">
              <MessageCircle className="h-4 w-4" />
              <span className="font-medium">{post.comments}</span>
            </Button>
            <Button variant="ghost" size="sm" className="gap-2 hover:bg-destructive/10 hover:text-destructive transition-all duration-300">
              <Heart className="h-4 w-4" />
              Support
            </Button>
          </div>
        </div>
      </div>
    </CardContent>
  </Card>
));
PostCard.displayName = "PostCard";

export default function CommunityPage() {
  const [newMessage, setNewMessage] = useState("");

  // Memoize static data
  const groups = useMemo(() => [
    {
      id: 1,
      name: "Quit Together India",
      members: 12453,
      description: "Main support group for all Smart Quit Kit users",
      activity: "Very Active",
      isJoined: true,
    },
    {
      id: 2,
      name: "Week 1 Warriors",
      members: 3421,
      description: "Support for those in their first week of quitting",
      activity: "Active",
      isJoined: true,
    },
    {
      id: 3,
      name: "Mumbai Quitters",
      members: 892,
      description: "Local support group for Mumbai residents",
      activity: "Moderate",
      isJoined: false,
    },
    {
      id: 4,
      name: "Corporate Wellness",
      members: 1567,
      description: "For employees using company-sponsored kits",
      activity: "Active",
      isJoined: false,
    },
  ], []);

  const buddies = useMemo(() => [
    {
      id: 1,
      name: "Priya Sharma",
      avatar: "PS",
      daysQuit: 45,
      matchScore: 95,
      interests: ["Yoga", "Meditation", "Reading"],
      status: "Online",
    },
    {
      id: 2,
      name: "Arjun Patel",
      avatar: "AP",
      daysQuit: 67,
      matchScore: 88,
      interests: ["Gym", "Cooking", "Cricket"],
      status: "Online",
    },
    {
      id: 3,
      name: "Neha Gupta",
      avatar: "NG",
      daysQuit: 23,
      matchScore: 92,
      interests: ["Art", "Music", "Travel"],
      status: "Away",
    },
  ], []);

  const coaches = useMemo(() => [
    {
      id: 1,
      name: "Dr. Rajesh Kumar",
      title: "Addiction Specialist",
      avatar: "RK",
      experience: "15+ years",
      rating: 4.9,
      sessions: 2340,
      availability: "Available Now",
    },
    {
      id: 2,
      name: "Anita Desai",
      title: "Certified Quit Coach",
      avatar: "AD",
      experience: "8+ years",
      rating: 4.8,
      sessions: 1876,
      availability: "Next: 2:00 PM",
    },
    {
      id: 3,
      name: "Vikram Singh",
      title: "Behavioral Therapist",
      avatar: "VS",
      experience: "12+ years",
      rating: 4.9,
      sessions: 3120,
      availability: "Next: Tomorrow",
    },
  ], []);

  const recentPosts = useMemo(() => [
    {
      id: 1,
      author: "Rohit M.",
      avatar: "RM",
      time: "2 hours ago",
      content: "Just hit 30 days smoke-free! This community has been amazing. Special thanks to my buddy Priya for the daily check-ins. 🎉",
      likes: 45,
      comments: 12,
      group: "Quit Together India",
    },
    {
      id: 2,
      author: "Meera S.",
      avatar: "MS",
      time: "4 hours ago",
      content: "Having a tough day. Cravings are hitting hard. Any tips?",
      likes: 23,
      comments: 18,
      group: "Week 1 Warriors",
    },
    {
      id: 3,
      author: "Aditya K.",
      avatar: "AK",
      time: "Yesterday",
      content: "The herbal inhaler from the kit is a game-changer! Used it 3 times today when cravings hit. Highly recommend! 💪",
      likes: 67,
      comments: 24,
      group: "Quit Together India",
    },
  ], []);

  return (
    <div className="min-h-screen">
      <Header />
      
      <main className="smooth-scroll">
        {/* Hero Section */}
        <section className="relative overflow-hidden py-20 md:py-28 bg-gradient-to-br from-primary/10 via-accent/10 to-primary/5">
          <div className="absolute inset-0 bg-grid-pattern opacity-5" />
          <div className="container mx-auto px-4 relative z-10 text-center space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <Badge className="bg-primary/20 text-primary hover:bg-primary/30 border-primary/30 text-sm px-5 py-2">
              <Users className="h-3.5 w-3.5 mr-1.5" />
              Community & Support
            </Badge>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight">
              You're Not Alone in <span className="bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">This Journey</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Connect with others who understand. Join support groups, find accountability buddies, and get expert guidance from Quit-Kit coaches.
            </p>
          </div>
        </section>

        <div className="container mx-auto px-4 py-12 space-y-8">
          <Tabs defaultValue="groups" className="space-y-8">
            <TabsList className="grid w-full grid-cols-4 lg:w-auto bg-muted/50 p-1.5 shadow-md">
              <TabsTrigger value="groups" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground transition-all duration-300">Groups</TabsTrigger>
              <TabsTrigger value="buddies" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground transition-all duration-300">Find Buddy</TabsTrigger>
              <TabsTrigger value="coaches" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground transition-all duration-300">Coaches</TabsTrigger>
              <TabsTrigger value="feed" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground transition-all duration-300">Feed</TabsTrigger>
            </TabsList>

            {/* Groups Tab */}
            <TabsContent value="groups" className="space-y-8">
              <div className="flex gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                  <Input placeholder="Search groups..." className="pl-12 h-12 shadow-sm" />
                </div>
                <Button variant="outline" className="gap-2 h-12 px-6 hover:bg-accent transition-all duration-300">
                  <Filter className="h-4 w-4" />
                  Filter
                </Button>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                {groups.map((group) => (
                  <GroupCard key={group.id} group={group} />
                ))}
              </div>
            </TabsContent>

            {/* Buddies Tab */}
            <TabsContent value="buddies" className="space-y-8">
              <Card className="border-2 border-primary/30 bg-gradient-to-br from-primary/10 to-accent/5 shadow-xl">
                <CardHeader className="space-y-4">
                  <CardTitle className="flex items-center gap-3 text-2xl">
                    <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
                      <UserPlus className="h-6 w-6 text-primary" />
                    </div>
                    Buddy Matching System
                  </CardTitle>
                  <CardDescription className="text-base leading-relaxed">
                    Get matched with someone at a similar stage in their quit journey
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Our algorithm matches you based on quit date, interests, location, and goals. 
                    Daily check-ins with your buddy increase success rates by 60%!
                  </p>
                  <Button className="gap-2 shadow-md hover:shadow-lg transition-all duration-300">
                    <UserPlus className="h-4 w-4" />
                    Find My Quit Buddy
                  </Button>
                </CardContent>
              </Card>

              <div>
                <h3 className="text-2xl font-bold mb-6">Suggested Buddies</h3>
                <div className="grid md:grid-cols-3 gap-6">
                  {buddies.map((buddy) => (
                    <BuddyCard key={buddy.id} buddy={buddy} />
                  ))}
                </div>
              </div>
            </TabsContent>

            {/* Coaches Tab */}
            <TabsContent value="coaches" className="space-y-8">
              <Card className="border-2 border-primary/30 bg-gradient-to-br from-primary/10 to-accent/5 shadow-xl">
                <CardHeader className="space-y-4">
                  <CardTitle className="text-2xl">Expert Quit Coaches</CardTitle>
                  <CardDescription className="text-base leading-relaxed">
                    Get professional support from certified addiction specialists and quit coaches
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4">
                    {[
                      { icon: Video, text: "1-on-1 video sessions" },
                      { icon: MessageCircle, text: "24/7 chat support" },
                      { icon: Clock, text: "Flexible scheduling" },
                      { icon: Heart, text: "Personalized quit plans" }
                    ].map((item, i) => (
                      <div key={i} className="flex items-center gap-3 p-3 bg-background rounded-lg border">
                        <item.icon className="h-5 w-5 text-primary flex-shrink-0" />
                        <span className="text-sm font-medium">{item.text}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <div className="space-y-6">
                {coaches.map((coach) => (
                  <CoachCard key={coach.id} coach={coach} />
                ))}
              </div>

              <Card className="border-2 border-amber-500/30 shadow-xl">
                <CardHeader>
                  <CardTitle className="text-xl">Premium & Kit Subscribers</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground leading-relaxed">
                    Upgrade to Premium or Kit subscription to access unlimited coach sessions
                  </p>
                  <Button asChild className="shadow-md hover:shadow-lg transition-all duration-300">
                    <Link href="/plans" prefetch={true}>View Plans</Link>
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Feed Tab */}
            <TabsContent value="feed" className="space-y-6">
              {/* Post something */}
              <Card className="border-2 shadow-xl">
                <CardHeader>
                  <CardTitle className="text-xl">Share with the community</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Textarea 
                    placeholder="Share your progress, ask for support, or celebrate a win..."
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    rows={4}
                    className="resize-none"
                  />
                  <div className="flex justify-between items-center">
                    <div className="text-sm text-muted-foreground font-medium">
                      Posting to: <span className="text-primary">Quit Together India</span>
                    </div>
                    <Button className="gap-2 shadow-md hover:shadow-lg transition-all duration-300">
                      <Send className="h-4 w-4" />
                      Post
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Recent Posts */}
              <div className="space-y-5">
                {recentPosts.map((post) => (
                  <PostCard key={post.id} post={post} />
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </main>

      <Footer />
    </div>
  );
}