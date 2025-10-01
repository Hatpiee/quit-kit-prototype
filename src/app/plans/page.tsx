"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Check, X, Sparkles } from "lucide-react";
import Link from "next/link";

const plans = [
  {
    name: "Free",
    price: "₹0",
    period: "forever",
    description: "Start your quit journey with basic tools",
    features: [
      { name: "Cigarette/Craving Tracking", included: true },
      { name: "Basic Progress (money saved, days quit)", included: true },
      { name: "Streaks & Basic Badges", included: true },
      { name: "Limited Community Access (1 general group)", included: true },
      { name: "Basic Craving Relief (breathing, quotes)", included: true },
      { name: "Personalized Quit Plan", included: false },
      { name: "Quit Coach Access", included: false },
      { name: "Rewards Marketplace", included: false },
      { name: "Physical Tools", included: false },
      { name: "Corporate Sponsorship", included: false },
    ],
    cta: "Start Free",
    popular: false,
  },
  {
    name: "Premium",
    price: "₹499",
    period: "per month",
    description: "Unlock advanced features and support",
    features: [
      { name: "Cigarette/Craving Tracking", included: true },
      { name: "Detailed Health Metrics (lung capacity, CO reduction)", included: true },
      { name: "Exclusive Badges, Streak Insurance, Advances", included: true },
      { name: "Premium Groups + Buddy-matching", included: true },
      { name: "Guided Meditations & AI Craving Assistant", included: true },
      { name: "Personalized Digital Quit Plan", included: true },
      { name: "Limited Chat Support", included: true },
      { name: "Earn Coins, Redeem with Partners", included: true },
      { name: "Physical Tools", included: false },
      { name: "Corporate Sponsorship", included: false },
    ],
    cta: "Get Premium",
    popular: true,
  },
  {
    name: "Kit Subscription",
    price: "₹1,499",
    period: "per month",
    description: "Complete solution with physical tools",
    features: [
      { name: "Everything in Premium", included: true },
      { name: "Integrated Physical Kit Tracker", included: true },
      { name: "Extra Challenges Linked to Kit Usage", included: true },
      { name: "Premium + Expert Mentors", included: true },
      { name: "AI Support + Physical Stress Tools in Kit", included: true },
      { name: "Personalized Plan (Premium features)", included: true },
      { name: "1-on-1 Dedicated Coach (chat/video)", included: true },
      { name: "Monthly Smart Quit Kit (inhalers, gums, teas)", included: true },
      { name: "Physical Tools Included", included: true },
      { name: "Corporate Bulk-purchase Available", included: true },
    ],
    cta: "Get Full Kit",
    popular: false,
  },
];

