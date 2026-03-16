import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Bot, Shield, User, Eye, EyeOff, ArrowLeft,
  CheckCircle2, Zap, BarChart3, MessageSquare,
} from "lucide-react";

const features = [
  { icon: Bot, text: "AI resolves 70% of tickets instantly" },
  { icon: Zap, text: "Average response time under 2 minutes" },
  { icon: BarChart3, text: "Full analytics & reporting dashboard" },
  { icon: MessageSquare, text: "Works in Slack, Teams & web portal" },
];

export default function Login() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState<"admin" | "employee" | null>(null);

  const handleLogin = (role: "admin" | "employee") => {
    setLoading(role);
    setTimeout(() => {
      setLoading(null);
      navigate(role === "admin" ? "/dashboard" : "/employee");
    }, 900);
  };

  return (
    <div className="min-h-screen bg-background flex">
      {/* Left panel — branding */}
      <div className="hidden lg:flex w-[45%] relative overflow-hidden flex-col justify-between p-12">
        {/* bg layers */}
        <div className="absolute inset-0 gradient-hero" />
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-primary/10 blur-3xl -translate-y-1/2 translate-x-1/3" />
        <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-accent/10 blur-3xl translate-y-1/3 -translate-x-1/4" />
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(hsl(var(--primary)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--primary)) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />

        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center">
              <Bot className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-heading font-bold text-lg">AI IT Support Agent</span>
          </div>
        </div>

        <div className="relative z-10 space-y-8">
          <div>
            <h2 className="font-heading text-4xl font-bold leading-tight mb-4">
              Your AI-powered<br />
              <span className="text-gradient">IT help desk</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Employees get instant answers. IT teams focus on what matters. Everyone stays productive.
            </p>
          </div>

          <div className="space-y-3">
            {features.map((f) => (
              <div key={f.text} className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-primary/15 flex items-center justify-center shrink-0">
                  <f.icon className="w-4 h-4 text-primary" />
                </div>
                <span className="text-sm text-foreground/80">{f.text}</span>
              </div>
            ))}
          </div>

          <div className="flex items-center gap-4 pt-2">
            <div className="flex -space-x-2">
              {["AJ", "SK", "ML", "TR"].map((init) => (
                <div
                  key={init}
                  className="w-8 h-8 rounded-full bg-surface-3 border-2 border-background flex items-center justify-center text-xs font-semibold text-primary"
                >
                  {init}
                </div>
              ))}
            </div>
            <div>
              <p className="text-sm font-medium">Trusted by 500+ IT teams</p>
              <div className="flex gap-0.5 mt-0.5">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-400 text-xs">★</span>
                ))}
                <span className="text-xs text-muted-foreground ml-1">4.9/5</span>
              </div>
            </div>
          </div>
        </div>

        <div className="relative z-10 text-xs text-muted-foreground">
          © 2024 AI IT Support Agent. Enterprise-grade security.
        </div>
      </div>

      {/* Right panel — form */}
      <div className="flex-1 flex items-center justify-center px-6 py-12 relative">
        <div className="absolute inset-0 bg-background" />
        <div className="absolute top-10 right-10 w-64 h-64 rounded-full bg-primary/3 blur-3xl pointer-events-none" />

        <div className="relative z-10 w-full max-w-md">
          {/* Mobile logo */}
          <div className="flex items-center gap-2 mb-8 lg:hidden">
            <div className="w-9 h-9 rounded-xl gradient-primary flex items-center justify-center">
              <Bot className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="font-heading font-bold text-lg">AI IT Support</span>
          </div>

          <h1 className="font-heading text-3xl font-bold mb-1">Welcome back</h1>
          <p className="text-muted-foreground text-sm mb-8">
            Sign in to your workspace account
          </p>

          <div className="space-y-5">
            <div className="space-y-1.5">
              <Label htmlFor="email" className="text-sm font-medium">
                Work Email
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="you@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-surface-2 border-border focus:border-primary h-11 text-sm"
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <Label htmlFor="password" className="text-sm font-medium">
                  Password
                </Label>
                <a href="#" className="text-xs text-primary hover:underline">
                  Forgot password?
                </a>
              </div>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="bg-surface-2 border-border focus:border-primary h-11 pr-11 text-sm"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors p-1"
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            {/* Role buttons */}
            <div className="pt-1 space-y-3">
              <Button
                onClick={() => handleLogin("admin")}
                disabled={loading !== null}
                className="w-full h-12 gradient-primary text-primary-foreground font-semibold text-sm relative overflow-hidden"
              >
                {loading === "admin" ? (
                  <span className="flex items-center gap-2">
                    <span className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                    Signing in…
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    <Shield className="w-4 h-4" />
                    Login as Admin
                  </span>
                )}
              </Button>

              <div className="relative flex items-center gap-3">
                <div className="flex-1 h-px bg-border" />
                <span className="text-xs text-muted-foreground">or</span>
                <div className="flex-1 h-px bg-border" />
              </div>

              <Button
                onClick={() => handleLogin("employee")}
                disabled={loading !== null}
                variant="outline"
                className="w-full h-12 border-primary/25 hover:border-primary/50 hover:bg-primary/5 text-foreground font-semibold text-sm"
              >
                {loading === "employee" ? (
                  <span className="flex items-center gap-2">
                    <span className="w-4 h-4 border-2 border-muted-foreground/30 border-t-foreground rounded-full animate-spin" />
                    Signing in…
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    <User className="w-4 h-4 text-primary" />
                    Login as Employee
                  </span>
                )}
              </Button>
            </div>
          </div>

          {/* Demo hint */}
          <div className="mt-5 rounded-xl border border-primary/15 bg-primary/5 px-4 py-3 flex items-start gap-3">
            <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
            <p className="text-xs text-muted-foreground leading-relaxed">
              <span className="text-foreground font-medium">Demo mode — </span>
              No credentials needed. Click a login button to explore the platform.
            </p>
          </div>

          <div className="mt-6 text-center space-y-3">
            <p className="text-sm text-muted-foreground">
              Don't have an account?{" "}
              <Link to="/signup" className="text-primary hover:underline font-semibold">
                Create company account
              </Link>
            </p>
            <Link
              to="/"
              className="text-xs text-muted-foreground hover:text-foreground flex items-center justify-center gap-1 transition-colors"
            >
              <ArrowLeft className="w-3 h-3" /> Back to homepage
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
