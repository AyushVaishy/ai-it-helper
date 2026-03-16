import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Bot, Ticket, BookOpen, MessageSquare, BarChart3, Zap,
  CheckCircle2, ArrowRight, ChevronRight, Building2, Users,
  User, Shield, Clock, TrendingUp, Globe, Sparkles,
  Menu, X, Star,
} from "lucide-react";
import heroPreview from "@/assets/hero-preview.png";
import chatPreview from "@/assets/chat-preview.png";
import ticketsPreview from "@/assets/tickets-preview.png";

/* ─── Data ─── */
const features = [
  { icon: Bot, title: "AI IT Assistant", desc: "Employees get instant answers 24/7 — no queues, no delays.", accent: false },
  { icon: Ticket, title: "Smart Ticket Automation", desc: "AI creates, categorizes, and routes tickets automatically.", accent: true },
  { icon: BookOpen, title: "Knowledge Base AI Search", desc: "Instant answers from your internal docs and guides.", accent: false },
  { icon: MessageSquare, title: "Multi-Platform Chat", desc: "Works in Slack, Teams, and the built-in web dashboard.", accent: true },
  { icon: BarChart3, title: "IT Analytics Dashboard", desc: "Real-time insights on performance and resolution rates.", accent: false },
  { icon: Zap, title: "Automation Workflows", desc: "Automate password resets, access requests, and onboarding.", accent: true },
];

const steps = [
  { num: "01", icon: Globe, title: "Connect Your Tools", desc: "Connect Google Workspace, Microsoft 365, Slack, or other enterprise tools in minutes." },
  { num: "02", icon: MessageSquare, title: "Employees Ask Questions", desc: "Employees simply chat with the AI — no training required. It understands natural language." },
  { num: "03", icon: Bot, title: "AI Resolves or Escalates", desc: "AI solves issues instantly or creates a routed support ticket to the right IT agent." },
];

const stats = [
  { icon: Clock, value: "< 2 min", label: "Avg Resolution", sub: "vs 4 hrs industry avg" },
  { icon: TrendingUp, value: "70%", label: "Ticket Reduction", sub: "Handled by AI" },
  { icon: Users, value: "94%", label: "Satisfaction", sub: "Employee rating" },
  { icon: Star, value: "5×", label: "IT Efficiency", sub: "More tickets handled" },
];

const roles = [
  { icon: Building2, tag: "Executive", title: "Company Owners", desc: "Full visibility into IT costs. Scale your team without hiring more IT staff." },
  { icon: Shield, tag: "IT Admin", title: "IT Teams", desc: "Focus on complex issues while AI handles routine requests. Full analytics included." },
  { icon: User, tag: "End User", title: "Employees", desc: "Instant IT help in plain language. Step-by-step solutions without waiting." },
];

const testimonials = [
  { quote: "Our ticket backlog dropped by 68% in the first month. The AI handles everything routine.", name: "Ryan S.", role: "IT Director", company: "TechFlow Inc.", initials: "RS" },
  { quote: "The AI chat is so good our employees forget they're not talking to a human.", name: "Priya M.", role: "Head of Operations", company: "Nexara Group", initials: "PM" },
  { quote: "Setup took 25 minutes. We were live the same day. Incredible product.", name: "Tom K.", role: "CTO", company: "Vertex Labs", initials: "TK" },
];

const plans = [
  {
    name: "Starter", price: "$49", period: "/mo", desc: "Perfect for small teams",
    features: ["Up to 50 employees", "AI Assistant", "Basic ticket system", "5 GB knowledge base", "Email support"],
    cta: "Start Free Trial", highlight: false,
  },
  {
    name: "Growth", price: "$149", period: "/mo", desc: "For scaling companies",
    features: ["Up to 500 employees", "Advanced AI + automation", "Smart ticket routing", "Analytics dashboard", "50 GB knowledge base", "Priority support"],
    cta: "Start Free Trial", highlight: true,
  },
  {
    name: "Enterprise", price: "Custom", period: "", desc: "For large organizations",
    features: ["Unlimited employees", "Custom AI training", "Full API access", "Dedicated success manager", "Unlimited storage", "99.9% SLA"],
    cta: "Contact Sales", highlight: false,
  },
];

