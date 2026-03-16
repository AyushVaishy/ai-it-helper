import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Bot, Building2, CheckCircle2, ArrowLeft, Eye, EyeOff,
  Users, Mail, User, KeyRound, ArrowRight, Sparkles,
} from "lucide-react";

const employeeCounts = ["1–10", "11–50", "51–200", "201–500", "501–1000", "1000+"];

const perks = [
  "14-day free trial, no credit card required",
  "Set up in under 30 minutes",
  "Dedicated onboarding support",
  "Cancel anytime",
];

export default function Signup() {
  const navigate = useNavigate();
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({
    company: "",
    email: "",
    employees: "",
    adminName: "",
    password: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
    }, 1200);
  };

  if (success) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center relative overflow-hidden px-6">
        <div className="absolute inset-0 gradient-hero" />
        <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-primary/8 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full bg-accent/8 blur-3xl pointer-events-none" />

        <div className="relative z-10 w-full max-w-lg text-center animate-fade-up">
          {/* Success icon */}
          <div className="relative inline-flex mb-8">
            <div className="w-24 h-24 rounded-3xl gradient-primary flex items-center justify-center shadow-2xl glow-primary">
              <Sparkles className="w-12 h-12 text-primary-foreground" />
            </div>
            <div className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full bg-status-open border-2 border-background flex items-center justify-center">
              <CheckCircle2 className="w-4 h-4 text-background" />
            </div>
          </div>

          <h1 className="font-heading text-3xl font-bold mb-3">
            Your workspace is ready! 🎉
          </h1>
          <p className="text-muted-foreground mb-2 text-lg">
            Your company workspace has been created.
          </p>
          <p className="text-sm text-muted-foreground mb-8">
            Welcome,{" "}
            <span className="text-foreground font-semibold">
              {form.adminName || "Admin"}
            </span>
            ! Your AI IT Support platform is live for{" "}
            <span className="text-primary font-semibold">
              {form.company || "your company"}
            </span>
            .
          </p>

          {/* Setup checklist */}
          <div className="card-elevated rounded-2xl p-6 mb-8 text-left space-y-3">
            {[
              "Company workspace created",
              "Admin account configured",
              "AI Assistant activated",
              "Employee portal ready",
            ].map((item) => (
              <div key={item} className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full bg-status-open/15 border border-status-open/30 flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-3 h-3 text-status-open" />
                </div>
                <span className="text-sm">{item}</span>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button
              onClick={() => navigate("/dashboard")}
              className="gradient-primary text-primary-foreground font-semibold h-12 px-8"
            >
              Go to Admin Dashboard
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
            <Button
              onClick={() => navigate("/employee")}
              variant="outline"
              className="h-12 px-8 border-border hover:bg-surface-2"
            >
              <User className="w-4 h-4 mr-2 text-primary" />
              View Employee Portal
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex">
      {/* Left branding panel */}
      <div className="hidden lg:flex w-[42%] relative overflow-hidden flex-col justify-between p-12">
        <div className="absolute inset-0 gradient-hero" />
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-primary/10 blur-3xl -translate-y-1/2 translate-x-1/3" />
        <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-accent/10 blur-3xl translate-y-1/3 -translate-x-1/4" />
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(hsl(var(--primary)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--primary)) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />

        <div className="relative z-10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center">
              <Bot className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-heading font-bold text-lg">AI IT Support Agent</span>
          </div>
        </div>

        <div className="relative z-10 space-y-8">
          <div>
            <h2 className="font-heading text-4xl font-bold leading-tight mb-4">
              Set up your company's<br />
              <span className="text-gradient">AI help desk</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Get your entire company up and running with AI-powered IT support in under 30 minutes.
            </p>
          </div>

          <div className="space-y-3">
            {perks.map((p) => (
              <div key={p} className="flex items-center gap-3">
                <CheckCircle2 className="w-4 h-4 text-status-open shrink-0" />
                <span className="text-sm">{p}</span>
              </div>
            ))}
          </div>

          <div className="card-elevated rounded-2xl p-5">
            <p className="text-sm font-semibold mb-1">"Best IT tool we've adopted"</p>
            <p className="text-xs text-muted-foreground mb-3">
              "Our IT team went from 200 tickets/week to under 60 after deploying AI IT Support."
            </p>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-xs font-semibold text-primary">
                RS
              </div>
              <div>
                <p className="text-xs font-medium">Ryan S.</p>
                <p className="text-xs text-muted-foreground">IT Director, TechFlow Inc.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="relative z-10 text-xs text-muted-foreground">
          © 2024 AI IT Support Agent
        </div>
      </div>

      {/* Right form panel */}
      <div className="flex-1 flex items-center justify-center px-6 py-12 relative overflow-y-auto">
        <div className="absolute inset-0 bg-background" />

        <div className="relative z-10 w-full max-w-md">
          {/* Mobile logo */}
          <div className="flex items-center gap-2 mb-8 lg:hidden">
            <div className="w-9 h-9 rounded-xl gradient-primary flex items-center justify-center">
              <Bot className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="font-heading font-bold text-lg">AI IT Support</span>
          </div>

          <div className="flex items-center gap-2 mb-1">
            <Building2 className="w-5 h-5 text-primary" />
            <h1 className="font-heading text-3xl font-bold">Create workspace</h1>
          </div>
          <p className="text-muted-foreground text-sm mb-8">
            Set up your company's AI IT support platform
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Company Name */}
            <div className="space-y-1.5">
              <Label className="text-sm font-medium flex items-center gap-1.5">
                <Building2 className="w-3.5 h-3.5 text-muted-foreground" />
                Company Name
              </Label>
              <Input
                name="company"
                placeholder="Acme Corporation"
                value={form.company}
                onChange={handleChange}
                required
                className="bg-surface-2 border-border focus:border-primary h-11"
              />
            </div>

            {/* Company Email */}
            <div className="space-y-1.5">
              <Label className="text-sm font-medium flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-muted-foreground" />
                Company Email
              </Label>
              <Input
                name="email"
                type="email"
                placeholder="admin@yourcompany.com"
                value={form.email}
                onChange={handleChange}
                required
                className="bg-surface-2 border-border focus:border-primary h-11"
              />
            </div>

            {/* Admin Name */}
            <div className="space-y-1.5">
              <Label className="text-sm font-medium flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-muted-foreground" />
                Your Name (Admin)
              </Label>
              <Input
                name="adminName"
                placeholder="John Smith"
                value={form.adminName}
                onChange={handleChange}
                required
                className="bg-surface-2 border-border focus:border-primary h-11"
              />
            </div>

            {/* Employees */}
            <div className="space-y-1.5">
              <Label className="text-sm font-medium flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5 text-muted-foreground" />
                Number of Employees
              </Label>
              <select
                name="employees"
                value={form.employees}
                onChange={handleChange}
                required
                className="w-full h-11 rounded-lg bg-surface-2 border border-border text-foreground text-sm px-3 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-colors"
              >
                <option value="" disabled>
                  Select team size...
                </option>
                {employeeCounts.map((c) => (
                  <option key={c} value={c}>
                    {c} employees
                  </option>
                ))}
              </select>
            </div>

            {/* Password */}
            <div className="space-y-1.5">
              <Label className="text-sm font-medium flex items-center gap-1.5">
                <KeyRound className="w-3.5 h-3.5 text-muted-foreground" />
                Admin Password
              </Label>
              <div className="relative">
                <Input
                  name="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Create a strong password"
                  value={form.password}
                  onChange={handleChange}
                  required
                  className="bg-surface-2 border-border focus:border-primary h-11 pr-11"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
              <p className="text-xs text-muted-foreground">
                Min. 8 characters with a number and special character
              </p>
            </div>

            <Button
              type="submit"
              disabled={loading}
              className="w-full h-12 gradient-primary text-primary-foreground font-semibold mt-2"
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <span className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                  Creating your workspace…
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  <Building2 className="w-4 h-4" />
                  Create Company Account
                </span>
              )}
            </Button>

            <p className="text-xs text-muted-foreground text-center">
              By creating an account you agree to our{" "}
              <a href="#" className="text-primary hover:underline">
                Terms of Service
              </a>{" "}
              and{" "}
              <a href="#" className="text-primary hover:underline">
                Privacy Policy
              </a>
            </p>
          </form>

          <div className="mt-6 text-center space-y-3">
            <p className="text-sm text-muted-foreground">
              Already have an account?{" "}
              <Link to="/login" className="text-primary hover:underline font-semibold">
                Sign in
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
