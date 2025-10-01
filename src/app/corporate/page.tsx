"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { 
  Building2, 
  Users, 
  TrendingUp, 
  BarChart3,
  Check,
  Package,
  Award,
  Shield,
  Clock,
  DollarSign,
  Heart,
  Target
} from "lucide-react";

export default function CorporatePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-br from-primary/10 to-accent/10">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center space-y-6">
              <Badge className="bg-primary/20 text-primary hover:bg-primary/30">
                B2B Corporate Wellness Solution
              </Badge>
              <h1 className="text-4xl md:text-6xl font-bold">
                Help Your Employees Quit Smoking
              </h1>
              <p className="text-xl text-muted-foreground">
                Reduce healthcare costs, boost productivity, and show you care with Smart Quit Kit's corporate wellness program
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                <Button size="lg" className="text-lg">
                  Request Demo
                </Button>
                <Button size="lg" variant="outline">
                  Download Brochure
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-4 gap-8">
              <Card className="text-center border-2 border-primary/20">
                <CardContent className="pt-6">
                  <TrendingUp className="h-12 w-12 text-primary mx-auto mb-4" />
                  <div className="text-4xl font-bold text-primary">35%</div>
                  <p className="text-muted-foreground mt-2">Productivity Increase</p>
                </CardContent>
              </Card>
              <Card className="text-center border-2 border-primary/20">
                <CardContent className="pt-6">
                  <DollarSign className="h-12 w-12 text-primary mx-auto mb-4" />
                  <div className="text-4xl font-bold text-primary">₹2.5L</div>
                  <p className="text-muted-foreground mt-2">Avg. Healthcare Savings/Employee</p>
                </CardContent>
              </Card>
              <Card className="text-center border-2 border-primary/20">
                <CardContent className="pt-6">
                  <Heart className="h-12 w-12 text-primary mx-auto mb-4" />
                  <div className="text-4xl font-bold text-primary">70%</div>
                  <p className="text-muted-foreground mt-2">Employee Satisfaction</p>
                </CardContent>
              </Card>
              <Card className="text-center border-2 border-primary/20">
                <CardContent className="pt-6">
                  <Clock className="h-12 w-12 text-primary mx-auto mb-4" />
                  <div className="text-4xl font-bold text-primary">45%</div>
                  <p className="text-muted-foreground mt-2">Reduced Sick Days</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-20 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="text-center space-y-6 mb-16">
              <h2 className="text-3xl md:text-5xl font-bold">
                Why Companies Choose Smart Quit Kit
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Comprehensive smoking cessation program designed for corporate wellness
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <Card>
                <CardHeader>
                  <Package className="h-12 w-12 text-primary mb-4" />
                  <CardTitle>Complete Solution</CardTitle>
                  <CardDescription>
                    Physical quit kits + digital platform + professional support
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                      <span>Monthly kit delivery to employees</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                      <span>Gamified mobile & web app</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                      <span>Dedicated quit coaches</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <BarChart3 className="h-12 w-12 text-primary mb-4" />
                  <CardTitle>HR Analytics Dashboard</CardTitle>
                  <CardDescription>
                    Track program effectiveness with real-time data
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                      <span>Participation & engagement metrics</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                      <span>Success rates & quit progress</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                      <span>ROI & cost savings reports</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <Shield className="h-12 w-12 text-primary mb-4" />
                  <CardTitle>Privacy & Compliance</CardTitle>
                  <CardDescription>
                    HIPAA compliant with full data privacy
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                      <span>Anonymous employee data</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                      <span>Secure data encryption</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                      <span>Compliance with labor laws</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Pricing Tiers */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="text-center space-y-6 mb-16">
              <h2 className="text-3xl md:text-5xl font-bold">
                Corporate Pricing Plans
              </h2>
              <p className="text-xl text-muted-foreground">
                Flexible plans based on your company size
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              <Card className="border-2">
                <CardHeader>
                  <CardTitle>Starter</CardTitle>
                  <div className="mt-4">
                    <span className="text-4xl font-bold">₹799</span>
                    <span className="text-muted-foreground">/employee/month</span>
                  </div>
                  <CardDescription className="mt-2">
                    For companies with 10-50 employees
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <ul className="space-y-3">
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-primary mt-0.5" />
                      <span>Monthly Smart Quit Kit</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-primary mt-0.5" />
                      <span>Full app access</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-primary mt-0.5" />
                      <span>Basic HR dashboard</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-primary mt-0.5" />
                      <span>Email support</span>
                    </li>
                  </ul>
                  <Button className="w-full" variant="outline">
                    Contact Sales
                  </Button>
                </CardContent>
              </Card>

              <Card className="border-2 border-primary shadow-xl scale-105">
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <Badge className="bg-primary text-primary-foreground">Most Popular</Badge>
                </div>
                <CardHeader>
                  <CardTitle>Growth</CardTitle>
                  <div className="mt-4">
                    <span className="text-4xl font-bold">₹699</span>
                    <span className="text-muted-foreground">/employee/month</span>
                  </div>
                  <CardDescription className="mt-2">
                    For companies with 51-200 employees
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <ul className="space-y-3">
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-primary mt-0.5" />
                      <span>Everything in Starter</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-primary mt-0.5" />
                      <span>Advanced analytics dashboard</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-primary mt-0.5" />
                      <span>Dedicated account manager</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-primary mt-0.5" />
                      <span>Quarterly wellness reports</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-primary mt-0.5" />
                      <span>Priority support</span>
                    </li>
                  </ul>
                  <Button className="w-full">
                    Contact Sales
                  </Button>
                </CardContent>
              </Card>

              <Card className="border-2">
                <CardHeader>
                  <CardTitle>Enterprise</CardTitle>
                  <div className="mt-4">
                    <span className="text-4xl font-bold">Custom</span>
                  </div>
                  <CardDescription className="mt-2">
                    For companies with 200+ employees
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <ul className="space-y-3">
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-primary mt-0.5" />
                      <span>Everything in Growth</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-primary mt-0.5" />
                      <span>Custom integration (HRMS)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-primary mt-0.5" />
                      <span>On-site workshops</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-primary mt-0.5" />
                      <span>White-label option</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-primary mt-0.5" />
                      <span>24/7 dedicated support</span>
                    </li>
                  </ul>
                  <Button className="w-full" variant="outline">
                    Contact Sales
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* ROI Calculator */}
        <section className="py-20 bg-gradient-to-br from-primary/5 to-accent/5">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl">Calculate Your ROI</CardTitle>
                  <CardDescription>
                    See how much your company can save with Smart Quit Kit
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="text-sm font-medium mb-2 block">Number of Smoking Employees</label>
                      <Input type="number" placeholder="100" defaultValue="100" />
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-2 block">Average Cigarettes Per Day</label>
                      <Input type="number" placeholder="10" defaultValue="10" />
                    </div>
                  </div>

                  <div className="p-6 bg-primary/10 rounded-lg space-y-4">
                    <h4 className="font-bold text-lg">Estimated Annual Savings</h4>
                    <div className="grid md:grid-cols-3 gap-4">
                      <div>
                        <p className="text-sm text-muted-foreground">Healthcare Costs</p>
                        <p className="text-2xl font-bold text-primary">₹25,00,000</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Productivity Gains</p>
                        <p className="text-2xl font-bold text-primary">₹15,00,000</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Total ROI</p>
                        <p className="text-2xl font-bold text-primary">₹40,00,000</p>
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      *Based on industry averages and successful quit rates
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Contact Form */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl mx-auto">
              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl">Request a Demo</CardTitle>
                  <CardDescription>
                    Fill out the form and our team will contact you within 24 hours
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium mb-2 block">Your Name *</label>
                      <Input placeholder="John Doe" />
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-2 block">Company Name *</label>
                      <Input placeholder="Acme Inc." />
                    </div>
                  </div>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium mb-2 block">Work Email *</label>
                      <Input type="email" placeholder="john@company.com" />
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-2 block">Phone Number *</label>
                      <Input type="tel" placeholder="+91 98765 43210" />
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Number of Employees *</label>
                    <Input type="number" placeholder="100" />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Message</label>
                    <Textarea placeholder="Tell us about your wellness goals..." rows={4} />
                  </div>
                  <Button className="w-full" size="lg">
                    Submit Request
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-20 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="text-center space-y-6 mb-16">
              <h2 className="text-3xl md:text-5xl font-bold">
                Trusted by Leading Companies
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  company: "Tech Corp India",
                  person: "Priya Sharma, HR Director",
                  quote: "Smart Quit Kit helped 45% of our smoking employees quit within 6 months. The ROI was incredible!"
                },
                {
                  company: "Finance Solutions Ltd",
                  person: "Rahul Mehta, Wellness Manager",
                  quote: "The analytics dashboard gives us great insights. Employees love the gamification aspect."
                },
                {
                  company: "Manufacturing Co",
                  person: "Anita Patel, CEO",
                  quote: "This program shows our employees we care about their health. Morale and productivity are up significantly."
                }
              ].map((testimonial, i) => (
                <Card key={i}>
                  <CardContent className="pt-6">
                    <div className="flex items-center gap-2 mb-4">
                      {[...Array(5)].map((_, i) => (
                        <Award key={i} className="h-4 w-4 fill-amber-500 text-amber-500" />
                      ))}
                    </div>
                    <p className="text-muted-foreground mb-4 italic">"{testimonial.quote}"</p>
                    <div>
                      <p className="font-bold">{testimonial.person}</p>
                      <p className="text-sm text-muted-foreground">{testimonial.company}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}