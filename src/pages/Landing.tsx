import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Bot,
  Ticket,
  BookOpen,
  MessageSquare,
  BarChart3,
  Zap,
  CheckCircle2,
  ArrowRight,
  ChevronRight,
  Building2,
  Users,
  User,
  Star,
  Shield,
  Clock,
  TrendingUp,
  Globe,
} from "lucide-react";
import heroPreview from "@/assets/hero-preview.png";
import chatPreview from "@/assets/chat-preview.png";
import ticketsPreview from "@/assets/tickets-preview.png";

const features = [
  {
    icon: Bot,
    title: "AI IT Assistant",
    desc: "Employees get instant answers to IT questions 24/7 without waiting for a human agent.",
    color: "text-primary",
  },
  {
    icon: Ticket,
    title: "Smart Ticket Automation",
    desc: "AI creates, categorizes, and routes support tickets automatically based on context.",
    color: "text-accent",
  },
  {
    icon: BookOpen,
    title: "Knowledge Base AI Search",
    desc: "AI finds answers from your company documents, guides, and internal wikis instantly.",
    color: "text-primary",
  },
  {
    icon: MessageSquare,
    title: "Multi-Platform Chat",
    desc: "Works seamlessly in Slack, Teams, and the built-in web dashboard.",
    color: "text-accent",
  },
  {
    icon: BarChart3,
    title: "IT Analytics Dashboard",
    desc: "Monitor support performance, resolution times, and team efficiency in real-time.",
    color: "text-primary",
  },
  {
    icon: Zap,
    title: "Automation Workflows",
    desc: "Automate repetitive IT tasks like password resets, access requests, and onboarding.",
    color: "text-accent",
  },
];

const steps = [
  {
    num: "01",
    title: "Connect Your Tools",
    desc: "Connect your Google Workspace, Microsoft 365, Slack, or other enterprise tools in minutes.",
    icon: Globe,
  },
  {
    num: "02",
    title: "Employees Ask Questions",
    desc: "Employees simply chat with the AI assistant — no training required. It understands natural language.",
    icon: MessageSquare,
  },
  {
    num: "03",
    title: "AI Resolves or Escalates",
    desc: "AI solves issues instantly or creates a support ticket routed to the right IT agent.",
    icon: Bot,
  },
];

const benefits = [
  "Reduce IT support workload by up to 70%",
  "Resolve issues 5x faster with AI-first approach",
  "Boost employee productivity across the company",
  "Centralize all IT support in one platform",
  "AI-powered knowledge search across all documents",
];

const roles = [
  {
    icon: Building2,
    title: "Company Owners",
    desc: "Get full visibility into IT costs, reduce support overhead, and scale your team without hiring more IT staff.",
    tag: "Executive",
  },
  {
    icon: Shield,
    title: "IT Teams",
    desc: "Focus on complex issues while AI handles routine requests. Access analytics and automate repetitive workflows.",
    tag: "IT Admin",
  },
  {
    icon: User,
    title: "Employees",
    desc: "Get instant IT help without waiting. Ask questions in plain language and get step-by-step solutions.",
    tag: "End User",
  },
];

const plans = [
  {
    name: "Starter",
    price: "$49",
    period: "/mo",
    desc: "Perfect for small teams",
    features: ["Up to 50 employees", "AI Assistant", "Basic ticket system", "Email support", "5GB knowledge base"],
    cta: "Start Free Trial",
    highlight: false,
  },
  {
    name: "Growth",
    price: "$149",
    period: "/mo",
    desc: "For scaling companies",
    features: [
      "Up to 500 employees",
      "Advanced AI + automation",
      "Smart ticket routing",
      "Analytics dashboard",
      "50GB knowledge base",
      "Priority support",
    ],
    cta: "Start Free Trial",
    highlight: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    desc: "For large organizations",
    features: [
      "Unlimited employees",
      "Custom AI training",
      "Full API access",
      "Dedicated account manager",
      "Unlimited storage",
      "SLA guarantee",
    ],
    cta: "Contact Sales",
    highlight: false,
  },
];

const previews = [
  { img: heroPreview, label: "Admin Dashboard" },
  { img: ticketsPreview, label: "Ticket System" },
  { img: chatPreview, label: "Employee Chat" },
];

