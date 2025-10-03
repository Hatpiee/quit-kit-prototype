"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ShoppingCart, Package, Sparkles, Tag, Check, Loader2 } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { toast } from "sonner";
import { useSession } from "@/lib/auth-client";

interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  category: string;
  imageUrl: string;
  stock: number;
  tags: string[];
}

export default function StorePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [cart, setCart] = useState<{ [key: number]: number }>({});
  const { data: session } = useSession();
  const router = useRouter();

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setIsLoading(true);
      const response = await fetch("/api/products?limit=100");
      if (!response.ok) throw new Error("Failed to fetch products");
      const data = await response.json();
      setProducts(data);
    } catch (error) {
      console.error("Error fetching products:", error);
      toast.error("Failed to load products");
    } finally {
      setIsLoading(false);
    }
  };

  const addToCart = (productId: number) => {
    setCart((prev) => ({
      ...prev,
      [productId]: (prev[productId] || 0) + 1,
    }));
    toast.success("Added to cart!");
  };

  const handleCheckout = async (product: Product) => {
    if (!session?.user) {
      router.push(`/login?redirect=${encodeURIComponent(window.location.pathname)}`);
      return;
    }

    try {
      const token = localStorage.getItem("bearer_token");
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          productId: product.id,
          quantity: cart[product.id] || 1,
          totalPrice: product.price * (cart[product.id] || 1),
          status: "pending",
        }),
      });

      if (!response.ok) throw new Error("Failed to create order");

      toast.success("Order placed successfully! 🎉");
      setCart((prev) => {
        const newCart = { ...prev };
        delete newCart[product.id];
        return newCart;
      });
    } catch (error) {
      console.error("Error creating order:", error);
      toast.error("Failed to place order");
    }
  };

  const singleProducts = products.filter((p) => p.category === "single");
  const bundles = products.filter((p) => p.category === "bundle");

  // Calculate discounts based on user plan (mocked for now)
  const userPlan = "free"; // In real app, get from session/API
  const getDiscount = () => {
    if (userPlan === "kit") return 0.3; // 30% off
    if (userPlan === "premium") return 0.15; // 15% off
    return 0;
  };

  const calculatePrice = (basePrice: number) => {
    const discount = getDiscount();
    return {
      original: basePrice,
      final: Math.round(basePrice * (1 - discount)),
      discount: Math.round(discount * 100),
    };
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <div className="flex flex-col items-center gap-4">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
            <p className="text-muted-foreground">Loading store...</p>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-br from-primary/10 to-accent/10">
          <div className="container mx-auto px-4 text-center space-y-6">
            <Badge className="bg-primary/20 text-primary hover:bg-primary/30">
              <ShoppingCart className="h-3 w-3 mr-1" />
              Wellness Products
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold">Quit-Kit Store</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Premium products and bundles to support your smoke-free journey
            </p>
            {userPlan !== "free" && (
              <Badge variant="secondary" className="text-lg py-2 px-4">
                <Sparkles className="h-4 w-4 mr-2" />
                You're saving {getDiscount() * 100}% as a {userPlan} member!
              </Badge>
            )}
          </div>
        </section>

        {/* Pricing Tiers Info */}
        <section className="py-12 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
              <Card className="text-center">
                <CardHeader>
                  <CardTitle>Free Plan</CardTitle>
                  <CardDescription>Pay full price</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">0%</div>
                  <p className="text-sm text-muted-foreground mt-2">No discounts</p>
                </CardContent>
              </Card>
              <Card className="text-center border-2 border-primary">
                <CardHeader>
                  <CardTitle className="flex items-center justify-center gap-2">
                    <Sparkles className="h-5 w-5 text-primary" />
                    Premium Plan
                  </CardTitle>
                  <CardDescription>₹499/month</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-primary">15%</div>
                  <p className="text-sm text-muted-foreground mt-2">Discount on all products</p>
                </CardContent>
              </Card>
              <Card className="text-center">
                <CardHeader>
                  <CardTitle>Kit Subscription</CardTitle>
                  <CardDescription>₹1,499/month</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-green-600">30%</div>
                  <p className="text-sm text-muted-foreground mt-2">+ Monthly deliveries</p>
                </CardContent>
              </Card>
            </div>
            <div className="text-center mt-8">
              <Button asChild size="lg">
                <Link href="/plans">Upgrade for Better Savings →</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Products */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <Tabs defaultValue="bundles" className="space-y-8">
              <TabsList className="grid w-full max-w-md mx-auto grid-cols-2">
                <TabsTrigger value="bundles">Bundles</TabsTrigger>
                <TabsTrigger value="single">Single Products</TabsTrigger>
              </TabsList>

              {/* Bundles */}
              <TabsContent value="bundles" className="space-y-8">
                <div className="text-center space-y-4">
                  <h2 className="text-3xl md:text-4xl font-bold">Wellness Bundles</h2>
                  <p className="text-xl text-muted-foreground">Save more with curated product bundles</p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {bundles.map((product) => {
                    const pricing = calculatePrice(product.price);
                    return (
                      <Card key={product.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                        <div className="relative h-64 bg-muted">
                          <Image
                            src={product.imageUrl}
                            alt={product.name}
                            fill
                            className="object-cover"
                          />
                          {pricing.discount > 0 && (
                            <Badge className="absolute top-4 right-4 bg-green-600">
                              Save {pricing.discount}%
                            </Badge>
                          )}
                        </div>
                        <CardHeader>
                          <CardTitle>{product.name}</CardTitle>
                          <CardDescription>{product.description}</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <div className="flex items-baseline gap-2">
                            {pricing.discount > 0 ? (
                              <>
                                <span className="text-3xl font-bold text-primary">₹{pricing.final}</span>
                                <span className="text-xl text-muted-foreground line-through">₹{pricing.original}</span>
                              </>
                            ) : (
                              <span className="text-3xl font-bold">₹{pricing.original}</span>
                            )}
                          </div>
                          <div className="flex flex-wrap gap-2">
                            {product.tags.map((tag) => (
                              <Badge key={tag} variant="secondary">
                                {tag}
                              </Badge>
                            ))}
                          </div>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Package className="h-4 w-4" />
                            {product.stock} in stock
                          </div>
                        </CardContent>
                        <CardFooter className="flex gap-3">
                          <Button
                            onClick={() => addToCart(product.id)}
                            variant="outline"
                            className="flex-1"
                          >
                            Add to Cart
                          </Button>
                          <Button onClick={() => handleCheckout(product)} className="flex-1">
                            Buy Now
                          </Button>
                        </CardFooter>
                      </Card>
                    );
                  })}
                </div>
              </TabsContent>

              {/* Single Products */}
              <TabsContent value="single" className="space-y-8">
                <div className="text-center space-y-4">
                  <h2 className="text-3xl md:text-4xl font-bold">Individual Products</h2>
                  <p className="text-xl text-muted-foreground">Choose exactly what you need</p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {singleProducts.map((product) => {
                    const pricing = calculatePrice(product.price);
                    return (
                      <Card key={product.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                        <div className="relative h-48 bg-muted">
                          <Image
                            src={product.imageUrl}
                            alt={product.name}
                            fill
                            className="object-cover"
                          />
                          {pricing.discount > 0 && (
                            <Badge className="absolute top-2 right-2 bg-green-600 text-xs">
                              -{pricing.discount}%
                            </Badge>
                          )}
                        </div>
                        <CardHeader className="p-4">
                          <CardTitle className="text-lg">{product.name}</CardTitle>
                          <CardDescription className="text-sm line-clamp-2">
                            {product.description}
                          </CardDescription>
                        </CardHeader>
                        <CardContent className="p-4 pt-0 space-y-3">
                          <div className="flex items-baseline gap-2">
                            {pricing.discount > 0 ? (
                              <>
                                <span className="text-2xl font-bold text-primary">₹{pricing.final}</span>
                                <span className="text-sm text-muted-foreground line-through">₹{pricing.original}</span>
                              </>
                            ) : (
                              <span className="text-2xl font-bold">₹{pricing.original}</span>
                            )}
                          </div>
                          <div className="text-xs text-muted-foreground">
                            {product.stock} in stock
                          </div>
                        </CardContent>
                        <CardFooter className="p-4 pt-0 flex-col gap-2">
                          <Button
                            onClick={() => addToCart(product.id)}
                            variant="outline"
                            size="sm"
                            className="w-full"
                          >
                            <ShoppingCart className="h-4 w-4 mr-2" />
                            Add to Cart
                          </Button>
                          <Button onClick={() => handleCheckout(product)} size="sm" className="w-full">
                            Buy Now
                          </Button>
                        </CardFooter>
                      </Card>
                    );
                  })}
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </section>

        {/* Upsell CTA */}
        <section className="py-20 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 text-center space-y-8">
            <h2 className="text-3xl md:text-5xl font-bold">Save More with a Premium Plan</h2>
            <p className="text-xl opacity-90 max-w-2xl mx-auto">
              Upgrade to Premium or Kit Subscription and get up to 30% off all store products plus exclusive benefits!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" asChild className="text-lg">
                <Link href="/plans">View Plans</Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="text-lg border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
                asChild
              >
                <Link href="/dashboard">Continue Shopping</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-20 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="text-center space-y-6 mb-12">
              <h2 className="text-3xl md:text-5xl font-bold">Why Shop with Quit-Kit?</h2>
            </div>

            <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              <Card>
                <CardHeader>
                  <Check className="h-12 w-12 text-primary mb-4" />
                  <CardTitle>Premium Quality</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    All products are carefully curated and tested to support your quit journey effectively.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <Check className="h-12 w-12 text-primary mb-4" />
                  <CardTitle>Fast Delivery</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Get your wellness products delivered quickly across India with reliable shipping partners.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <Check className="h-12 w-12 text-primary mb-4" />
                  <CardTitle>Money-Back Guarantee</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Not satisfied? Get a full refund within 30 days, no questions asked.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}