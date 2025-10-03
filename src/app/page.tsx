"use client";

import { memo, Suspense } from "react";
import dynamic from "next/dynamic";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { 
  Heart, 
  Users, 
  Smartphone, 
  Package, 
  Check,
  Sparkles,
  MessageCircle,
  BarChart3,
  Gift,
} from "lucide-react";
import Image from "next/image";

interface IconComponent {
  className?: string;
}

// Memoize feature cards to prevent re-renders
const FeatureCard = memo(({ icon: Icon, title, description }: { 
  icon: React.ComponentType<IconComponent>;
  title: string;
  description: string;
}) => (
  <Card className="transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
    <CardContent className="pt-6 space-y-3">
      <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
        <Icon className="h-6 w-6 text-primary" />
      </div>
      <h4 className="font-bold text-lg">{title}</h4>
      <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
    </CardContent>
  </Card>
));
FeatureCard.displayName = "FeatureCard";

// Memoize stat cards
const StatCard = memo(({ value, label }: { value: string, label: string }) => (
  <Card className="transition-all duration-300 hover:shadow-lg">
    <CardContent className="pt-6 text-center space-y-2">
      <div className="text-5xl font-bold bg-gradient-to-r from-destructive to-destructive/70 bg-clip-text text-transparent">{value}</div>
      <p className="text-muted-foreground font-medium">{label}</p>
    </CardContent>
  </Card>
));
StatCard.displayName = "StatCard";

// Memoize solution cards
const SolutionCard = memo(({ icon: Icon, title, features }: { 
  icon: React.ComponentType<IconComponent>;
  title: string;
  features: string[];
}) => (
  <Card className="border-2 hover:border-primary transition-all duration-300 hover:shadow-xl group">
    <CardContent className="pt-6 space-y-4">
      <div className="w-14 h-14 rounded-xl bg-primary/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
        <Icon className="h-7 w-7 text-primary" />
      </div>
      <h3 className="text-2xl font-bold">{title}</h3>
      <ul className="space-y-3 text-muted-foreground">
        {features.map((feature, i) => (
          <li key={i} className="flex items-start gap-2">
            <Check className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
            <span className="text-sm">{feature}</span>
          </li>
        ))}
      </ul>
    </CardContent>
  </Card>
));
SolutionCard.displayName = "SolutionCard";

