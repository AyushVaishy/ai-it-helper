import { Zap, Toggle, Plus, CheckCircle2, Clock, AlertCircle } from "lucide-react";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";

const automations = [
  { name: "Auto Password Reset", trigger: "Employee requests password reset", action: "Send reset link via email", status: true, runs: 284, category: "Security" },
  { name: "VPN Issue Auto-Resolve", trigger: "VPN keyword detected in ticket", action: "Send VPN troubleshooting guide", status: true, runs: 156, category: "Network" },
  { name: "New Employee Onboarding", trigger: "New employee added to system", action: "Create onboarding ticket & send welcome email", status: true, runs: 48, category: "HR" },
  { name: "SLA Breach Alert", trigger: "Ticket open > 4 hours", action: "Escalate ticket + notify IT manager", status: true, runs: 22, category: "Escalation" },
  { name: "Ticket Auto-Close", trigger: "No response for 3 days", action: "Auto-close ticket with resolution note", status: false, runs: 89, category: "Tickets" },
  { name: "Satisfaction Survey", trigger: "Ticket resolved", action: "Send 5-star satisfaction survey", status: true, runs: 312, category: "Feedback" },
];

export default function AdminAutomation() {
  const [toggles, setToggles] = useState(
    Object.fromEntries(automations.map((a) => [a.name, a.status]))
  );

  return (
    <div className="space-y-5 max-w-5xl">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading text-2xl font-bold">Automation Workflows</h1>
          <p className="text-muted-foreground text-sm mt-1">Configure automated responses and escalation rules.</p>
        </div>
        <button className="flex items-center gap-2 h-9 px-4 rounded-lg gradient-primary text-white text-sm font-semibold">
          <Plus className="w-4 h-4" /> New Workflow
        </button>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {[
          { label: "Active Automations", value: "5", icon: CheckCircle2, color: "text-status-open" },
          { label: "Total Runs This Month", value: "1,284", icon: Zap, color: "text-primary" },
          { label: "Avg. Time Saved", value: "4.2h/day", icon: Clock, color: "text-accent" },
        ].map((s) => (
          <div key={s.label} className="card-elevated rounded-xl p-4 border border-border flex items-center gap-3">
            <s.icon className={`w-5 h-5 ${s.color}`} />
            <div>
              <p className={`font-heading text-xl font-bold stat-number ${s.color}`}>{s.value}</p>
              <p className="text-xs text-muted-foreground">{s.label}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="space-y-3">
        {automations.map((auto) => (
          <div key={auto.name} className="card-elevated rounded-xl border border-border p-5 hover:border-primary/20 transition-colors">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-start gap-3 flex-1 min-w-0">
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${toggles[auto.name] ? "gradient-primary" : "bg-muted border border-border"}`}>
                  <Zap className={`w-4 h-4 ${toggles[auto.name] ? "text-white" : "text-muted-foreground"}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <p className="font-semibold text-sm">{auto.name}</p>
                    <Badge className="text-[10px] bg-muted/60 text-muted-foreground border-border">{auto.category}</Badge>
                  </div>
                  <div className="mt-2 space-y-1">
                    <p className="text-xs text-muted-foreground">
                      <span className="text-primary font-medium">Trigger:</span> {auto.trigger}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      <span className="text-accent font-medium">Action:</span> {auto.action}
                    </p>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">{auto.runs.toLocaleString()} runs this month</p>
                </div>
              </div>
              <button
                onClick={() => setToggles((prev) => ({ ...prev, [auto.name]: !prev[auto.name] }))}
                className={`w-10 h-6 rounded-full transition-all duration-200 shrink-0 relative ${toggles[auto.name] ? "bg-primary" : "bg-muted border border-border"}`}
              >
                <span className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-all duration-200 ${toggles[auto.name] ? "left-5" : "left-0.5"}`} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
