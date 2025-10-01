"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { 
  Heart, 
  Target, 
  Users, 
  TrendingUp,
  Mail,
  Phone,
  MapPin,
  MessageCircle,
  HelpCircle,
  AlertCircle
} from "lucide-react";

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        {/* Mission Section */}
        <section className="py-20 bg-gradient-to-br from-primary/10 to-accent/10">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center space-y-6">
              <Badge className="bg-primary/20 text-primary hover:bg-primary/30">
                Our Mission
              </Badge>
              <h1 className="text-4xl md:text-6xl font-bold">
                Making Quitting Smoking Easy, Engaging, and Effective
              </h1>
              <p className="text-xl text-muted-foreground">
                We're on a mission to help 10 million Indians quit smoking by combining physical products, 
                digital innovation, and human support.
              </p>
            </div>
          </div>
        </section>

        {/* Story Section */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <h2 className="text-3xl md:text-5xl font-bold">Our Story</h2>
                <p className="text-muted-foreground">
                  Smart Quit Kit was founded in 2024 after our founder lost a family member to smoking-related illness. 
                  We realized that existing solutions only addressed one part of the problem—either the physical addiction 
                  or the psychological habit, but rarely both.
                </p>
                <p className="text-muted-foreground">
                  We created a holistic solution that combines:
                </p>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2">
                    <Heart className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span><strong>Physical tools</strong> to replace the habit and manage cravings</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Heart className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span><strong>Digital platform</strong> with gamification to keep you motivated</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Heart className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span><strong>Community support</strong> because quitting together is easier</span>
                  </li>
                </ul>
              </div>
              <div className="relative">
                <img 
                  src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&h=600&fit=crop" 
                  alt="Team collaboration"
                  className="rounded-2xl shadow-2xl"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-20 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="text-center space-y-6 mb-16">
              <h2 className="text-3xl md:text-5xl font-bold">
                Our Values
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <Card>
                <CardHeader>
                  <Heart className="h-12 w-12 text-primary mb-4" />
                  <CardTitle>Empathy First</CardTitle>
                  <CardDescription>
                    We understand that quitting is hard. We're here to support, not judge.
                  </CardDescription>
                </CardHeader>
              </Card>

              <Card>
                <CardHeader>
                  <Target className="h-12 w-12 text-primary mb-4" />
                  <CardTitle>Science-Backed</CardTitle>
                  <CardDescription>
                    Every feature is designed based on addiction research and behavioral science.
                  </CardDescription>
                </CardHeader>
              </Card>

              <Card>
                <CardHeader>
                  <Users className="h-12 w-12 text-primary mb-4" />
                  <CardTitle>Community Driven</CardTitle>
                  <CardDescription>
                    We believe in the power of peer support and shared experiences.
                  </CardDescription>
                </CardHeader>
              </Card>
            </div>
          </div>
        </section>

        {/* Impact Section */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="text-center space-y-6 mb-16">
              <h2 className="text-3xl md:text-5xl font-bold">
                Our Impact
              </h2>
              <p className="text-xl text-muted-foreground">
                Helping Indians quit smoking, one day at a time
              </p>
            </div>

            <div className="grid md:grid-cols-4 gap-8">
              <Card className="text-center border-2 border-primary/20">
                <CardContent className="pt-6">
                  <div className="text-4xl font-bold text-primary">10,000+</div>
                  <p className="text-muted-foreground mt-2">Active Users</p>
                </CardContent>
              </Card>
              <Card className="text-center border-2 border-primary/20">
                <CardContent className="pt-6">
                  <div className="text-4xl font-bold text-primary">7,000+</div>
                  <p className="text-muted-foreground mt-2">Successfully Quit</p>
                </CardContent>
              </Card>
              <Card className="text-center border-2 border-primary/20">
                <CardContent className="pt-6">
                  <div className="text-4xl font-bold text-primary">₹10 Cr</div>
                  <p className="text-muted-foreground mt-2">Money Saved</p>
                </CardContent>
              </Card>
              <Card className="text-center border-2 border-primary/20">
                <CardContent className="pt-6">
                  <div className="text-4xl font-bold text-primary">50+</div>
                  <p className="text-muted-foreground mt-2">Corporate Partners</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section id="faq" className="py-20 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto">
              <div className="text-center space-y-6 mb-12">
                <HelpCircle className="h-12 w-12 text-primary mx-auto" />
                <h2 className="text-3xl md:text-5xl font-bold">
                  Frequently Asked Questions
                </h2>
              </div>

              <Accordion type="single" collapsible className="space-y-4">
                <AccordionItem value="item-1">
                  <AccordionTrigger className="text-left">
                    What's included in the Smart Quit Kit?
                  </AccordionTrigger>
                  <AccordionContent>
                    Each monthly kit includes: herbal inhalers (3-pack), nicotine patches or gums, 
                    herbal teas (7-day supply), stress-relief tools (fidget items), motivational cards, 
                    and progress tracking materials. Digital access to our app is included with all plans.
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="item-2">
                  <AccordionTrigger className="text-left">
                    How long does it take to quit smoking with Smart Quit Kit?
                  </AccordionTrigger>
                  <AccordionContent>
                    Every journey is unique, but most users see significant progress within 3-6 months. 
                    Our data shows 70% of active users successfully quit within 6 months. The gamification 
                    and community support help maintain long-term success.
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="item-3">
                  <AccordionTrigger className="text-left">
                    Can I cancel my subscription anytime?
                  </AccordionTrigger>
                  <AccordionContent>
                    Yes! All our plans are month-to-month with no long-term commitment. You can cancel 
                    anytime from your account settings. We'll continue your access until the end of your 
                    current billing period.
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="item-4">
                  <AccordionTrigger className="text-left">
                    Is the app available on both iOS and Android?
                  </AccordionTrigger>
                  <AccordionContent>
                    Yes! Smart Quit Kit is available as a web app (works on any browser), iOS app 
                    (App Store), and Android app (Play Store). All your data syncs across devices.
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="item-5">
                  <AccordionTrigger className="text-left">
                    Do you offer international shipping?
                  </AccordionTrigger>
                  <AccordionContent>
                    Currently, we only ship within India. However, our digital-only Premium plan is 
                    available worldwide. We're working on expanding international shipping soon.
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="item-6">
                  <AccordionTrigger className="text-left">
                    What if I have a relapse?
                  </AccordionTrigger>
                  <AccordionContent>
                    Relapses are a normal part of the quitting journey. We have a dedicated relapse 
                    support section, 24/7 community access, and you can use Streak Insurance (Premium feature) 
                    once per month to protect your progress. Remember: a slip is not a failure, it's a 
                    learning opportunity.
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="item-7">
                  <AccordionTrigger className="text-left">
                    Are the products safe? Do I need a prescription?
                  </AccordionTrigger>
                  <AccordionContent>
                    All our products are safe, natural, and don't require a prescription. The herbal 
                    inhalers and teas are made from Ayurvedic ingredients. Nicotine patches/gums are 
                    optional and follow international safety standards. Consult your doctor if you're 
                    pregnant or have specific health conditions.
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
          </div>
        </section>

        {/* Relapse Support */}
        <section id="relapse" className="py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <Card className="border-2 border-primary/20">
                <CardHeader>
                  <AlertCircle className="h-12 w-12 text-primary mb-4" />
                  <CardTitle className="text-2xl">Relapse Support</CardTitle>
                  <CardDescription>
                    Having a tough moment? You're not alone.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <p className="text-muted-foreground">
                    Relapsing doesn't mean you've failed. It's a normal part of the quitting journey. 
                    Here's what to do:
                  </p>
                  
                  <div className="grid md:grid-cols-2 gap-4">
                    <Card className="bg-muted/50">
                      <CardContent className="pt-6">
                        <h4 className="font-bold mb-2">Immediate Actions</h4>
                        <ul className="space-y-2 text-sm">
                          <li>• Don't beat yourself up</li>
                          <li>• Use a craving relief tool</li>
                          <li>• Reach out to your quit buddy</li>
                          <li>• Log it in the app</li>
                        </ul>
                      </CardContent>
                    </Card>
                    
                    <Card className="bg-muted/50">
                      <CardContent className="pt-6">
                        <h4 className="font-bold mb-2">Get Help</h4>
                        <ul className="space-y-2 text-sm">
                          <li>• Join a support group chat</li>
                          <li>• Book a coach session</li>
                          <li>• Use Streak Insurance</li>
                          <li>• Read success stories</li>
                        </ul>
                      </CardContent>
                    </Card>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4">
                    <Button className="gap-2">
                      <MessageCircle className="h-4 w-4" />
                      Talk to Community Now
                    </Button>
                    <Button variant="outline" className="gap-2">
                      <Phone className="h-4 w-4" />
                      Emergency Coach Call
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-20 bg-gradient-to-br from-primary/5 to-accent/5">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="text-center space-y-6 mb-12">
                <h2 className="text-3xl md:text-5xl font-bold">
                  Get In Touch
                </h2>
                <p className="text-xl text-muted-foreground">
                  Have questions? We're here to help.
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                {/* Contact Info */}
                <div className="space-y-6">
                  <Card>
                    <CardContent className="pt-6">
                      <div className="flex items-start gap-4">
                        <Mail className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                        <div>
                          <h4 className="font-bold mb-1">Email Us</h4>
                          <p className="text-muted-foreground">info@smartquitkit.com</p>
                          <p className="text-muted-foreground">support@smartquitkit.com</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="pt-6">
                      <div className="flex items-start gap-4">
                        <Phone className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                        <div>
                          <h4 className="font-bold mb-1">Call Us</h4>
                          <p className="text-muted-foreground">+91 1800-QUIT-NOW</p>
                          <p className="text-sm text-muted-foreground">Mon-Sat, 9 AM - 6 PM IST</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="pt-6">
                      <div className="flex items-start gap-4">
                        <MapPin className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                        <div>
                          <h4 className="font-bold mb-1">Visit Us</h4>
                          <p className="text-muted-foreground">
                            Smart Quit Kit HQ<br />
                            Koramangala, Bangalore<br />
                            Karnataka 560034, India
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Contact Form */}
                <Card>
                  <CardHeader>
                    <CardTitle>Send us a message</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <label className="text-sm font-medium mb-2 block">Name *</label>
                      <Input placeholder="Your name" />
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-2 block">Email *</label>
                      <Input type="email" placeholder="your@email.com" />
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-2 block">Subject *</label>
                      <Input placeholder="How can we help?" />
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-2 block">Message *</label>
                      <Textarea placeholder="Your message..." rows={4} />
                    </div>
                    <Button className="w-full">Send Message</Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}