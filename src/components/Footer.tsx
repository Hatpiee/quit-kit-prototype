import { memo } from "react";
import Link from "next/link";
import { Cigarette, Facebook, Twitter, Instagram, Linkedin } from "lucide-react";

const Footer = memo(() => {
  return (
    <footer className="border-t bg-muted/30">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center space-x-2" prefetch={true}>
              <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary">
                <Cigarette className="h-6 w-6 text-primary-foreground rotate-45" />
              </div>
              <span className="text-lg font-bold">Smart Quit Kit</span>
            </Link>
            <p className="text-sm text-muted-foreground">
              Quit Smarter. Live Better.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Product */}
          <div>
            <h4 className="font-semibold mb-4">Product</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/plans" className="text-muted-foreground hover:text-primary transition-colors" prefetch={true}>
                  Pricing Plans
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="text-muted-foreground hover:text-primary transition-colors" prefetch={true}>
                  Dashboard
                </Link>
              </li>
              <li>
                <Link href="/community" className="text-muted-foreground hover:text-primary transition-colors" prefetch={true}>
                  Community
                </Link>
              </li>
              <li>
                <Link href="/rewards" className="text-muted-foreground hover:text-primary transition-colors" prefetch={true}>
                  Rewards
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/about" className="text-muted-foreground hover:text-primary transition-colors" prefetch={true}>
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/corporate" className="text-muted-foreground hover:text-primary transition-colors" prefetch={true}>
                  Corporate Wellness
                </Link>
              </li>
              <li>
                <Link href="/about#support" className="text-muted-foreground hover:text-primary transition-colors" prefetch={true}>
                  Support
                </Link>
              </li>
              <li>
                <Link href="/about#contact" className="text-muted-foreground hover:text-primary transition-colors" prefetch={true}>
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-semibold mb-4">Resources</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/about#faq" className="text-muted-foreground hover:text-primary transition-colors" prefetch={true}>
                  FAQs
                </Link>
              </li>
              <li>
                <Link href="/about#relapse" className="text-muted-foreground hover:text-primary transition-colors" prefetch={true}>
                  Relapse Support
                </Link>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t text-center text-sm text-muted-foreground">
          <p>© 2025 Smart Quit Kit. All rights reserved. | Contact: info@smartquitkit.com</p>
        </div>
      </div>
    </footer>
  );
});

Footer.displayName = "Footer";

export default Footer;