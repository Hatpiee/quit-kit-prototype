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
  <Card className="text-center border-2 border-primary/20">
    <CardContent className="pt-6">
      <Icon className="h-12 w-12 text-primary mx-auto mb-4" />
      <div className="text-4xl font-bold text-primary">{value}</div>
      <p className="text-muted-foreground mt-2">{label}</p>
    </CardContent>
  </Card>
));
StatCard.displayName = "StatCard";

// Memoize feature card
const FeatureCard = memo(({ icon: Icon, title, description, features }: Feature) => (
  <Card>
    <CardHeader>
      <Icon className="h-12 w-12 text-primary mb-4" />
      <CardTitle>{title}</CardTitle>
      <CardDescription>{description}</CardDescription>
    </CardHeader>
    <CardContent>
      <ul className="space-y-2 text-sm">
        {features.map((feature, i) => (
          <li key={i} className="flex items-start gap-2">
            <Check className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
            <span>{feature}</span>
          </li>
        ))}
      </ul>
    </CardContent>
  </Card>
));
FeatureCard.displayName = "FeatureCard";

// Memoize pricing card
const PricingCard = memo(({ plan, popular }: { plan: PricingPlan; popular: boolean }) => (
  <Card className={`border-2 ${popular ? 'border-primary shadow-xl scale-105' : ''}`}>
    {popular && (
      <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
        <Badge className="bg-primary text-primary-foreground">Most Popular</Badge>
      </div>
    )}
    <CardHeader>
      <CardTitle>{plan.name}</CardTitle>
      <div className="mt-4">
        <span className="text-4xl font-bold">{plan.price}</span>
        {plan.period && <span className="text-muted-foreground">/{plan.period}</span>}
      </div>
      <CardDescription className="mt-2">{plan.description}</CardDescription>
    </CardHeader>
    <CardContent className="space-y-4">
      <ul className="space-y-3">
        {plan.features.map((feature: string, i: number) => (
          <li key={i} className="flex items-start gap-2">
            <Check className="h-5 w-5 text-primary mt-0.5" />
            <span>{feature}</span>
          </li>
        ))}
      </ul>
      <Button className="w-full" variant={popular ? "default" : "outline"}>
        Contact Sales
      </Button>
    </CardContent>
  </Card>
));
PricingCard.displayName = "PricingCard";

// Memoize testimonial card
const TestimonialCard = memo(({ company, person, quote }: Testimonial) => (
  <Card>
    <CardContent className="pt-6">
      <div className="flex items-center gap-2 mb-4">
        {[...Array(5)].map((_, i) => (
          <Award key={i} className="h-4 w-4 fill-amber-500 text-amber-500" />
        ))}
      </div>
      <p className="text-muted-foreground mb-4 italic">"{quote}"</p>
      <div>
        <p className="font-bold">{person}</p>
        <p className="text-sm text-muted-foreground">{company}</p>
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
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-br from-primary/10 to-accent/10">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center space-y-6">
              <Badge className="bg-primary/20 text-primary hover:bg-primary/30">
                Corporate Wellness
              </Badge>
              <h1 className="text-4xl md:text-6xl font-bold">
                Quit-Kit for Business
              </h1>
              <p className="text-xl text-muted-foreground">
                Help your employees quit smoking with India's most comprehensive cessation program. Reduce healthcare costs, boost productivity, and show you care.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                <Button size="lg" asChild>
                  <Link href="#contact" prefetch={false}>Request Demo</Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <Link href="#pricing" prefetch={false}>View Pricing</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-4 gap-8">
              <StatCard icon={TrendingUp} value="35%" label="Productivity Increase" />
              <StatCard icon={DollarSign} value="₹2.5L" label="Avg. Healthcare Savings/Employee" />
              <StatCard icon={Heart} value="70%" label="Employee Satisfaction" />
              <StatCard icon={Clock} value="45%" label="Reduced Sick Days" />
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
              {features.map((feature, i) => (
                <FeatureCard key={i} {...feature} />
              ))}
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
              <PricingCard 
                plan={{ 
                  name: "Starter", 
                  price: "₹799", 
                  period: "/employee/month",
                  description: "For companies with 10-50 employees",
                  features: [
                    "Monthly Smart Quit Kit",
                    "Full app access",
                    "Basic HR dashboard",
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
                  description: "For companies with 51-200 employees",
                  features: [
                    "Everything in Starter",
                    "Advanced analytics dashboard",
                    "Dedicated account manager",
                    "Quarterly wellness reports",
                    "Priority support"
                  ]
                }} 
                popular={true}
              />

              <PricingCard 
                plan={{ 
                  name: "Enterprise", 
                  price: "Custom", 
                  period: "",
                  description: "For companies with 200+ employees",
                  features: [
                    "Everything in Growth",
                    "Custom integration (HRMS)",
                    "On-site workshops",
                    "White-label option",
                    "24/7 dedicated support"
                  ]
                }} 
                popular={false}
              />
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
                      <Input 
                        type="number" 
                        placeholder="100" 
                        value={employees}
                        onChange={(e) => setEmployees(Number(e.target.value))}
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-2 block">Average Cigarettes Per Day</label>
                      <Input 
                        type="number" 
                        placeholder="10" 
                        value={cigarettesPerDay}
                        onChange={(e) => setCigarettesPerDay(Number(e.target.value))}
                      />
                    </div>
                  </div>

                  <div className="p-6 bg-primary/10 rounded-lg space-y-4">
                    <h4 className="font-bold text-lg">Estimated Annual Savings</h4>
                    <div className="grid md:grid-cols-3 gap-4">
                      <div>
                        <p className="text-sm text-muted-foreground">Healthcare Costs</p>
                        <p className="text-2xl font-bold text-primary">₹{roiCalculations.healthcare.toLocaleString('en-IN')}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Productivity Gains</p>
                        <p className="text-2xl font-bold text-primary">₹{roiCalculations.productivity.toLocaleString('en-IN')}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Total ROI</p>
                        <p className="text-2xl font-bold text-primary">₹{roiCalculations.total.toLocaleString('en-IN')}</p>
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
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium mb-2 block">Your Name *</label>
                        <Input name="name" placeholder="John Doe" value={formData.name} onChange={handleInputChange} required />
                      </div>
                      <div>
                        <label className="text-sm font-medium mb-2 block">Company Name *</label>
                        <Input name="company" placeholder="Acme Inc." value={formData.company} onChange={handleInputChange} required />
                      </div>
                    </div>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium mb-2 block">Work Email *</label>
                        <Input type="email" name="email" placeholder="john@company.com" value={formData.email} onChange={handleInputChange} required />
                      </div>
                      <div>
                        <label className="text-sm font-medium mb-2 block">Phone Number *</label>
                        <Input type="tel" name="phone" placeholder="+91 98765 43210" value={formData.phone} onChange={handleInputChange} required />
                      </div>
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-2 block">Number of Employees *</label>
                      <Input type="number" name="employeeCount" placeholder="100" value={formData.employeeCount} onChange={handleInputChange} required />
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-2 block">Message</label>
                      <Textarea name="message" placeholder="Tell us about your wellness goals..." rows={4} value={formData.message} onChange={handleInputChange} />
                    </div>
                    <Button type="submit" className="w-full" size="lg">
                      Submit Request
                    </Button>
                  </form>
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
                What Companies Say
              </h2>
              <p className="text-xl text-muted-foreground">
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