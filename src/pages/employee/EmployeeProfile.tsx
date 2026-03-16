import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { User, Mail, Building2, Briefcase, Ticket, MessageSquare, CheckCircle2, Clock, Save } from "lucide-react";

const activity = [
  { icon: Ticket, text: "Opened ticket TKT-041: VPN connection issue", time: "2h ago", type: "ticket" },
  { icon: MessageSquare, text: "AI chat: VPN setup help", time: "5h ago", type: "ai" },
  { icon: CheckCircle2, text: "Ticket TKT-035 resolved: Shared drive access", time: "3d ago", type: "resolved" },
  { icon: Ticket, text: "Opened ticket TKT-039: Monitor flickering", time: "2d ago", type: "ticket" },
];

export default function EmployeeProfile() {
  const [saved, setSaved] = useState(false);
  const [form, setForm] = useState({ name: "Alex Johnson", email: "alex.johnson@company.com", dept: "Engineering", role: "Senior Software Engineer" });

  const handleSave = () => { setSaved(true); setTimeout(() => setSaved(false), 2500); };

  return (
    <div className="space-y-6 animate-fade-in max-w-3xl">
      <h1 className="font-heading text-2xl font-bold">My Profile</h1>

      {saved && (
        <div className="rounded-xl border border-status-open/30 bg-status-open/10 p-4 flex items-center gap-3">
          <CheckCircle2 className="w-5 h-5 text-status-open shrink-0" />
          <p className="text-sm font-medium">Profile updated successfully!</p>
        </div>
      )}

      <div className="card-elevated rounded-xl p-6">
        <div className="flex items-center gap-5 mb-6 pb-6 border-b border-border">
          <div className="w-20 h-20 rounded-2xl gradient-primary flex items-center justify-center text-3xl font-bold text-primary-foreground font-heading">
            AJ
          </div>
          <div>
            <h2 className="font-heading text-xl font-bold">{form.name}</h2>
            <p className="text-muted-foreground text-sm">{form.role}</p>
            <div className="flex items-center gap-2 mt-2">
              <Badge className="bg-primary/10 text-primary border-primary/20 text-xs">Employee</Badge>
              <Badge className="bg-status-open/10 text-status-open border-status-open/20 text-xs">Active</Badge>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {[
            { label: "Full Name", icon: User, field: "name" as const },
            { label: "Email", icon: Mail, field: "email" as const },
            { label: "Department", icon: Building2, field: "dept" as const },
            { label: "Job Title", icon: Briefcase, field: "role" as const },
          ].map(({ label, icon: Icon, field }) => (
            <div key={field} className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground uppercase tracking-wide flex items-center gap-1.5">
                <Icon className="w-3 h-3" />{label}
              </label>
              <input
                value={form[field]}
                onChange={(e) => setForm({ ...form, [field]: e.target.value })}
                className="w-full h-10 px-3 rounded-lg bg-surface-2 border border-border text-sm focus:outline-none focus:border-primary transition-colors"
              />
            </div>
          ))}
        </div>
        <Button onClick={handleSave} className="mt-5 gradient-primary text-primary-foreground font-semibold">
          <Save className="w-4 h-4 mr-2" /> Save Changes
        </Button>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {[
          { label: "Open Tickets", value: "3", color: "text-status-pending" },
          { label: "Resolved", value: "12", color: "text-status-open" },
          { label: "AI Chats", value: "8", color: "text-primary" },
        ].map((s) => (
          <div key={s.label} className="card-elevated rounded-xl p-4 text-center">
            <p className={`font-heading text-3xl font-bold ${s.color}`}>{s.value}</p>
            <p className="text-xs text-muted-foreground mt-1">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="card-elevated rounded-xl overflow-hidden">
        <div className="px-6 py-4 border-b border-border">
          <h2 className="font-heading text-base font-semibold">Recent Activity</h2>
        </div>
        <div className="divide-y divide-border">
          {activity.map((a, i) => (
            <div key={i} className="flex items-center gap-4 px-6 py-4">
              <div className="w-9 h-9 rounded-lg bg-surface-2 flex items-center justify-center shrink-0">
                <a.icon className="w-4 h-4 text-primary" />
              </div>
              <p className="flex-1 text-sm">{a.text}</p>
              <span className="text-xs text-muted-foreground flex items-center gap-1 shrink-0">
                <Clock className="w-3 h-3" />{a.time}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
