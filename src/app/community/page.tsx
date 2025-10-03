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
  <Card className="hover:border-primary transition-colors">
    <CardHeader>
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <CardTitle className="flex items-center gap-2">
            <Users className="h-5 w-5 text-primary" />
            {group.name}
          </CardTitle>
          <CardDescription className="mt-2">{group.description}</CardDescription>
        </div>
        {group.isJoined && (
          <Badge variant="secondary">Joined</Badge>
        )}
      </div>
    </CardHeader>
    <CardContent className="space-y-4">
      <div className="flex items-center justify-between text-sm">
        <div className="flex items-center gap-2 text-muted-foreground">
          <Users className="h-4 w-4" />
          <span>{group.members.toLocaleString()} members</span>
        </div>
        <Badge variant={
          group.activity === "Very Active" ? "default" :
          group.activity === "Active" ? "secondary" : "outline"
        }>
          {group.activity}
        </Badge>
      </div>
      <Button 
        className="w-full" 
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
  <Card className="hover:border-primary transition-colors">
    <CardHeader>
      <div className="flex items-center gap-3">
        <Avatar className="h-12 w-12">
          <AvatarFallback className="bg-primary text-primary-foreground">
            {buddy.avatar}
          </AvatarFallback>
        </Avatar>
        <div className="flex-1">
          <CardTitle className="text-lg">{buddy.name}</CardTitle>
          <div className="flex items-center gap-2 mt-1">
            <Badge variant="secondary" className="text-xs">
              {buddy.daysQuit} days quit
            </Badge>
            <div className={`w-2 h-2 rounded-full ${
              buddy.status === "Online" ? "bg-green-500" : "bg-amber-500"
            }`} />
          </div>
        </div>
      </div>
    </CardHeader>
    <CardContent className="space-y-4">
      <div className="flex items-center justify-between">
        <span className="text-sm text-muted-foreground">Match Score</span>
        <Badge className="bg-primary">{buddy.matchScore}%</Badge>
      </div>
      <div>
        <p className="text-sm text-muted-foreground mb-2">Interests:</p>
        <div className="flex flex-wrap gap-2">
          {buddy.interests.map((interest: string, i: number) => (
            <Badge key={i} variant="outline" className="text-xs">
              {interest}
            </Badge>
          ))}
        </div>
      </div>
      <Button className="w-full gap-2">
        <MessageCircle className="h-4 w-4" />
        Connect
      </Button>
    </CardContent>
  </Card>
));
BuddyCard.displayName = "BuddyCard";

