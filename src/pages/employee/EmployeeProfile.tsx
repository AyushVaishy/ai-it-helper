import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  User, Mail, Building2, Briefcase, Ticket,
  MessageSquare, CheckCircle2, Clock, Save, Camera,
  Shield, Bell, Key, LogOut, ChevronRight, Monitor,
} from "lucide-react";
import { Link } from "react-router-dom";

const activityLog = [
  { icon: Ticket, text: "Opened ticket TKT-041: VPN connection dropping", time: "2h ago", type: "ticket", color: "text-status-pending", bg: "bg-status-pending/10" },
  { icon: MessageSquare, text: "AI chat: VPN setup help guide", time: "5h ago", type: "ai", color: "text-primary", bg: "bg-primary/10" },
  { icon: Key, text: "Access request submitted: Google Analytics", time: "1d ago", type: "access", color: "text-accent", bg: "bg-accent/10" },
  { icon: CheckCircle2, text: "Ticket TKT-035 resolved: Shared drive access", time: "3d ago", type: "resolved", color: "text-status-open", bg: "bg-status-open/10" },
  { icon: Ticket, text: "Opened ticket TKT-039: Monitor flickering", time: "2d ago", type: "ticket", color: "text-status-pending", bg: "bg-status-pending/10" },
  { icon: CheckCircle2, text: "Access request approved: Figma (Design)", time: "5d ago", type: "resolved", color: "text-status-open", bg: "bg-status-open/10" },
];

const recentTickets = [
  { id: "TKT-041", issue: "VPN connection dropping", status: "open", priority: "high" },
  { id: "TKT-039", issue: "Monitor display flickering", status: "in-progress", priority: "medium" },
  { id: "TKT-035", issue: "Shared drive access denied", status: "resolved", priority: "high" },
];

const statusBadge: Record<string, string> = {
  open: "bg-status-pending/15 text-status-pending border-status-pending/20",
  "in-progress": "bg-primary/15 text-primary border-primary/20",
  resolved: "bg-status-open/15 text-status-open border-status-open/20",
};

