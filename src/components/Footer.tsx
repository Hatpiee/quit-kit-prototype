import { memo } from "react";
import Link from "next/link";
import { Cigarette, Facebook, Twitter, Instagram, Linkedin, Heart } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-card border-t">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Column */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center space-x-2" prefetch={true}>
              <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary">
                <Heart className="h-6 w-6 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold">Quit-Kit</span>
            </Link>
            <p className="text-sm text-muted-foreground">
              Your journey to a smoke-free life starts here.
            </p>
          </div>

          {/* Quick Links Column */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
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

          {/* Company Column */}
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

          {/* Connect Column */}
          <div>
            <h4 className="font-semibold mb-4">Connect</h4>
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
          © 2025 Quit-Kit. All rights reserved. | Contact: info@quitkit.com
        </div>
      </div>
    </footer>
  );
};

export default memo(Footer);