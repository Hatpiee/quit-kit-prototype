"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Heart, Menu, User, LogOut, X } from "lucide-react";
import { useState, memo } from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { authClient, useSession } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { ThemeToggle } from "@/components/ThemeToggle";

function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { data: session, isPending, refetch } = useSession();
  const router = useRouter();

  const handleSignOut = async () => {
    const { error } = await authClient.signOut();
    if (error?.code) {
      toast.error(error.code);
    } else {
      localStorage.removeItem("bearer_token");
      refetch();
      router.push("/");
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center space-x-2" prefetch={true}>
          <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary">
            <Heart className="h-6 w-6 text-primary-foreground" />
          </div>
          <span className="text-xl font-bold">Smart Quit Kit</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-6">
          <Link href="/plans" className="text-sm font-medium hover:text-primary transition-colors" prefetch={true}>
            Plans
          </Link>
          <Link href="/dashboard" className="text-sm font-medium hover:text-primary transition-colors" prefetch={true}>
            Dashboard
          </Link>
          <Link href="/store" className="text-sm font-medium hover:text-primary transition-colors" prefetch={true}>
            Store
          </Link>
          <Link href="/community" className="text-sm font-medium hover:text-primary transition-colors" prefetch={true}>
            Community
          </Link>
          <Link href="/rewards" className="text-sm font-medium hover:text-primary transition-colors" prefetch={true}>
            Rewards
          </Link>
          <Link href="/corporate" className="text-sm font-medium hover:text-primary transition-colors" prefetch={true}>
            For Business
          </Link>
          <Link href="/about" className="text-sm font-medium hover:text-primary transition-colors" prefetch={true}>
            About
          </Link>
        </nav>

        <div className="hidden md:flex items-center space-x-2">
          <ThemeToggle />
          {isPending ? (
            <div className="h-9 w-24 bg-muted animate-pulse rounded-md" />
          ) : session?.user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="gap-2">
                  <User className="h-4 w-4" />
                  {session.user.name}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel>
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium">{session.user.name}</p>
                    <p className="text-xs text-muted-foreground">{session.user.email}</p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link href="/dashboard" prefetch={true}>Dashboard</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/rewards" prefetch={true}>Rewards</Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleSignOut} className="text-destructive">
                  <LogOut className="mr-2 h-4 w-4" />
                  Sign Out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <>
              <Button variant="ghost" asChild>
                <Link href="/login" prefetch={true}>Sign In</Link>
              </Button>
              <Button asChild>
                <Link href="/register" prefetch={true}>Get Started</Link>
              </Button>
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t bg-background">
          <nav className="container mx-auto flex flex-col space-y-4 px-4 py-6">
            <Link href="/plans" className="text-sm font-medium hover:text-primary transition-colors" prefetch={true}>
              Plans
            </Link>
            <Link href="/dashboard" className="text-sm font-medium hover:text-primary transition-colors" prefetch={true}>
              Dashboard
            </Link>
            <Link href="/store" className="text-sm font-medium hover:text-primary transition-colors" prefetch={true}>
              Store
            </Link>
            <Link href="/community" className="text-sm font-medium hover:text-primary transition-colors" prefetch={true}>
              Community
            </Link>
            <Link href="/rewards" className="text-sm font-medium hover:text-primary transition-colors" prefetch={true}>
              Rewards
            </Link>
            <Link href="/corporate" className="text-sm font-medium hover:text-primary transition-colors" prefetch={true}>
              For Business
            </Link>
            <Link href="/about" className="text-sm font-medium hover:text-primary transition-colors" prefetch={true}>
              About
            </Link>
            <div className="flex flex-col space-y-2 pt-4">
              {isPending ? (
                <div className="h-9 bg-muted animate-pulse rounded-md" />
              ) : session?.user ? (
                <>
                  <div className="px-3 py-2 bg-muted rounded-md">
                    <p className="text-sm font-medium">{session.user.name}</p>
                    <p className="text-xs text-muted-foreground">{session.user.email}</p>
                  </div>
                  <Button variant="destructive" onClick={handleSignOut} className="gap-2">
                    <LogOut className="h-4 w-4" />
                    Sign Out
                  </Button>
                </>
              ) : (
                <>
                  <Button variant="ghost" asChild>
                    <Link href="/login" prefetch={true}>Sign In</Link>
                  </Button>
                  <Button asChild>
                    <Link href="/register" prefetch={true}>Get Started</Link>
                  </Button>
                </>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

export default memo(Header);