export default function PlansPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-br from-primary/10 to-accent/10">
          <div className="container mx-auto px-4 text-center space-y-6">
            <Badge className="bg-primary/20 text-primary hover:bg-primary/30">
              Flexible Plans for Every Budget
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold">
              Choose Your Quit Plan
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Start free or unlock premium features. All plans designed to help you quit smoking for good.
            </p>
          </div>
        </section>

        {/* Pricing Cards */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
              {plans.map((plan, index) => (
                <Card 
                  key={index}
                  className={`relative ${
                    plan.popular 
                      ? 'border-2 border-primary shadow-2xl scale-105' 
                      : 'border'
                  }`}
                >
                  {plan.popular && (
                    <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                      <Badge className="bg-primary text-primary-foreground flex items-center gap-1 px-4 py-1">
                        <Sparkles className="h-3 w-3" />
                        Most Popular
                      </Badge>
                    </div>
                  )}
                  
                  <CardHeader className="space-y-4 pb-6">
                    <CardTitle className="text-2xl">{plan.name}</CardTitle>
                    <div className="space-y-2">
                      <div className="flex items-baseline gap-2">
                        <span className="text-4xl font-bold">{plan.price}</span>
                        <span className="text-muted-foreground">/{plan.period}</span>
                      </div>
                    </div>
                    <CardDescription>{plan.description}</CardDescription>
                  </CardHeader>

                  <CardContent className="space-y-6">
                    <ul className="space-y-3">
                      {plan.features.map((feature, i) => (
                        <li key={i} className="flex items-start gap-3">
                          {feature.included ? (
                            <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                          ) : (
                            <X className="h-5 w-5 text-muted-foreground flex-shrink-0 mt-0.5" />
                          )}
                          <span className={feature.included ? '' : 'text-muted-foreground'}>
                            {feature.name}
                          </span>
                        </li>
                      ))}
                    </ul>

                    <Button 
                      className="w-full" 
                      variant={plan.popular ? "default" : "outline"}
                      size="lg"
                      asChild
                    >
                      <Link href="/dashboard">{plan.cta}</Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Comparison Table */}
        <section className="py-20 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="text-center space-y-6 mb-12">
              <h2 className="text-3xl md:text-5xl font-bold">
                Detailed Feature Comparison
              </h2>
              <p className="text-xl text-muted-foreground">
                See exactly what's included in each plan
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full bg-card rounded-lg border">
                <thead>
                  <tr className="border-b">
                    <th className="text-left p-4 font-bold">Feature / Service</th>
                    <th className="text-center p-4 font-bold">Free Plan</th>
                    <th className="text-center p-4 font-bold bg-primary/5">
                      Premium Plan
                      <div className="text-sm font-normal text-muted-foreground">(₹499/month)</div>
                    </th>
                    <th className="text-center p-4 font-bold">
                      Kit Subscription
                      <div className="text-sm font-normal text-muted-foreground">(₹1,499/month)</div>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b">
                    <td className="p-4">Cigarette/Craving Tracking</td>
                    <td className="text-center p-4"><Check className="h-5 w-5 text-primary mx-auto" /></td>
                    <td className="text-center p-4 bg-primary/5"><Check className="h-5 w-5 text-primary mx-auto" /></td>
                    <td className="text-center p-4"><Check className="h-5 w-5 text-primary mx-auto" /></td>
                  </tr>
                  <tr className="border-b">
                    <td className="p-4">Progress Visualization</td>
                    <td className="text-center p-4 text-sm">Basic (money saved, days quit)</td>
                    <td className="text-center p-4 bg-primary/5 text-sm">Detailed health metrics (lung capacity, CO reduction)</td>
                    <td className="text-center p-4 text-sm">Integrated with physical kit tracker card</td>
                  </tr>
                  <tr className="border-b">
                    <td className="p-4">Gamification</td>
                    <td className="text-center p-4 text-sm">Streaks, basic badges</td>
                    <td className="text-center p-4 bg-primary/5 text-sm">Exclusive badges, streak insurance, advances</td>
                    <td className="text-center p-4 text-sm">Extra challenges linked to kit usage</td>
                  </tr>
                  <tr className="border-b">
                    <td className="p-4">Community Support</td>
                    <td className="text-center p-4 text-sm">Limited access to one general group</td>
                    <td className="text-center p-4 bg-primary/5 text-sm">Premium groups + buddy-matching</td>
                    <td className="text-center p-4 text-sm">Premium + expert mentors</td>
                  </tr>
                  <tr className="border-b">
                    <td className="p-4">Craving Relief Tools</td>
                    <td className="text-center p-4 text-sm">Basic (breathing, motivational quotes)</td>
                    <td className="text-center p-4 bg-primary/5 text-sm">Guided meditations, AI craving assistant</td>
                    <td className="text-center p-4 text-sm">AI support + physical stress tools in kit</td>
                  </tr>
                  <tr className="border-b">
                    <td className="p-4">Quit Plan</td>
                    <td className="text-center p-4"><X className="h-5 w-5 text-muted-foreground mx-auto" /></td>
                    <td className="text-center p-4 bg-primary/5 text-sm">Personalized digital quit plan</td>
                    <td className="text-center p-4 text-sm">Enhanced with kit integration</td>
                  </tr>
                  <tr className="border-b">
                    <td className="p-4">Quit Coach Access</td>
                    <td className="text-center p-4"><X className="h-5 w-5 text-muted-foreground mx-auto" /></td>
                    <td className="text-center p-4 bg-primary/5 text-sm">Limited chat support</td>
                    <td className="text-center p-4 text-sm">1-on-1 dedicated coach (chat/video)</td>
                  </tr>
                  <tr className="border-b">
                    <td className="p-4">Rewards Marketplace</td>
                    <td className="text-center p-4"><X className="h-5 w-5 text-muted-foreground mx-auto" /></td>
                    <td className="text-center p-4 bg-primary/5 text-sm">Earn coins, redeem discounts with partners</td>
                    <td className="text-center p-4 text-sm">Monthly Quit-Kit (herbal inhalers, gums/patches, teas, stress busters)</td>
                  </tr>
                  <tr className="border-b">
                    <td className="p-4">Physical Tools</td>
                    <td className="text-center p-4"><X className="h-5 w-5 text-muted-foreground mx-auto" /></td>
                    <td className="text-center p-4 bg-primary/5"><X className="h-5 w-5 text-muted-foreground mx-auto" /></td>
                    <td className="text-center p-4"><Check className="h-5 w-5 text-primary mx-auto" /></td>
                  </tr>
                  <tr>
                    <td className="p-4">Corporate Sponsorship</td>
                    <td className="text-center p-4"><X className="h-5 w-5 text-muted-foreground mx-auto" /></td>
                    <td className="text-center p-4 bg-primary/5"><X className="h-5 w-5 text-muted-foreground mx-auto" /></td>
                    <td className="text-center p-4 text-sm">Companies can bulk-purchase kits for employees</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-20">
          <div className="container mx-auto px-4 max-w-3xl">
            <div className="text-center space-y-6 mb-12">
              <h2 className="text-3xl md:text-5xl font-bold">
                Frequently Asked Questions
              </h2>
            </div>

            <div className="space-y-6">
              {[
                {
                  q: "Can I switch plans anytime?",
                  a: "Yes! You can upgrade or downgrade your plan at any time. Changes take effect at the start of your next billing cycle."
                },
                {
                  q: "What's included in the physical kit?",
                  a: "The Quit-Kit includes herbal inhalers, nicotine patches/gums, herbal teas, stress-relief tools, and motivational materials delivered monthly."
                },
                {
                  q: "Is there a money-back guarantee?",
                  a: "Yes, we offer a 30-day money-back guarantee for Premium and Kit subscriptions if you're not satisfied."
                },
                {
                  q: "How does the AI craving support work?",
                  a: "Our AI assistant provides instant personalized support when cravings strike, including breathing exercises, distraction techniques, and motivational messages."
                },
                {
                  q: "Can companies purchase kits for employees?",
                  a: "Absolutely! We offer special corporate wellness packages with bulk discounts and analytics dashboards for HR teams. Contact us for more details."
                }
              ].map((faq, i) => (
                <Card key={i}>
                  <CardHeader>
                    <CardTitle className="text-xl">{faq.q}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{faq.a}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 text-center space-y-8">
            <h2 className="text-3xl md:text-5xl font-bold">
              Ready to Start Your Quit Journey?
            </h2>
            <p className="text-xl opacity-90 max-w-2xl mx-auto">
              Join thousands of Indians who chose Quit-Kit. Start free or go premium today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" asChild className="text-lg">
                <Link href="/dashboard">Start Free Now</Link>
              </Button>
              <Button size="lg" variant="outline" className="text-lg border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary" asChild>
                <Link href="/corporate">Corporate Plans</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}