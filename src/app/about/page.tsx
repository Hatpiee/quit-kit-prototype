"use client";

import { memo, useCallback, useState } from "react";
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
import Link from "next/link";

interface IconComponent {
  className?: string;
}

// Memoize value card component
const ValueCard = memo(({ icon: Icon, title, description }: { 
  icon: React.ComponentType<IconComponent>;
  title: string;
  description: string;
}) => (
  <Card>
    <CardHeader>
      <Icon className="h-12 w-12 text-primary mb-4" />
      <CardTitle>{title}</CardTitle>
      <CardDescription>{description}</CardDescription>
    </CardHeader>
  </Card>
));
ValueCard.displayName = "ValueCard";

// Memoize impact stat card
const ImpactStatCard = memo(({ value, label }: { value: string; label: string }) => (
  <Card className="text-center border-2 border-primary/20">
    <CardContent className="pt-6">
      <div className="text-4xl font-bold text-primary">{value}</div>
      <p className="text-muted-foreground mt-2">{label}</p>
    </CardContent>
  </Card>
));
ImpactStatCard.displayName = "ImpactStatCard";

// Memoize contact info card
const ContactInfoCard = memo(({ icon: Icon, title, children }: { 
  icon: React.ComponentType<IconComponent>;
  title: string;
  children: React.ReactNode;
}) => (
  <Card>
    <CardContent className="pt-6">
      <div className="flex items-start gap-4">
        <Icon className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
        <div>
          <h4 className="font-bold mb-1">{title}</h4>
          {children}
        </div>
      </div>
    </CardContent>
  </Card>
));
ContactInfoCard.displayName = "ContactInfoCard";

export default function AboutPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  }, []);

  const handleSubmit = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log("Form submitted:", formData);
  }, [formData]);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-br from-primary/10 to-accent/10">
          <div className="container mx-auto px-4 text-center space-y-6">
            <Badge className="bg-primary/20 text-primary hover:bg-primary/30">
              About Us
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold">
              Empowering Your Journey to Freedom
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Quit-Kit is India's first comprehensive smoking cessation platform that combines physical tools with smart digital tracking and community support.
            </p>
          </div>
        </section>

        {/* Mission Section */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <Card>
                <CardHeader>
                  <CardTitle className="text-3xl">Our Mission</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6 text-lg text-muted-foreground">
                  <p>
                    At Quit-Kit, we believe that quitting smoking shouldn't be a lonely, impossible battle. Our mission is to make evidence-based cessation tools accessible to every Indian smoker through an integrated platform that addresses both physical and psychological addiction.
                  </p>
                  <p>
                    We combine the best of behavioral science, gamification, peer support, and physical aids—all backed by expert coaching—to help you quit for good.
                  </p>
                  <p>
                    With over 100 million smokers in India and smoking-related diseases claiming countless lives annually, we're committed to being part of the solution. Quit-Kit isn't just an app or a box of products—it's a complete ecosystem designed to support you every step of the way.
                  </p>
                </CardContent>
              </Card>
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
                  loading="lazy"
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
              <ValueCard
                icon={Heart}
                title="Empathy First"
                description="We understand that quitting is hard. We're here to support, not judge."
              />
              <ValueCard
                icon={Target}
                title="Science-Backed"
                description="Every feature is designed based on addiction research and behavioral science."
              />
              <ValueCard
                icon={Users}
                title="Community Driven"
                description="We believe in the power of peer support and shared experiences."
              />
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
              <ImpactStatCard value="10,000+" label="Active Users" />
              <ImpactStatCard value="7,000+" label="Successfully Quit" />
              <ImpactStatCard value="₹10 Cr" label="Money Saved" />
              <ImpactStatCard value="50+" label="Corporate Partners" />
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="text-center space-y-6 mb-16">
              <h2 className="text-3xl md:text-5xl font-bold">
                Our Team
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Quit-Kit is built by a passionate team of health professionals, behavioral psychologists, and technology experts committed to helping you succeed.
              </p>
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
                  <ContactInfoCard icon={Mail} title="Email Us">
                    <p className="text-muted-foreground">info@smartquitkit.com</p>
                    <p className="text-muted-foreground">support@smartquitkit.com</p>
                  </ContactInfoCard>

                  <ContactInfoCard icon={Phone} title="Call Us">
                    <p className="text-muted-foreground">+91 1800-QUIT-NOW</p>
                    <p className="text-sm text-muted-foreground">Mon-Sat, 9 AM - 6 PM IST</p>
                  </ContactInfoCard>

                  <ContactInfoCard icon={MapPin} title="Visit Us">
                    <p className="text-muted-foreground">
                      Smart Quit Kit HQ<br />
                      Koramangala, Bangalore<br />
                      Karnataka 560034, India
                    </p>
                  </ContactInfoCard>
                </div>

                {/* Contact Form */}
                <Card>
                  <CardHeader>
                    <CardTitle>Send us a message</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div>
                        <label className="text-sm font-medium mb-2 block">Name *</label>
                        <Input 
                          name="name" 
                          placeholder="Your name" 
                          value={formData.name}
                          onChange={handleInputChange}
                          required
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium mb-2 block">Email *</label>
                        <Input 
                          type="email" 
                          name="email" 
                          placeholder="your@email.com"
                          value={formData.email}
                          onChange={handleInputChange}
                          required
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium mb-2 block">Subject *</label>
                        <Input 
                          name="subject" 
                          placeholder="How can we help?"
                          value={formData.subject}
                          onChange={handleInputChange}
                          required
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium mb-2 block">Message *</label>
                        <Textarea 
                          name="message" 
                          placeholder="Your message..." 
                          rows={4}
                          value={formData.message}
                          onChange={handleInputChange}
                          required
                        />
                      </div>
                      <Button type="submit" className="w-full">Send Message</Button>
                    </form>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 text-center space-y-8">
            <h2 className="text-3xl md:text-5xl font-bold">
              Ready to Start Your Journey?
            </h2>
            <p className="text-xl opacity-90 max-w-2xl mx-auto">
              Join thousands of Indians who chose Quit-Kit to quit smoking for good.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" asChild className="text-lg">
                <Link href="/register" prefetch={true}>Get Started Free</Link>
              </Button>
              <Button size="lg" variant="outline" className="text-lg border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary" asChild>
                <Link href="/plans" prefetch={true}>View Plans</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}