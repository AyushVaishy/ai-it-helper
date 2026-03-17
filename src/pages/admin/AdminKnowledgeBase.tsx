import { BookOpen, Upload, Search, FileText, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const docs = [
  { title: "VPN Setup Guide", category: "Network", views: 1284, lastUpdated: "2 days ago", status: "Published" },
  { title: "Password Reset Policy", category: "Security", views: 986, lastUpdated: "1 week ago", status: "Published" },
  { title: "Onboarding IT Checklist", category: "HR & IT", views: 872, lastUpdated: "3 days ago", status: "Published" },
  { title: "Email Client Configuration", category: "Email", views: 743, lastUpdated: "5 days ago", status: "Published" },
  { title: "Software Request Process", category: "Procurement", views: 621, lastUpdated: "2 weeks ago", status: "Published" },
  { title: "Remote Access Best Practices", category: "Security", views: 589, lastUpdated: "1 week ago", status: "Draft" },
  { title: "Hardware Replacement Policy", category: "Hardware", views: 412, lastUpdated: "3 weeks ago", status: "Published" },
];

export default function AdminKnowledgeBase() {
  return (
    <div className="space-y-5 max-w-5xl">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading text-2xl font-bold">Knowledge Base</h1>
          <p className="text-muted-foreground text-sm mt-1">Manage documentation, guides, and AI training data.</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-2 h-9 px-4 rounded-lg bg-muted border border-border text-sm font-medium hover:border-primary/30 transition-colors">
            <Upload className="w-4 h-4" /> Upload Doc
          </button>
          <button className="flex items-center gap-2 h-9 px-4 rounded-lg gradient-primary text-white text-sm font-semibold">
            <BookOpen className="w-4 h-4" /> New Article
          </button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {[
          { label: "Total Articles", value: "86", icon: FileText, color: "text-primary" },
          { label: "AI Queries/Month", value: "3,421", icon: Search, color: "text-accent" },
          { label: "Avg. Freshness", value: "8 days", icon: Clock, color: "text-status-open" },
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

      <div className="card-elevated rounded-xl border border-border overflow-hidden">
        <div className="flex items-center gap-3 px-5 py-4 border-b border-border">
          <div className="relative flex-1 max-w-xs">
            <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input placeholder="Search articles..." className="w-full h-8 pl-8 pr-3 rounded-lg bg-muted border border-border text-sm placeholder:text-muted-foreground focus:outline-none focus:border-primary" />
          </div>
        </div>
        <div className="divide-y divide-border">
          {docs.map((doc) => (
            <div key={doc.title} className="flex items-center gap-4 px-5 py-3.5 hover:bg-muted/30 transition-colors cursor-pointer">
              <FileText className="w-4 h-4 text-primary shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium">{doc.title}</p>
                <p className="text-xs text-muted-foreground">{doc.views.toLocaleString()} AI queries · Updated {doc.lastUpdated}</p>
              </div>
              <span className="text-xs text-muted-foreground hidden md:block">{doc.category}</span>
              <Badge className={`text-[10px] border shrink-0 ${doc.status === "Published" ? "bg-status-open/15 text-status-open border-status-open/20" : "bg-muted/60 text-muted-foreground border-border"}`}>
                {doc.status}
              </Badge>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