export default function EmployeeProfile() {
  const [saved, setSaved] = useState(false);
  const [activeTab, setActiveTab] = useState<"profile" | "activity" | "tickets">("profile");
  const [form, setForm] = useState({
    name: "Alex Johnson",
    email: "alex.johnson@company.com",
    dept: "Engineering",
    role: "Senior Software Engineer",
    phone: "+1 (555) 234-5678",
    location: "San Francisco, CA",
  });

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const tabs = [
    { key: "profile", label: "Profile Settings" },
    { key: "activity", label: "Activity Log" },
    { key: "tickets", label: "Ticket History" },
  ] as const;

  return (
    <div className="space-y-5 animate-fade-in max-w-4xl">
      <div>
        <h1 className="font-heading text-2xl font-bold">My Profile</h1>
        <p className="text-muted-foreground text-sm mt-0.5">
          Manage your account settings and view your activity
        </p>
      </div>

      {/* Profile header card */}
      <div className="card-elevated rounded-xl p-6">
        <div className="flex items-start gap-5">
          {/* Avatar */}
          <div className="relative shrink-0">
            <div className="w-20 h-20 rounded-2xl gradient-primary flex items-center justify-center text-3xl font-bold text-primary-foreground font-heading select-none">
              AJ
            </div>
            <button className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-surface-3 border-2 border-card flex items-center justify-center hover:bg-surface-2 transition-colors">
              <Camera className="w-3.5 h-3.5 text-muted-foreground" />
            </button>
          </div>

          {/* Info */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="font-heading text-xl font-bold">{form.name}</h2>
                <p className="text-muted-foreground text-sm">{form.role}</p>
                <div className="flex items-center gap-2 mt-2 flex-wrap">
                  <Badge className="bg-primary/10 text-primary border-primary/20 text-xs">
                    Employee
                  </Badge>
                  <Badge className="bg-status-open/10 text-status-open border-status-open/20 text-xs">
                    Active
                  </Badge>
                  <Badge className="bg-surface-3 text-muted-foreground border-border text-xs">
                    {form.dept}
                  </Badge>
                </div>
              </div>
              <Button
                variant="outline"
                size="sm"
                className="border-border hover:border-destructive/40 hover:text-destructive shrink-0"
                asChild
              >
                <Link to="/login">
                  <LogOut className="w-3.5 h-3.5 mr-1.5" /> Sign out
                </Link>
              </Button>
            </div>
          </div>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-4 gap-3 mt-5 pt-5 border-t border-border">
          {[
            { label: "Open Tickets", value: "3", color: "text-status-pending" },
            { label: "Resolved", value: "12", color: "text-status-open" },
            { label: "AI Chats", value: "8", color: "text-primary" },
            { label: "Requests", value: "4", color: "text-accent" },
          ].map((s) => (
            <div key={s.label} className="text-center">
              <p className={`font-heading text-2xl font-bold ${s.color}`}>{s.value}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-surface-2 rounded-xl p-1 w-fit">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              activeTab === tab.key
                ? "bg-card text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Profile Settings Tab */}
      {activeTab === "profile" && (
        <div className="grid lg:grid-cols-3 gap-5 animate-fade-in">
          <div className="lg:col-span-2">
            <div className="card-elevated rounded-xl p-5">
              <h3 className="font-heading text-sm font-semibold mb-4">Personal Information</h3>
              {saved && (
                <div className="rounded-xl border border-status-open/30 bg-status-open/8 p-3 flex items-center gap-2 mb-4 animate-fade-in">
                  <CheckCircle2 className="w-4 h-4 text-status-open shrink-0" />
                  <p className="text-xs font-medium">Profile updated successfully!</p>
                </div>
              )}
              <form onSubmit={handleSave}>
                <div className="grid grid-cols-2 gap-4 mb-4">
                  {[
                    { label: "Full Name", icon: User, field: "name" as const, placeholder: "John Smith" },
                    { label: "Email Address", icon: Mail, field: "email" as const, placeholder: "email@company.com" },
                    { label: "Department", icon: Building2, field: "dept" as const, placeholder: "Engineering" },
                    { label: "Job Title", icon: Briefcase, field: "role" as const, placeholder: "Software Engineer" },
                    { label: "Phone", icon: User, field: "phone" as const, placeholder: "+1 (555) 000-0000" },
                    { label: "Location", icon: Building2, field: "location" as const, placeholder: "City, Country" },
                  ].map(({ label, icon: Icon, field, placeholder }) => (
                    <div key={field} className="space-y-1.5">
                      <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide flex items-center gap-1.5">
                        <Icon className="w-3 h-3" />
                        {label}
                      </label>
                      <input
                        value={form[field]}
                        onChange={(e) => setForm({ ...form, [field]: e.target.value })}
                        placeholder={placeholder}
                        className="w-full h-10 px-3.5 rounded-lg bg-surface-2 border border-border text-sm focus:outline-none focus:border-primary transition-colors"
                      />
                    </div>
                  ))}
                </div>
                <Button
                  type="submit"
                  className="gradient-primary text-primary-foreground font-semibold h-9 text-sm"
                >
                  <Save className="w-3.5 h-3.5 mr-1.5" /> Save Changes
                </Button>
              </form>
            </div>
          </div>

          <div className="space-y-4">
            {/* Security */}
            <div className="card-elevated rounded-xl p-5">
              <div className="flex items-center gap-2 mb-4">
                <Shield className="w-4 h-4 text-primary" />
                <h3 className="font-heading text-sm font-semibold">Security</h3>
              </div>
              <div className="space-y-2">
                {[
                  { label: "Change Password", icon: Key },
                  { label: "Two-Factor Auth", icon: Shield },
                  { label: "Login Sessions", icon: Monitor },
                ].map(({ label, icon: Icon }) => (
                  <button
                    key={label}
                    className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg hover:bg-surface-2 transition-colors text-sm group"
                  >
                    <span className="flex items-center gap-2.5">
                      <Icon className="w-3.5 h-3.5 text-muted-foreground group-hover:text-primary transition-colors" />
                      {label}
                    </span>
                    <ChevronRight className="w-3.5 h-3.5 text-muted-foreground" />
                  </button>
                ))}
              </div>
            </div>

            {/* Notifications */}
            <div className="card-elevated rounded-xl p-5">
              <div className="flex items-center gap-2 mb-4">
                <Bell className="w-4 h-4 text-primary" />
                <h3 className="font-heading text-sm font-semibold">Notifications</h3>
              </div>
              <div className="space-y-3">
                {[
                  { label: "Ticket updates", enabled: true },
                  { label: "AI responses", enabled: true },
                  { label: "Access requests", enabled: false },
                ].map((n) => (
                  <div key={n.label} className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">{n.label}</span>
                    <div
                      className={`w-9 h-5 rounded-full transition-all cursor-pointer ${
                        n.enabled ? "bg-primary" : "bg-surface-3"
                      } relative`}
                    >
                      <div
                        className={`w-4 h-4 rounded-full bg-card absolute top-0.5 transition-all ${
                          n.enabled ? "left-[18px]" : "left-0.5"
                        }`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Activity Tab */}
      {activeTab === "activity" && (
        <div className="card-elevated rounded-xl overflow-hidden animate-fade-in">
          <div className="px-5 py-4 border-b border-border bg-surface-2/30">
            <p className="text-sm font-semibold">Recent Activity</p>
            <p className="text-xs text-muted-foreground">Your last 30 days of activity</p>
          </div>
          <div className="divide-y divide-border">
            {activityLog.map((a, i) => (
              <div key={i} className="flex items-center gap-4 px-5 py-4 hover:bg-surface-2/30 transition-colors">
                <div className={`w-9 h-9 rounded-xl ${a.bg} flex items-center justify-center shrink-0`}>
                  <a.icon className={`w-4 h-4 ${a.color}`} />
                </div>
                <p className="flex-1 text-sm leading-snug">{a.text}</p>
                <span className="text-xs text-muted-foreground shrink-0 flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {a.time}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tickets Tab */}
      {activeTab === "tickets" && (
        <div className="card-elevated rounded-xl overflow-hidden animate-fade-in">
          <div className="px-5 py-4 border-b border-border bg-surface-2/30">
            <p className="text-sm font-semibold">Ticket History</p>
            <p className="text-xs text-muted-foreground">All your support tickets</p>
          </div>
          <div className="divide-y divide-border">
            {recentTickets.map((t) => (
              <div key={t.id} className="flex items-center gap-4 px-5 py-4 hover:bg-surface-2/30 transition-colors">
                <div className="w-9 h-9 rounded-xl bg-surface-2 flex items-center justify-center shrink-0">
                  <Ticket className="w-4 h-4 text-muted-foreground" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{t.issue}</p>
                  <p className="text-xs text-muted-foreground font-mono">{t.id}</p>
                </div>
                <Badge className={`text-xs border shrink-0 ${statusBadge[t.status]}`}>
                  {t.status === "in-progress" ? "In Progress" : t.status.charAt(0).toUpperCase() + t.status.slice(1)}
                </Badge>
              </div>
            ))}
          </div>
          <div className="px-5 py-3 border-t border-border">
            <Link to="/employee/tickets" className="text-xs text-primary hover:underline flex items-center gap-1">
              View all tickets <ChevronRight className="w-3 h-3" />
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
