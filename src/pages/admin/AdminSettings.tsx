import { Settings, Bell, Shield, Globe, Palette, Save } from "lucide-react";
import { useState } from "react";

export default function AdminSettings() {
  const [emailNotifs, setEmailNotifs] = useState(true);
  const [slackNotifs, setSlackNotifs] = useState(false);
  const [slaAlerts, setSlaAlerts] = useState(true);
  const [aiAutoResolve, setAiAutoResolve] = useState(true);

  const Toggle = ({ value, onChange }: { value: boolean; onChange: () => void }) => (
    <button
      onClick={onChange}
      className={`w-10 h-6 rounded-full transition-all duration-200 relative ${value ? "bg-primary" : "bg-muted border border-border"}`}
    >
      <span className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-all duration-200 ${value ? "left-5" : "left-0.5"}`} />
    </button>
  );

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h1 className="font-heading text-2xl font-bold">Settings</h1>
        <p className="text-muted-foreground text-sm mt-1">Manage platform configuration and preferences.</p>
      </div>

      {[
        {
          icon: Globe,
          title: "General",
          desc: "Basic company and platform settings",
          fields: [
            { label: "Company Name", value: "TechFlow Inc." },
            { label: "Admin Email", value: "sarah@techflow.com" },
            { label: "Timezone", value: "UTC-8 (Pacific)" },
            { label: "Language", value: "English (US)" },
          ],
        },
        {
          icon: Shield,
          title: "Security",
          desc: "Authentication and access control",
          fields: [
            { label: "SSO Provider", value: "Google Workspace" },
            { label: "MFA", value: "Enabled for all admins" },
            { label: "Session timeout", value: "8 hours" },
            { label: "Password policy", value: "Strong (12+ chars)" },
          ],
        },
      ].map((section) => (
        <div key={section.title} className="card-elevated rounded-xl border border-border p-6">
          <div className="flex items-center gap-2 mb-5">
            <section.icon className="w-4 h-4 text-primary" />
            <div>
              <h3 className="font-heading font-semibold text-sm">{section.title}</h3>
              <p className="text-xs text-muted-foreground">{section.desc}</p>
            </div>
          </div>
          <div className="space-y-3">
            {section.fields.map((f) => (
              <div key={f.label} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                <span className="text-sm text-muted-foreground">{f.label}</span>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium">{f.value}</span>
                  <button className="text-xs text-primary hover:underline">Edit</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}

      <div className="card-elevated rounded-xl border border-border p-6">
        <div className="flex items-center gap-2 mb-5">
          <Bell className="w-4 h-4 text-primary" />
          <div>
            <h3 className="font-heading font-semibold text-sm">Notifications</h3>
            <p className="text-xs text-muted-foreground">Configure alert and notification preferences</p>
          </div>
        </div>
        <div className="space-y-4">
          {[
            { label: "Email Notifications", desc: "Receive ticket updates via email", value: emailNotifs, fn: () => setEmailNotifs(!emailNotifs) },
            { label: "Slack Notifications", desc: "Send alerts to Slack channel", value: slackNotifs, fn: () => setSlackNotifs(!slackNotifs) },
            { label: "SLA Breach Alerts", desc: "Notify when SLA is about to breach", value: slaAlerts, fn: () => setSlaAlerts(!slaAlerts) },
            { label: "AI Auto-Resolve", desc: "Allow AI to auto-close resolved tickets", value: aiAutoResolve, fn: () => setAiAutoResolve(!aiAutoResolve) },
          ].map((item) => (
            <div key={item.label} className="flex items-center justify-between py-2 border-b border-border last:border-0">
              <div>
                <p className="text-sm font-medium">{item.label}</p>
                <p className="text-xs text-muted-foreground">{item.desc}</p>
              </div>
              <Toggle value={item.value} onChange={item.fn} />
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-end">
        <button className="flex items-center gap-2 h-9 px-5 rounded-lg gradient-primary text-white text-sm font-semibold">
          <Save className="w-4 h-4" /> Save Changes
        </button>
      </div>
    </div>
  );
}