// Memoize step cards
const StepCard = memo(({ step, title, desc, showLine }: { 
  step: string;
  title: string;
  desc: string;
  showLine: boolean;
}) => (
  <div className="relative">
    <div className="flex flex-col items-center text-center space-y-4">
      <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary to-primary/70 text-primary-foreground flex items-center justify-center text-3xl font-bold shadow-lg transition-transform duration-300 hover:scale-110">
        {step}
      </div>
      <h4 className="text-xl font-bold">{title}</h4>
      <p className="text-muted-foreground text-sm leading-relaxed">{desc}</p>
    </div>
    {showLine && (
      <div className="hidden md:block absolute top-10 left-[60%] w-[80%] h-0.5 bg-gradient-to-r from-primary/50 to-border" />
    )}
  </div>
));
StepCard.displayName = "StepCard";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      
      <main className="smooth-scroll">
        {/* Hero Section */}
        <section className="relative overflow-hidden py-16 md:py-28 bg-gradient-to-br from-primary/5 via-accent/5 to-background">
          <div className="absolute inset-0 bg-grid-pattern opacity-5" />
          <div className="container mx-auto px-4 relative z-10">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
                <Badge className="bg-primary/15 text-primary hover:bg-primary/25 border-primary/20 text-sm px-4 py-2">
                  🌍 Over 1 Billion Smokers Worldwide
                </Badge>
                <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text">
                  Quit Smoking with <span className="text-primary">Quit-Kit</span>
                </h1>
                <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
                  Combining smart technology with proven quit tools. Track progress, stay motivated, and get real support on your journey to freedom.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button size="lg" asChild className="text-lg shadow-lg hover:shadow-xl transition-all duration-300">
                    <Link href="/register" prefetch={true}>
                      Start Free Today
                    </Link>
                  </Button>
                  <Button size="lg" variant="outline" asChild className="text-lg hover:bg-accent transition-all duration-300">
                    <Link href="/plans" prefetch={true}>View Plans</Link>
                  </Button>
                </div>
              </div>
              <div className="relative animate-in fade-in slide-in-from-right-4 duration-700 delay-200">
                <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-accent/20 rounded-3xl blur-3xl" />
                <Image
                  src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/project-uploads/9b1f1eb5-9114-4f5b-b419-a2a3480a1a24/generated_images/modern-wellness-product-photography-show-ea63201e-20251003150151.jpg"
                  alt="Quit-Kit wellness products including herbal inhalers, patches, and stress relief tools"
                  width={600}
                  height={450}
                  className="rounded-3xl shadow-2xl relative z-10 w-full h-auto"
                  priority
                  quality={90}
                />
              </div>
            </div>
          </div>
        </section>

        {/* Problem Section */}
        <section className="py-20 md:py-28 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center space-y-8">
              <Badge variant="outline" className="text-base px-6 py-2 border-2">The Problem</Badge>
              <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold leading-tight">
                1 Billion People Smoke Worldwide
              </h2>
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
                Cigarette addiction is both physical and psychological. Current solutions like patches, therapy, or basic apps address only one side of the problem.
              </p>
              <div className="grid md:grid-cols-3 gap-6 pt-8">
                <StatCard value="100M+" label="Smokers in India" />
                <StatCard value="70%" label="Want to Quit" />
                <StatCard value="<10%" label="Actually Succeed" />
              </div>
            </div>
          </div>
        </section>

        {/* Solution Section */}
        <section className="py-20 md:py-28">
          <div className="container mx-auto px-4">
            <div className="text-center space-y-8 mb-16">
              <Badge variant="outline" className="text-base px-6 py-2 border-2">The Solution</Badge>
              <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold leading-tight">
                Physical Kit + Digital App + Support
              </h2>
              <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                More engaging than patches or therapy alone. Gamified quitting motivates consistency and builds lasting habits.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <SolutionCard
                icon={Package}
                title="Physical Kit"
                features={[
                  "Herbal inhalers & teas",
                  "Nicotine gums & patches",
                  "Stress-relief tools"
                ]}
              />
              <SolutionCard
                icon={Smartphone}
                title="Digital App"
                features={[
                  "Habit tracking & visualization",
                  "Gamification & streaks",
                  "AI craving support"
                ]}
              />
              <SolutionCard
                icon={Users}
                title="Community & Coaching"
                features={[
                  "Peer support groups",
                  "Buddy matching",
                  "Expert quit coaches"
                ]}
              />
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 md:py-28 bg-gradient-to-br from-primary/5 to-accent/5">
          <div className="container mx-auto px-4">
            <div className="text-center space-y-8 mb-16">
              <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold leading-tight">
                Everything You Need to Quit
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Comprehensive tools designed for your success
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <FeatureCard
                icon={BarChart3}
                title="Progress Tracking"
                description="Track money saved, days quit, and health improvements"
              />
              <FeatureCard
                icon={Sparkles}
                title="Gamification"
                description="Earn badges, maintain streaks, unlock achievements"
              />
              <FeatureCard
                icon={MessageCircle}
                title="AI Craving Support"
                description="Get instant help when cravings strike"
              />
              <FeatureCard
                icon={Gift}
                title="Rewards Marketplace"
                description="Redeem coins for wellness products and discounts"
              />
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="py-20 md:py-28">
          <div className="container mx-auto px-4">
            <div className="text-center space-y-8 mb-16">
              <Badge className="bg-primary/15 text-primary hover:bg-primary/25 border-primary/20 text-base px-6 py-2">
                Simple Process
              </Badge>
              <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold leading-tight">
                How Quit-Kit Works
              </h2>
              <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                Your personalized path to becoming smoke-free
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
              <StepCard step="1" title="Choose Your Plan" desc="Select Free app, Premium digital, or Full Kit subscription" showLine={true} />
              <StepCard step="2" title="Get Your Kit" desc="Receive physical tools and access digital platform" showLine={true} />
              <StepCard step="3" title="Track & Engage" desc="Log cravings, earn badges, join community" showLine={true} />
              <StepCard step="4" title="Stay Quit" desc="Build lasting habits with ongoing support" showLine={false} />
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 md:py-28 bg-gradient-to-br from-primary via-primary to-primary/90 text-primary-foreground relative overflow-hidden">
          <div className="absolute inset-0 bg-grid-pattern opacity-10" />
          <div className="container mx-auto px-4 text-center space-y-8 relative z-10">
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold leading-tight">
              Ready to Quit Smarter?
            </h2>
            <p className="text-lg md:text-xl opacity-95 max-w-2xl mx-auto leading-relaxed">
              Join thousands of Indians who've successfully quit smoking with Quit-Kit. Start your journey today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Button size="lg" variant="secondary" asChild className="text-lg shadow-xl hover:shadow-2xl transition-all duration-300">
                <Link href="/plans" prefetch={true}>View Pricing Plans</Link>
              </Button>
              <Button size="lg" variant="outline" className="text-lg border-2 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary transition-all duration-300" asChild>
                <Link href="/corporate" prefetch={true}>Corporate Wellness</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}