export default function Landing() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* NAV */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-border/50">
        <div className="container mx-auto flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center">
              <Bot className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="font-heading font-bold text-lg">AI IT Support</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm text-muted-foreground">
            <a href="#features" className="hover:text-foreground transition-colors">Features</a>
            <a href="#how-it-works" className="hover:text-foreground transition-colors">How It Works</a>
            <a href="#pricing" className="hover:text-foreground transition-colors">Pricing</a>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm" asChild>
              <Link to="/login">Login</Link>
            </Button>
            <Button size="sm" className="gradient-primary text-primary-foreground font-semibold" asChild>
              <Link to="/signup">Start Free Trial</Link>
            </Button>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section className="gradient-hero pt-32 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 right-10 w-96 h-96 rounded-full bg-primary/5 blur-3xl" />
          <div className="absolute bottom-0 left-10 w-80 h-80 rounded-full bg-accent/5 blur-3xl" />
        </div>
        <div className="container mx-auto relative z-10">
          <div className="text-center max-w-4xl mx-auto mb-16">
            <Badge className="mb-6 bg-primary/10 text-primary border-primary/20 hover:bg-primary/10">
              🤖 AI-Powered IT Support Platform
            </Badge>
            <h1 className="font-heading text-5xl md:text-7xl font-bold mb-6 leading-tight">
              Automate IT Support{" "}
              <span className="text-gradient">with AI</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
              Your employees get instant technical help through AI. Reduce IT workload and resolve issues faster — no more waiting in support queues.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="gradient-primary text-primary-foreground font-semibold glow-primary px-8" asChild>
                <Link to="/signup">
                  Start Free Trial <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="border-border hover:bg-surface-2 px-8">
                Book Demo
              </Button>
            </div>
            <div className="flex items-center justify-center gap-6 mt-8 text-sm text-muted-foreground">
              {["No credit card required", "14-day free trial", "Cancel anytime"].map((t) => (
                <span key={t} className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-status-open" />
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Hero image */}
          <div className="relative max-w-5xl mx-auto">
            <div className="rounded-2xl overflow-hidden border border-border/50 glow-primary shadow-2xl">
              <img src={heroPreview} alt="AI IT Support Dashboard" className="w-full" />
            </div>
            <div className="absolute -bottom-4 -right-4 w-32 h-32 rounded-full bg-accent/10 blur-2xl" />
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" className="py-24 bg-surface-1/50">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-accent/10 text-accent border-accent/20">How It Works</Badge>
            <h2 className="font-heading text-4xl font-bold mb-4">
              Up and running in <span className="text-gradient">3 simple steps</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Get your AI IT support system live in under 30 minutes.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((step, i) => (
              <div key={step.num} className="relative">
                {i < steps.length - 1 && (
                  <div className="hidden md:block absolute top-12 left-full w-full h-px bg-gradient-to-r from-primary/30 to-transparent -translate-y-1/2 z-10" />
                )}
                <div className="card-elevated rounded-2xl p-8 hover:border-primary/30 transition-colors group">
                  <div className="flex items-start gap-4 mb-6">
                    <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center shrink-0 group-hover:glow-primary transition-all">
                      <step.icon className="w-6 h-6 text-primary-foreground" />
                    </div>
                    <span className="font-heading text-5xl font-bold text-primary/20">{step.num}</span>
                  </div>
                  <h3 className="font-heading text-xl font-semibold mb-3">{step.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="py-24">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">Features</Badge>
            <h2 className="font-heading text-4xl font-bold mb-4">
              Everything your IT team <span className="text-gradient">needs</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              One platform that handles your entire IT support operation.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f) => (
              <div key={f.title} className="card-elevated rounded-2xl p-7 hover:border-primary/30 transition-all duration-300 group hover:-translate-y-1">
                <div className="w-12 h-12 rounded-xl bg-surface-2 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                  <f.icon className={`w-6 h-6 ${f.color}`} />
                </div>
                <h3 className="font-heading text-lg font-semibold mb-2">{f.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRODUCT PREVIEW */}
      <section className="py-24 bg-surface-1/50">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-accent/10 text-accent border-accent/20">Product Preview</Badge>
            <h2 className="font-heading text-4xl font-bold mb-4">
              See it in <span className="text-gradient">action</span>
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {previews.map((p) => (
              <div key={p.label} className="group cursor-pointer">
                <div className="rounded-xl overflow-hidden border border-border hover:border-primary/40 transition-colors shadow-xl group-hover:glow-primary">
                  <img src={p.img} alt={p.label} className="w-full object-cover h-48 object-top" />
                </div>
                <p className="text-center text-sm text-muted-foreground mt-3 font-medium">{p.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="py-24">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">Benefits</Badge>
              <h2 className="font-heading text-4xl font-bold mb-6">
                Why companies choose <span className="text-gradient">AI IT Support</span>
              </h2>
              <p className="text-muted-foreground text-lg mb-10 leading-relaxed">
                Stop drowning your IT team in repetitive tickets. Let AI handle the routine so your team can focus on what matters.
              </p>
              <ul className="space-y-4">
                {benefits.map((b) => (
                  <li key={b} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-status-open mt-0.5 shrink-0" />
                    <span className="text-foreground">{b}</span>
                  </li>
                ))}
              </ul>
              <Button className="mt-10 gradient-primary text-primary-foreground font-semibold" asChild>
                <Link to="/signup">Get Started <ChevronRight className="ml-1 w-4 h-4" /></Link>
              </Button>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: Clock, label: "Avg Resolution Time", value: "< 2 min", sub: "vs 4hrs industry avg" },
                { icon: TrendingUp, label: "Ticket Reduction", value: "70%", sub: "fewer tickets to humans" },
                { icon: Users, label: "Employee Satisfaction", value: "94%", sub: "satisfaction rate" },
                { icon: Star, label: "IT Team Efficiency", value: "5x", sub: "more tickets handled" },
              ].map((stat) => (
                <div key={stat.label} className="card-elevated rounded-2xl p-6 text-center">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-3">
                    <stat.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div className="font-heading text-3xl font-bold text-gradient mb-1">{stat.value}</div>
                  <div className="text-sm font-medium mb-1">{stat.label}</div>
                  <div className="text-xs text-muted-foreground">{stat.sub}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* WHO IS IT FOR */}
      <section className="py-24 bg-surface-1/50">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-accent/10 text-accent border-accent/20">Who It's For</Badge>
            <h2 className="font-heading text-4xl font-bold mb-4">
              Built for <span className="text-gradient">every role</span>
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {roles.map((r) => (
              <div key={r.title} className="card-elevated rounded-2xl p-8 hover:border-primary/30 transition-all hover:-translate-y-1 duration-300">
                <Badge className="mb-5 bg-primary/10 text-primary border-primary/20">{r.tag}</Badge>
                <div className="w-14 h-14 rounded-2xl bg-surface-2 flex items-center justify-center mb-5">
                  <r.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-heading text-xl font-semibold mb-3">{r.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{r.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" className="py-24">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">Pricing</Badge>
            <h2 className="font-heading text-4xl font-bold mb-4">
              Simple, transparent <span className="text-gradient">pricing</span>
            </h2>
            <p className="text-muted-foreground text-lg">Start free, scale as you grow.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`rounded-2xl p-8 relative flex flex-col ${
                  plan.highlight
                    ? "gradient-primary text-primary-foreground glow-primary"
                    : "card-elevated"
                }`}
              >
                {plan.highlight && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <Badge className="bg-accent text-accent-foreground border-0 font-semibold">Most Popular</Badge>
                  </div>
                )}
                <div className="mb-6">
                  <h3 className={`font-heading text-xl font-bold mb-1 ${plan.highlight ? "text-primary-foreground" : ""}`}>
                    {plan.name}
                  </h3>
                  <p className={`text-sm mb-4 ${plan.highlight ? "text-primary-foreground/70" : "text-muted-foreground"}`}>
                    {plan.desc}
                  </p>
                  <div className="flex items-baseline gap-1">
                    <span className={`font-heading text-4xl font-bold ${plan.highlight ? "text-primary-foreground" : ""}`}>
                      {plan.price}
                    </span>
                    <span className={`text-sm ${plan.highlight ? "text-primary-foreground/70" : "text-muted-foreground"}`}>
                      {plan.period}
                    </span>
                  </div>
                </div>
                <ul className="space-y-3 mb-8 flex-1">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-2.5 text-sm">
                      <CheckCircle2 className={`w-4 h-4 shrink-0 ${plan.highlight ? "text-primary-foreground" : "text-status-open"}`} />
                      <span className={plan.highlight ? "text-primary-foreground/90" : ""}>{f}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  className={
                    plan.highlight
                      ? "bg-primary-foreground text-primary font-semibold hover:bg-primary-foreground/90"
                      : "gradient-primary text-primary-foreground font-semibold"
                  }
                  asChild
                >
                  <Link to="/signup">{plan.cta}</Link>
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 gradient-hero" />
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-primary/10 blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-80 h-80 rounded-full bg-accent/10 blur-3xl" />
        </div>
        <div className="container mx-auto text-center relative z-10">
          <h2 className="font-heading text-5xl font-bold mb-6">
            Let AI handle your <span className="text-gradient">IT support.</span>
          </h2>
          <p className="text-muted-foreground text-xl mb-10 max-w-xl mx-auto">
            Join hundreds of companies already using AI IT Support Agent to transform their IT operations.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="gradient-primary text-primary-foreground font-semibold glow-primary px-10" asChild>
              <Link to="/signup">Start Free Trial <ArrowRight className="ml-2 w-4 h-4" /></Link>
            </Button>
            <Button size="lg" variant="outline" className="border-border hover:bg-surface-2 px-10" asChild>
              <Link to="/login">Login</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-border py-10 bg-surface-1">
        <div className="container mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded gradient-primary flex items-center justify-center">
              <Bot className="w-3 h-3 text-primary-foreground" />
            </div>
            <span className="font-heading font-semibold text-sm">AI IT Support Agent</span>
          </div>
          <p className="text-muted-foreground text-sm">© 2024 AI IT Support Agent. All rights reserved.</p>
          <div className="flex gap-6 text-sm text-muted-foreground">
            <a href="#" className="hover:text-foreground transition-colors">Privacy</a>
            <a href="#" className="hover:text-foreground transition-colors">Terms</a>
            <a href="#" className="hover:text-foreground transition-colors">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
