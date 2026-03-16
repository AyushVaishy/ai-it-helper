import { Link } from "react-router-dom";
import { Bot, ArrowLeft, Home, Search } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center relative overflow-hidden px-6">
      {/* Background */}
      <div className="absolute inset-0 gradient-hero" />
      <div className="absolute top-20 right-20 w-96 h-96 rounded-full bg-primary/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-20 left-20 w-64 h-64 rounded-full bg-accent/5 blur-3xl pointer-events-none" />

      {/* Floating grid dots */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle, hsl(var(--primary)) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      <div className="relative z-10 text-center max-w-md">
        {/* Icon */}
        <div className="inline-flex mb-8">
          <div className="w-20 h-20 rounded-3xl gradient-primary flex items-center justify-center glow-primary">
            <Search className="w-10 h-10 text-primary-foreground" />
          </div>
        </div>

        {/* Error code */}
        <p className="font-heading text-8xl font-bold text-gradient leading-none mb-2">404</p>

        <h1 className="font-heading text-2xl font-bold mb-3 mt-4">Page not found</h1>
        <p className="text-muted-foreground text-sm leading-relaxed mb-8">
          The page you're looking for doesn't exist or has been moved.
          Try going back to the homepage.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Button
            className="gradient-primary text-primary-foreground font-semibold h-11 px-6"
            asChild
          >
            <Link to="/">
              <Home className="w-4 h-4 mr-2" /> Back to Home
            </Link>
          </Button>
          <Button
            variant="outline"
            className="h-11 px-6 border-border hover:bg-surface-2"
            asChild
          >
            <Link to="/login">
              <ArrowLeft className="w-4 h-4 mr-2" /> Sign In
            </Link>
          </Button>
        </div>

        {/* Logo */}
        <div className="flex items-center justify-center gap-2 mt-12 text-muted-foreground/50">
          <div className="w-5 h-5 rounded gradient-primary flex items-center justify-center">
            <Bot className="w-2.5 h-2.5 text-primary-foreground" />
          </div>
          <span className="text-xs font-medium">AI IT Support Agent</span>
        </div>
      </div>
    </div>
  );
}