const previews = [
  { img: heroPreview, label: "Admin Dashboard", desc: "Full overview & analytics" },
  { img: ticketsPreview, label: "Ticket System", desc: "Smart ticket management" },
  { img: chatPreview, label: "Employee Chat", desc: "AI-powered assistant" },
];

/* ─── Component ─── */
export default function Landing() {
  const [navScrolled, setNavScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setNavScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">

      {/* ── NAVBAR ── */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          navScrolled ? "glass border-b border-border/60 shadow-card" : "bg-transparent border-b border-transparent"
        }`}
      >
        <div className="container mx-auto flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center group-hover:scale-105 transition-transform">
              <Bot className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="font-heading font-bold text-base">AI IT Support</span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8 text-sm">
            {[
              { href: "#features", label: "Features" },
              { href: "#how-it-works", label: "How It Works" },
              { href: "#pricing", label: "Pricing" },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-muted-foreground hover:text-foreground transition-colors font-medium"
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-2.5">
            <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground" asChild>
              <Link to="/login">Sign In</Link>
            </Button>
            <Button size="sm" className="gradient-primary text-primary-foreground font-semibold h-9 px-4" asChild>
              <Link to="/signup">Start Free Trial</Link>
            </Button>
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden text-muted-foreground hover:text-foreground"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="md:hidden glass border-t border-border/50 px-4 py-4 space-y-3">
            {["#features", "#how-it-works", "#pricing"].map((href) => (
              <a key={href} href={href} onClick={() => setMobileMenuOpen(false)} className="block text-sm text-muted-foreground hover:text-foreground py-2">
                {href.replace("#", "").replace("-", " ").replace(/\b\w/g, l => l.toUpperCase())}
              </a>
            ))}
            <div className="flex gap-2 pt-2 border-t border-border/50">
              <Button variant="outline" size="sm" className="flex-1 border-border" asChild>
                <Link to="/login">Sign In</Link>
              </Button>
              <Button size="sm" className="flex-1 gradient-primary text-primary-foreground" asChild>
                <Link to="/signup">Start Free Trial</Link>
              </Button>
            </div>
          </div>
        )}
      </nav>

      {/* ── HERO ── */}
      <section className="gradient-hero pt-28 pb-24 relative overflow-hidden">
        {/* Bg glows */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-[-5%] right-[-5%] w-[600px] h-[600px] rounded-full bg-primary/8 blur-[80px]" />
          <div className="absolute bottom-0 left-[-5%] w-[500px] h-[500px] rounded-full bg-accent/6 blur-[80px]" />
        </div>
        {/* Grid */}
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.025]"
          style={{
            backgroundImage: "linear-gradient(hsl(var(--primary)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--primary)) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />

        <div className="container mx-auto relative z-10">
          {/* Hero text */}
          <div className="text-center max-w-4xl mx-auto mb-14">
            <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-4 py-1.5 mb-8">
              <Sparkles className="w-3.5 h-3.5 text-primary" />
              <span className="text-xs font-semibold text-primary tracking-wide">AI-Powered Enterprise IT Support</span>
            </div>

            <h1 className="font-heading text-5xl sm:text-6xl md:text-7xl font-bold leading-[1.05] tracking-tight mb-6">
              Automate IT Support
              <br />
              <span className="text-gradient">with AI</span>
            </h1>

            <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed mb-10">
              Your employees get instant technical help through AI. Reduce IT workload, resolve issues faster, and eliminate support queues forever.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-8">
              <Button
                size="lg"
                className="gradient-primary text-primary-foreground font-semibold glow-primary h-12 px-8 text-base"
                asChild
              >
                <Link to="/signup">
                  Start Free Trial <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="h-12 px-8 text-base border-border/60 hover:bg-surface-2 hover:border-primary/30"
                asChild
              >
                <Link to="/login">See Live Demo</Link>
              </Button>
            </div>

            <div className="flex items-center justify-center gap-6 text-sm text-muted-foreground flex-wrap">
              {["No credit card required", "14-day free trial", "Cancel anytime"].map((text) => (
                <span key={text} className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-status-open" />
                  {text}
                </span>
              ))}
            </div>
          </div>

          {/* Hero image */}
          <div className="relative max-w-5xl mx-auto">
            {/* Glow behind image */}
            <div className="absolute -inset-4 rounded-3xl bg-primary/10 blur-2xl" />
            <div className="relative rounded-2xl overflow-hidden border border-border/50 shadow-[0_25px_80px_hsl(222_47%_4%/0.6)] hover:border-primary/30 transition-colors">
              <img
                src={heroPreview}
                alt="AI IT Support Dashboard — Admin View"
                className="w-full"
                loading="eager"
              />
              {/* Bottom fade */}
              <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent" />
            </div>

            {/* Floating badges */}
            <div className="absolute -top-4 -right-4 bg-card border border-border rounded-xl px-3 py-2 shadow-card hidden sm:flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-status-open animate-pulse" />
              <span className="text-xs font-medium">AI Online · 342 users</span>
            </div>
            <div className="absolute -bottom-4 -left-4 bg-card border border-border rounded-xl px-3 py-2 shadow-card hidden sm:flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-status-open" />
              <span className="text-xs font-medium">896 tickets resolved today</span>
            </div>
          </div>

          {/* Social proof logos */}
          <div className="mt-16 text-center">
            <p className="text-xs text-muted-foreground uppercase tracking-widest mb-6 font-semibold">
              Trusted by IT teams at
            </p>
            <div className="flex items-center justify-center gap-8 flex-wrap">
              {["TechFlow Inc.", "Nexara Group", "Vertex Labs", "Axiom Corp.", "CloudBase"].map((name) => (
                <span key={name} className="text-sm text-muted-foreground/50 font-semibold tracking-wide">
                  {name}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section id="how-it-works" className="py-24 relative">
        <div className="absolute inset-0 bg-surface-1/30" />
        <div className="container mx-auto relative z-10">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-accent/10 text-accent border-accent/20 px-3 py-1">How It Works</Badge>
            <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4 tracking-tight">
              Up and running in <span className="text-gradient">3 simple steps</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto">
              Get your AI IT support platform live in under 30 minutes.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6 relative">
            {/* Connector line */}
            <div className="hidden md:block absolute top-[52px] left-[33%] right-[33%] h-px bg-gradient-to-r from-primary/20 via-primary/40 to-primary/20" />
            {steps.map((step, i) => (
              <div key={step.num} className="card-interactive rounded-2xl p-8 group">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform shadow-card">
                    <step.icon className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <span className="font-heading text-5xl font-bold text-primary/15 select-none">{step.num}</span>
                </div>
                <h3 className="font-heading text-xl font-semibold mb-3">{step.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section id="features" className="py-24">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-primary/10 text-primary border-primary/20 px-3 py-1">Features</Badge>
            <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4 tracking-tight">
              Everything IT support <span className="text-gradient">needs</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto">
              One platform that handles your entire IT support operation.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map((f) => (
              <div
                key={f.title}
                className="card-interactive rounded-2xl p-7 group"
              >
                <div className={`w-11 h-11 rounded-xl ${f.accent ? "bg-accent/10 border border-accent/20" : "bg-primary/10 border border-primary/20"} flex items-center justify-center mb-5 group-hover:scale-105 transition-transform`}>
                  <f.icon className={`w-5 h-5 ${f.accent ? "text-accent" : "text-primary"}`} />
                </div>
                <h3 className="font-heading text-base font-semibold mb-2">{f.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PRODUCT PREVIEW ── */}
      <section className="py-24 relative">
        <div className="absolute inset-0 bg-surface-1/30" />
        <div className="container mx-auto relative z-10">
          <div className="text-center mb-14">
            <Badge className="mb-4 bg-accent/10 text-accent border-accent/20 px-3 py-1">Product Preview</Badge>
            <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4 tracking-tight">
              See it in <span className="text-gradient">action</span>
            </h2>
            <p className="text-muted-foreground text-lg">
              Built for real enterprise workflows.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            {previews.map((p) => (
              <div key={p.label} className="group cursor-pointer">
                <div className="rounded-xl overflow-hidden border border-border hover:border-primary/40 transition-all shadow-card group-hover:shadow-[0_8px_32px_hsl(222_47%_4%/0.5)] group-hover:-translate-y-1">
                  <img src={p.img} alt={p.label} className="w-full object-cover h-48 object-top" />
                </div>
                <div className="mt-3 px-1">
                  <p className="text-sm font-semibold">{p.label}</p>
                  <p className="text-xs text-muted-foreground">{p.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── BENEFITS / STATS ── */}
      <section className="py-24">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <Badge className="mb-4 bg-primary/10 text-primary border-primary/20 px-3 py-1">Why It Works</Badge>
              <h2 className="font-heading text-4xl md:text-5xl font-bold mb-6 tracking-tight leading-tight">
                Why companies choose{" "}
                <span className="text-gradient">AI IT Support</span>
              </h2>
              <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                Stop drowning your IT team in repetitive tickets. Let AI handle the routine so your team can focus on what actually matters.
              </p>
              <ul className="space-y-3 mb-10">
                {[
                  "Reduce IT support workload by up to 70%",
                  "Resolve issues 5× faster with AI-first approach",
                  "Boost employee productivity across the company",
                  "Centralise all IT support in one platform",
                  "AI-powered search across all company documents",
                ].map((b) => (
                  <li key={b} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-status-open shrink-0 mt-0.5" />
                    <span className="text-sm leading-relaxed">{b}</span>
                  </li>
                ))}
              </ul>
              <Button className="gradient-primary text-primary-foreground font-semibold h-11 px-6" asChild>
                <Link to="/signup">Get Started Free <ChevronRight className="w-4 h-4 ml-1" /></Link>
              </Button>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {stats.map((s) => (
                <div key={s.label} className="card-interactive rounded-2xl p-6 text-center group">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center mx-auto mb-4 group-hover:scale-105 transition-transform">
                    <s.icon className="w-5 h-5 text-primary" />
                  </div>
                  <p className="stat-number text-3xl text-gradient mb-1">{s.value}</p>
                  <p className="text-sm font-medium mb-1">{s.label}</p>
                  <p className="text-xs text-muted-foreground">{s.sub}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── WHO IS IT FOR ── */}
      <section className="py-24 relative">
        <div className="absolute inset-0 bg-surface-1/30" />
        <div className="container mx-auto relative z-10">
          <div className="text-center mb-14">
            <Badge className="mb-4 bg-accent/10 text-accent border-accent/20 px-3 py-1">Who It's For</Badge>
            <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4 tracking-tight">
              Built for <span className="text-gradient">every role</span>
            </h2>
            <p className="text-muted-foreground text-lg">From executive to end user.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {roles.map((r, i) => (
              <div key={r.title} className="card-interactive rounded-2xl p-8 group">
                <Badge
                  className={`mb-5 ${i === 1 ? "bg-accent/10 text-accent border-accent/20" : "bg-primary/10 text-primary border-primary/20"}`}
                >
                  {r.tag}
                </Badge>
                <div className="w-14 h-14 rounded-2xl bg-surface-2 border border-border flex items-center justify-center mb-5 group-hover:scale-105 transition-transform">
                  <r.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-heading text-xl font-semibold mb-3">{r.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{r.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="py-24">
        <div className="container mx-auto">
          <div className="text-center mb-14">
            <Badge className="mb-4 bg-primary/10 text-primary border-primary/20 px-3 py-1">Testimonials</Badge>
            <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4 tracking-tight">
              Loved by <span className="text-gradient">IT teams</span>
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            {testimonials.map((t) => (
              <div key={t.name} className="card-interactive rounded-2xl p-7 group flex flex-col">
                <div className="flex gap-0.5 mb-5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <p className="text-sm leading-relaxed text-foreground/80 flex-1 mb-6">
                  "{t.quote}"
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full gradient-primary flex items-center justify-center text-xs font-bold text-primary-foreground shrink-0">
                    {t.initials}
                  </div>
                  <div>
                    <p className="text-sm font-semibold">{t.name}</p>
                    <p className="text-xs text-muted-foreground">{t.role}, {t.company}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PRICING ── */}
      <section id="pricing" className="py-24 relative">
        <div className="absolute inset-0 bg-surface-1/30" />
        <div className="container mx-auto relative z-10">
          <div className="text-center mb-14">
            <Badge className="mb-4 bg-primary/10 text-primary border-primary/20 px-3 py-1">Pricing</Badge>
            <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4 tracking-tight">
              Simple, transparent <span className="text-gradient">pricing</span>
            </h2>
            <p className="text-muted-foreground text-lg">Start free. Scale as you grow. No hidden fees.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`rounded-2xl p-8 relative flex flex-col ${
                  plan.highlight
                    ? "gradient-primary glow-primary"
                    : "card-elevated hover:border-primary/30 transition-colors"
                }`}
              >
                {plan.highlight && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                    <span className="bg-accent text-accent-foreground text-xs font-bold px-3 py-1 rounded-full border border-accent/30">
                      Most Popular
                    </span>
                  </div>
                )}
                <div className="mb-7">
                  <h3 className={`font-heading text-xl font-bold mb-1 ${plan.highlight ? "text-primary-foreground" : ""}`}>
                    {plan.name}
                  </h3>
                  <p className={`text-xs mb-5 ${plan.highlight ? "text-primary-foreground/70" : "text-muted-foreground"}`}>
                    {plan.desc}
                  </p>
                  <div className="flex items-baseline gap-1">
                    <span className={`font-heading text-4xl font-bold tracking-tight ${plan.highlight ? "text-primary-foreground" : ""}`}>
                      {plan.price}
                    </span>
                    {plan.period && (
                      <span className={`text-sm ${plan.highlight ? "text-primary-foreground/60" : "text-muted-foreground"}`}>
                        {plan.period}
                      </span>
                    )}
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
                      ? "w-full bg-primary-foreground text-primary font-bold hover:bg-primary-foreground/90 h-11"
                      : "w-full gradient-primary text-primary-foreground font-bold h-11"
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

      {/* ── FINAL CTA ── */}
      <section className="py-28 relative overflow-hidden">
        <div className="absolute inset-0 gradient-hero" />
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/4 w-[500px] h-[500px] rounded-full bg-primary/8 blur-[80px]" />
          <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] rounded-full bg-accent/7 blur-[80px]" />
        </div>
        {/* Grid */}
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.025]"
          style={{
            backgroundImage: "linear-gradient(hsl(var(--primary)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--primary)) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />

        <div className="container mx-auto text-center relative z-10">
          <Badge className="mb-6 bg-primary/10 text-primary border-primary/20 px-3 py-1">
            Get started today
          </Badge>
          <h2 className="font-heading text-5xl md:text-6xl font-bold mb-6 tracking-tight leading-tight">
            Let AI handle your
            <br />
            <span className="text-gradient">IT support.</span>
          </h2>
          <p className="text-muted-foreground text-xl max-w-xl mx-auto mb-10 leading-relaxed">
            Join 500+ companies using AI IT Support Agent to transform their IT operations.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="gradient-primary text-primary-foreground font-bold glow-primary h-13 px-10 text-base"
              asChild
            >
              <Link to="/signup">
                Start Free Trial <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="h-13 px-10 text-base border-border/60 hover:bg-surface-2 hover:border-primary/30"
              asChild
            >
              <Link to="/login">Sign In</Link>
            </Button>
          </div>
          <p className="text-xs text-muted-foreground mt-5">
            No credit card required · 14-day free trial · Cancel anytime
          </p>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="border-t border-border bg-surface-1 py-12">
        <div className="container mx-auto">
          <div className="grid sm:grid-cols-4 gap-8 mb-10">
            {/* Brand */}
            <div className="sm:col-span-1">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-7 h-7 rounded-lg gradient-primary flex items-center justify-center">
                  <Bot className="w-3.5 h-3.5 text-primary-foreground" />
                </div>
                <span className="font-heading font-bold text-sm">AI IT Support</span>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Enterprise-grade AI IT support platform for modern companies.
              </p>
            </div>

            {/* Links */}
            {[
              { title: "Product", links: ["Features", "Pricing", "Changelog", "Roadmap"] },
              { title: "Company", links: ["About", "Blog", "Careers", "Contact"] },
              { title: "Legal", links: ["Privacy Policy", "Terms of Service", "Security", "GDPR"] },
            ].map((col) => (
              <div key={col.title}>
                <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground/60 mb-3">{col.title}</p>
                <ul className="space-y-2">
                  {col.links.map((l) => (
                    <li key={l}>
                      <a href="#" className="text-xs text-muted-foreground hover:text-foreground transition-colors">{l}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="border-t border-border pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-xs text-muted-foreground">© 2024 AI IT Support Agent. All rights reserved.</p>
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-status-open animate-pulse" />
              <span className="text-xs text-muted-foreground">All systems operational</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
