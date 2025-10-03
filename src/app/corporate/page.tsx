"use client";

import { memo, useCallback, useState, useMemo } from "react";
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
import Link from "next/link";

interface IconComponent {
  className?: string;
}

interface Feature {
  icon: React.ComponentType<IconComponent>;
  title: string;
  description: string;
  features: string[];
}

interface PricingPlan {
  name: string;
  price: string;
  period?: string;
  description: string;
  features: string[];
}

interface Testimonial {
  company: string;
  person: string;
  quote: string;
}

// Memoize stat card
const StatCard = memo(({ icon: Icon, value, label }: { 
  icon: React.ComponentType<IconComponent>;
  value: string;
  label: string;
}) => (
  <Card className="text-center border-2 border-primary/20 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 hover:border-primary/40">
    <CardContent className="pt-8 pb-8">
      <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center mx-auto mb-4 shadow-lg">
        <Icon className="h-8 w-8 text-primary-foreground" />
      </div>
      <div className="text-5xl font-bold bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent mb-2">{value}</div>
      <p className="text-muted-foreground font-medium">{label}</p>
    </CardContent>
  </Card>
));
StatCard.displayName = "StatCard";

// Memoize feature card
const FeatureCard = memo(({ icon: Icon, title, description, features }: Feature) => (
  <Card className="transition-all duration-300 hover:shadow-xl hover:-translate-y-1 border-2 hover:border-primary/30">
    <CardHeader className="space-y-5">
      <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center shadow-md">
        <Icon className="h-8 w-8 text-primary" />
      </div>
      <div>
        <CardTitle className="text-2xl mb-2">{title}</CardTitle>
        <CardDescription className="text-base leading-relaxed">{description}</CardDescription>
      </div>
    </CardHeader>
    <CardContent>
      <ul className="space-y-3">
        {features.map((feature, i) => (
          <li key={i} className="flex items-start gap-3">
            <Check className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
            <span className="text-sm leading-relaxed">{feature}</span>
          </li>
        ))}
      </ul>
    </CardContent>
  </Card>
));
FeatureCard.displayName = "FeatureCard";

// Memoize pricing card
const PricingCard = memo(({ plan, popular }: { plan: PricingPlan; popular: boolean }) => (
  <Card className={`relative border-2 transition-all duration-300 hover:shadow-2xl ${popular ? 'border-primary shadow-2xl scale-105 hover:scale-110' : 'hover:border-primary/40 hover:-translate-y-1'}`}>
    {popular && (
      <div className="absolute -top-5 left-1/2 transform -translate-x-1/2">
        <Badge className="bg-gradient-to-r from-primary to-primary/80 text-primary-foreground text-sm px-6 py-2 shadow-lg">
          Most Popular
        </Badge>
      </div>
    )}
    <CardHeader className="space-y-6 pt-8">
      <div>
        <CardTitle className="text-2xl mb-2">{plan.name}</CardTitle>
        <div className="mt-6">
          <span className="text-5xl font-bold bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">{plan.price}</span>
          {plan.period && <span className="text-muted-foreground text-lg">/{plan.period}</span>}
        </div>
        <CardDescription className="mt-4 text-base">{plan.description}</CardDescription>
      </div>
    </CardHeader>
    <CardContent className="space-y-6">
      <ul className="space-y-4">
        {plan.features.map((feature: string, i: number) => (
          <li key={i} className="flex items-start gap-3">
            <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
              <Check className="h-4 w-4 text-primary" />
            </div>
            <span className="text-sm leading-relaxed">{feature}</span>
          </li>
        ))}
      </ul>
      <Button 
        className="w-full h-12 text-base shadow-md hover:shadow-lg transition-all duration-300" 
        variant={popular ? "default" : "outline"}
      >
        Contact Sales
      </Button>
    </CardContent>
  </Card>
));
PricingCard.displayName = "PricingCard";

// Memoize testimonial card
const TestimonialCard = memo(({ company, person, quote }: Testimonial) => (
  <Card className="transition-all duration-300 hover:shadow-xl hover:-translate-y-1 border-2 hover:border-primary/30">
    <CardContent className="pt-8 space-y-5">
      <div className="flex items-center gap-1.5 mb-4">
        {[...Array(5)].map((_, i) => (
          <Award key={i} className="h-5 w-5 fill-amber-500 text-amber-500" />
        ))}
      </div>
      <p className="text-muted-foreground text-base leading-relaxed italic">"{quote}"</p>
      <div className="pt-4 border-t">
        <p className="font-bold text-lg">{person}</p>
        <p className="text-sm text-muted-foreground mt-1">{company}</p>
      </div>
    </CardContent>
  </Card>
));
TestimonialCard.displayName = "TestimonialCard";

