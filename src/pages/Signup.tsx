import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Bot, Building2, CheckCircle2, ArrowLeft, Eye, EyeOff } from "lucide-react";

const employeeCounts = ["1–10", "11–50", "51–200", "201–500", "500+"];

export default function Signup() {
  const navigate = useNavigate();
  const [success, setSuccess] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({
    company: "",
    email: "",
    employees: "",
    adminName: "",
    password: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSuccess(true);
  };

  if (success) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 gradient-hero" />
        <div className="absolute top-20 right-20 w-80 h-80 rounded-full bg-primary/5 blur-3xl pointer-events-none" />
        <div className="relative z-10 w-full max-w-md px-6 text-center">
          <div className="card-elevated rounded-2xl p-10">
            <div className="w-20 h-20 rounded-full bg-status-open/10 border border-status-open/30 flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="w-10 h-10 text-status-open" />
            </div>
            <h1 className="font-heading text-2xl font-bold mb-3">Workspace Ready!</h1>
            <p className="text-muted-foreground mb-2">
              Your company workspace is ready.
            </p>
            <p className="text-sm text-muted-foreground mb-8">
              Welcome, <span className="text-foreground font-medium">{form.adminName || "Admin"}</span>! Your AI IT Support platform is configured for{" "}
              <span className="text-foreground font-medium">{form.company || "your company"}</span>.
            </p>
            <Button
              onClick={() => navigate("/dashboard")}
              className="w-full gradient-primary text-primary-foreground font-semibold h-11"
            >
              Go to Admin Dashboard
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center relative overflow-hidden py-10">
      <div className="absolute inset-0 gradient-hero" />
      <div className="absolute top-20 right-20 w-80 h-80 rounded-full bg-primary/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-20 left-20 w-64 h-64 rounded-full bg-accent/5 blur-3xl pointer-events-none" />

      <div className="relative z-10 w-full max-w-md px-6">
        {/* Logo */}
        <div className="flex items-center justify-center gap-2 mb-8">
          <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center">
            <Bot className="w-5 h-5 text-primary-foreground" />
          </div>
          <span className="font-heading font-bold text-xl">AI IT Support</span>
        </div>

        <div className="card-elevated rounded-2xl p-8">
          <div className="flex items-center gap-2 mb-1">
            <Building2 className="w-5 h-5 text-primary" />
            <h1 className="font-heading text-2xl font-bold">Create your workspace</h1>
          </div>
          <p className="text-muted-foreground text-sm mb-8">Set up your company's AI IT support platform</p>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-1.5">
              <Label htmlFor="company" className="text-sm font-medium">Company Name</Label>
              <Input
                id="company"
                name="company"
                placeholder="Acme Corporation"
                value={form.company}
                onChange={handleChange}
                required
                className="bg-surface-2 border-border focus:border-primary h-11"
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="email" className="text-sm font-medium">Company Email</Label>
              <Input
                id="email"
                name="email"
                type="email"
                placeholder="admin@yourcompany.com"
                value={form.email}
                onChange={handleChange}
                required
                className="bg-surface-2 border-border focus:border-primary h-11"
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="employees" className="text-sm font-medium">Number of Employees</Label>
              <select
                id="employees"
                name="employees"
                value={form.employees}
                onChange={handleChange}
                required
                className="w-full h-11 rounded-lg bg-surface-2 border border-border text-foreground text-sm px-3 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              >
                <option value="" disabled>Select range</option>
                {employeeCounts.map((c) => (
                  <option key={c} value={c}>{c} employees</option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="adminName" className="text-sm font-medium">Admin Name</Label>
              <Input
                id="adminName"
                name="adminName"
                placeholder="John Smith"
                value={form.adminName}
                onChange={handleChange}
                required
                className="bg-surface-2 border-border focus:border-primary h-11"
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="password" className="text-sm font-medium">Password</Label>
              <div className="relative">
                <Input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Create a strong password"
                  value={form.password}
                  onChange={handleChange}
                  required
                  className="bg-surface-2 border-border focus:border-primary h-11 pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <Button type="submit" className="w-full h-11 gradient-primary text-primary-foreground font-semibold mt-2">
              Create Account
            </Button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-sm text-muted-foreground">
              Already have an account?{" "}
              <Link to="/login" className="text-primary hover:underline font-medium">
                Sign in
              </Link>
            </p>
          </div>
        </div>

        <div className="mt-4 text-center">
          <Link to="/" className="text-sm text-muted-foreground hover:text-foreground flex items-center justify-center gap-1 transition-colors">
            <ArrowLeft className="w-3 h-3" /> Back to home
          </Link>
        </div>
      </div>
    </div>
  );
}