// Memoized coach card
const CoachCard = memo(({ coach }: { coach: Coach }) => (
  <Card className="hover:border-primary transition-colors">
    <CardContent className="pt-6">
      <div className="flex flex-col md:flex-row gap-6">
        <Avatar className="h-24 w-24">
          <AvatarFallback className="bg-primary text-primary-foreground text-2xl">
            {coach.avatar}
          </AvatarFallback>
        </Avatar>
        
        <div className="flex-1 space-y-4">
          <div>
            <h3 className="text-xl font-bold">{coach.name}</h3>
            <p className="text-muted-foreground">{coach.title}</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-4 text-sm">
            <div>
              <p className="text-muted-foreground">Experience</p>
              <p className="font-bold">{coach.experience}</p>
            </div>
            <div>
              <p className="text-muted-foreground">Rating</p>
              <div className="flex items-center gap-1">
                <Star className="h-4 w-4 fill-amber-500 text-amber-500" />
                <span className="font-bold">{coach.rating}</span>
                <span className="text-muted-foreground">({coach.sessions} sessions)</span>
              </div>
            </div>
            <div>
              <p className="text-muted-foreground">Availability</p>
              <p className="font-bold text-green-600">{coach.availability}</p>
            </div>
          </div>
          
          <div className="flex gap-3">
            <Button className="gap-2">
              <Video className="h-4 w-4" />
              Book Video Session
            </Button>
            <Button variant="outline" className="gap-2">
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
  <Card className="hover:border-primary/50 transition-colors">
    <CardContent className="pt-6 space-y-4">
      <div className="flex items-start gap-3">
        <Avatar>
          <AvatarFallback className="bg-primary text-primary-foreground">
            {post.avatar}
          </AvatarFallback>
        </Avatar>
        <div className="flex-1">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-bold">{post.author}</p>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <span>{post.time}</span>
                <span>•</span>
                <span>{post.group}</span>
              </div>
            </div>
          </div>
          <p className="mt-3">{post.content}</p>
          <div className="flex items-center gap-6 mt-4">
            <Button variant="ghost" size="sm" className="gap-2">
              <ThumbsUp className="h-4 w-4" />
              <span>{post.likes}</span>
            </Button>
            <Button variant="ghost" size="sm" className="gap-2">
              <MessageCircle className="h-4 w-4" />
              <span>{post.comments}</span>
            </Button>
            <Button variant="ghost" size="sm" className="gap-2">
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
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-br from-primary/10 to-accent/10">
          <div className="container mx-auto px-4 text-center space-y-6">
            <Badge className="bg-primary/20 text-primary hover:bg-primary/30">
              Community & Support
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold">
              You're Not Alone in This Journey
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Connect with others who understand. Join support groups, find accountability buddies, and get expert guidance from Quit-Kit coaches.
            </p>
          </div>
        </section>

        <div className="container mx-auto px-4 space-y-8">
          <Tabs defaultValue="groups" className="space-y-6">
            <TabsList className="grid w-full grid-cols-4 lg:w-auto">
              <TabsTrigger value="groups">Groups</TabsTrigger>
              <TabsTrigger value="buddies">Find Buddy</TabsTrigger>
              <TabsTrigger value="coaches">Coaches</TabsTrigger>
              <TabsTrigger value="feed">Feed</TabsTrigger>
            </TabsList>

            {/* Groups Tab */}
            <TabsContent value="groups" className="space-y-6">
              <div className="flex gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input placeholder="Search groups..." className="pl-10" />
                </div>
                <Button variant="outline" className="gap-2">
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
            <TabsContent value="buddies" className="space-y-6">
              <Card className="border-2 border-primary/20 bg-gradient-to-br from-primary/5 to-accent/5">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <UserPlus className="h-5 w-5 text-primary" />
                    Buddy Matching System
                  </CardTitle>
                  <CardDescription>
                    Get matched with someone at a similar stage in their quit journey
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4">
                    Our algorithm matches you based on quit date, interests, location, and goals. 
                    Daily check-ins with your buddy increase success rates by 60%!
                  </p>
                  <Button className="gap-2">
                    <UserPlus className="h-4 w-4" />
                    Find My Quit Buddy
                  </Button>
                </CardContent>
              </Card>

              <div>
                <h3 className="text-xl font-bold mb-4">Suggested Buddies</h3>
                <div className="grid md:grid-cols-3 gap-6">
                  {buddies.map((buddy) => (
                    <BuddyCard key={buddy.id} buddy={buddy} />
                  ))}
                </div>
              </div>
            </TabsContent>

            {/* Coaches Tab */}
            <TabsContent value="coaches" className="space-y-6">
              <Card className="border-2 border-primary/20 bg-gradient-to-br from-primary/5 to-accent/5">
                <CardHeader>
                  <CardTitle>Expert Quit Coaches</CardTitle>
                  <CardDescription>
                    Get professional support from certified addiction specialists and quit coaches
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-4 text-sm">
                    <div className="flex items-center gap-2">
                      <Video className="h-4 w-4 text-primary" />
                      <span>1-on-1 video sessions</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MessageCircle className="h-4 w-4 text-primary" />
                      <span>24/7 chat support</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-primary" />
                      <span>Flexible scheduling</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Heart className="h-4 w-4 text-primary" />
                      <span>Personalized quit plans</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div className="space-y-6">
                {coaches.map((coach) => (
                  <CoachCard key={coach.id} coach={coach} />
                ))}
              </div>

              <Card className="border-2 border-amber-500/20">
                <CardHeader>
                  <CardTitle>Premium & Kit Subscribers</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">
                    Upgrade to Premium or Kit subscription to access unlimited coach sessions
                  </p>
                  <Button asChild>
                    <Link href="/plans" prefetch={true}>View Plans</Link>
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Feed Tab */}
            <TabsContent value="feed" className="space-y-6">
              {/* Post something */}
              <Card>
                <CardHeader>
                  <CardTitle>Share with the community</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Textarea 
                    placeholder="Share your progress, ask for support, or celebrate a win..."
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    rows={3}
                  />
                  <div className="flex justify-between items-center">
                    <div className="text-sm text-muted-foreground">
                      Posting to: Quit Together India
                    </div>
                    <Button className="gap-2">
                      <Send className="h-4 w-4" />
                      Post
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Recent Posts */}
              <div className="space-y-4">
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