export default function CorporatePage() {
  const [employees, setEmployees] = useState(100);
  const [cigarettesPerDay, setCigarettesPerDay] = useState(10);
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    employeeCount: "",
    message: ""
  });

  // Memoize ROI calculations
  const roiCalculations = useMemo(() => ({
    healthcare: employees * 25000,
    productivity: employees * 15000,
    total: employees * 40000
  }), [employees]);

  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  }, []);

  const handleSubmit = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
  }, [formData]);

  const features = useMemo(() => [
    {
      icon: Package,
      title: "Complete Solution",
      description: "Physical quit kits + digital platform + professional support",
      features: [
        "Monthly kit delivery to employees",
        "Gamified mobile & web app",
        "Dedicated quit coaches"
      ]
    },
    {
      icon: BarChart3,
      title: "HR Analytics Dashboard",
      description: "Track program effectiveness with real-time data",
      features: [
        "Participation & engagement metrics",
        "Success rates & quit progress",
        "ROI & cost savings reports"
      ]
    },
    {
      icon: Shield,
      title: "Privacy & Compliance",
      description: "HIPAA compliant with full data privacy",
      features: [
        "Anonymous employee data",
        "Secure data encryption",
        "Compliance with labor laws"
      ]
    }
  ], []);

  const testimonials = useMemo(() => [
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
  ], []);

  return (
    <div className="min-h-screen">
      <Header />
      
      <main className="smooth-scroll">
        {/* Hero Section */}
        <section className="relative overflow-hidden py-20 md:py-28 bg-gradient-to-br from-primary/10 via-accent/10 to-primary/5">
          <div className="absolute inset-0 bg-grid-pattern opacity-5" />
          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-4xl mx-auto text-center space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
              <Badge className="bg-primary/20 text-primary hover:bg-primary/30 border-primary/30 text-sm px-5 py-2">
                <Building2 className="h-3.5 w-3.5 mr-1.5" />
                Corporate Wellness
              </Badge>
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight">
                Quit-Kit for <span className="bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">Business</span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
                Help your employees quit smoking with India's most comprehensive cessation program. Reduce healthcare costs, boost productivity, and show you care.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
                <Button size="lg" asChild className="text-lg shadow-xl hover:shadow-2xl transition-all duration-300">
                  <Link href="#contact" prefetch={false}>Request Demo</Link>
                </Button>
                <Button size="lg" variant="outline" asChild className="text-lg hover:bg-accent transition-all duration-300">
                  <Link href="#pricing" prefetch={false}>View Pricing</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-20 md:py-28">
          <div className="container mx-auto px-4">
            <div className="text-center space-y-6 mb-12">
              <h2 className="text-3xl md:text-5xl font-bold">Impact on Your Business</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Real results from companies that invested in employee wellness
              </p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <StatCard icon={TrendingUp} value="35%" label="Productivity Increase" />
              <StatCard icon={DollarSign} value="₹2.5L" label="Avg. Healthcare Savings/Employee" />
              <StatCard icon={Heart} value="70%" label="Employee Satisfaction" />
              <StatCard icon={Clock} value="45%" label="Reduced Sick Days" />
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-20 md:py-28 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="text-center space-y-8 mb-16">
              <h2 className="text-3xl md:text-5xl font-bold">
                Why Companies Choose Quit-Kit
              </h2>
              <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                Comprehensive smoking cessation program designed for corporate wellness
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {features.map((feature, i) => (
                <FeatureCard key={i} {...feature} />
              ))}
            </div>
          </div>
        </section>

        {/* Pricing Tiers */}
        <section id="pricing" className="py-20 md:py-28">
          <div className="container mx-auto px-4">
            <div className="text-center space-y-8 mb-16">
              <h2 className="text-3xl md:text-5xl font-bold">
                Corporate Pricing Plans
              </h2>
              <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
                Flexible plans based on your company size and needs
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              <PricingCard 
                plan={{ 
                  name: "Starter", 
                  price: "₹799", 
                  period: "/employee/month",
                  description: "Perfect for companies with 10-50 employees",
                  features: [
                    "Monthly Smart Quit Kit delivery",
                    "Full app access for all employees",
                    "Basic HR analytics dashboard",
                    "Email support"
                  ]
                }} 
                popular={false}
              />

              <PricingCard 
                plan={{ 
                  name: "Growth", 
                  price: "₹699", 
                  period: "/employee/month",
                  description: "Ideal for growing companies with 51-200 employees",
                  features: [
                    "Everything in Starter plan",
                    "Advanced analytics dashboard",
                    "Dedicated account manager",
                    "Quarterly wellness reports",
                    "Priority support channel"
                  ]
                }} 
                popular={true}
              />

              <PricingCard 
                plan={{ 
                  name: "Enterprise", 
                  price: "Custom", 
                  period: "",
                  description: "Tailored for large organizations with 200+ employees",
                  features: [
                    "Everything in Growth plan",
                    "Custom HRMS integration",
                    "On-site workshops & seminars",
                    "White-label option available",
                    "24/7 dedicated support team"
                  ]
                }} 
                popular={false}
              />
            </div>
          </div>
        </section>

        {/* ROI Calculator */}
        <section className="py-20 md:py-28 bg-gradient-to-br from-primary/10 to-accent/5">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <Card className="border-2 border-primary/20 shadow-2xl">
                <CardHeader className="space-y-4">
                  <CardTitle className="text-3xl flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                      <Target className="h-6 w-6 text-primary" />
                    </div>
                    Calculate Your ROI
                  </CardTitle>
                  <CardDescription className="text-base">
                    See how much your company can save with Quit-Kit corporate program
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-8">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="text-sm font-medium mb-3 block">Number of Smoking Employees</label>
                      <Input 
                        type="number" 
                        placeholder="100" 
                        value={employees}
                        onChange={(e) => setEmployees(Number(e.target.value))}
                        className="h-12"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-3 block">Average Cigarettes Per Day</label>
                      <Input 
                        type="number" 
                        placeholder="10" 
                        value={cigarettesPerDay}
                        onChange={(e) => setCigarettesPerDay(Number(e.target.value))}
                        className="h-12"
                      />
                    </div>
                  </div>

                  <div className="p-8 bg-gradient-to-br from-primary/10 to-accent/5 rounded-xl space-y-6 border-2 border-primary/20 shadow-inner">
                    <h4 className="font-bold text-2xl">Estimated Annual Savings</h4>
                    <div className="grid md:grid-cols-3 gap-6">
                      {[
                        { label: "Healthcare Costs", value: `₹${roiCalculations.healthcare.toLocaleString('en-IN')}`, icon: Heart },
                        { label: "Productivity Gains", value: `₹${roiCalculations.productivity.toLocaleString('en-IN')}`, icon: TrendingUp },
                        { label: "Total ROI", value: `₹${roiCalculations.total.toLocaleString('en-IN')}`, icon: DollarSign }
                      ].map((item, i) => (
                        <div key={i} className="p-5 bg-background rounded-lg shadow-md border">
                          <div className="flex items-center gap-2 mb-3">
                            <item.icon className="h-5 w-5 text-primary" />
                            <p className="text-sm text-muted-foreground font-medium">{item.label}</p>
                          </div>
                          <p className="text-3xl font-bold bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">{item.value}</p>
                        </div>
                      ))}
                    </div>
                    <p className="text-sm text-muted-foreground text-center pt-4">
                      *Based on industry averages and successful quit rates from our corporate partners
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Contact Form */}
        <section id="contact" className="py-20 md:py-28">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto">
              <Card className="border-2 shadow-2xl">
                <CardHeader className="space-y-4 text-center">
                  <CardTitle className="text-3xl">Request a Demo</CardTitle>
                  <CardDescription className="text-base">
                    Fill out the form and our team will contact you within 24 hours
                  </CardDescription>
                </CardHeader>
                <CardContent className="pt-6">
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="text-sm font-medium mb-3 block">Your Name *</label>
                        <Input 
                          name="name" 
                          placeholder="John Doe" 
                          value={formData.name} 
                          onChange={handleInputChange} 
                          required 
                          className="h-12"
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium mb-3 block">Company Name *</label>
                        <Input 
                          name="company" 
                          placeholder="Acme Inc." 
                          value={formData.company} 
                          onChange={handleInputChange} 
                          required 
                          className="h-12"
                        />
                      </div>
                    </div>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="text-sm font-medium mb-3 block">Work Email *</label>
                        <Input 
                          type="email" 
                          name="email" 
                          placeholder="john@company.com" 
                          value={formData.email} 
                          onChange={handleInputChange} 
                          required 
                          className="h-12"
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium mb-3 block">Phone Number *</label>
                        <Input 
                          type="tel" 
                          name="phone" 
                          placeholder="+91 98765 43210" 
                          value={formData.phone} 
                          onChange={handleInputChange} 
                          required 
                          className="h-12"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-3 block">Number of Employees *</label>
                      <Input 
                        type="number" 
                        name="employeeCount" 
                        placeholder="100" 
                        value={formData.employeeCount} 
                        onChange={handleInputChange} 
                        required 
                        className="h-12"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-3 block">Message</label>
                      <Textarea 
                        name="message" 
                        placeholder="Tell us about your wellness goals..." 
                        rows={5} 
                        value={formData.message} 
                        onChange={handleInputChange}
                        className="resize-none"
                      />
                    </div>
                    <Button type="submit" className="w-full h-14 text-lg shadow-md hover:shadow-xl transition-all duration-300">
                      Submit Request
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-20 md:py-28 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="text-center space-y-8 mb-16">
              <h2 className="text-3xl md:text-5xl font-bold">
                What Companies Say
              </h2>
              <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
                See how Quit-Kit is transforming workplace wellness across India
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {testimonials.map((testimonial, i) => (
                <TestimonialCard key={i} {...testimonial} />
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}