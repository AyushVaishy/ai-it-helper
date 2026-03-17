import { Outlet, useLocation, Link } from "react-router-dom";
import { useState } from "react";
import { NavLink } from "@/components/NavLink";
import {
  LayoutDashboard, Bot, Ticket, Users, Building2, BookOpen,
  Zap, Plug, BarChart3, Settings, Bell, Search, ChevronDown,
  LogOut, X, Menu, Sparkles, Building,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const navItems = [
  { to: "/admin", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/admin/ai-assistant", label: "AI Assistant", icon: Bot },
  { to: "/admin/tickets", label: "Tickets", icon: Ticket, badge: "23" },
  { to: "/admin/employees", label: "Employees", icon: Users },
  { to: "/admin/departments", label: "Departments", icon: Building2 },
  { to: "/admin/knowledge-base", label: "Knowledge Base", icon: BookOpen },
  { to: "/admin/automation", label: "Automation", icon: Zap },
  { to: "/admin/integrations", label: "Integrations", icon: Plug },
  { to: "/admin/analytics", label: "Analytics", icon: BarChart3 },
  { to: "/admin/settings", label: "Settings", icon: Settings },
];

const notifications = [
  { id: 1, text: "New employee John Smith added to Engineering", time: "5m ago", unread: true },
  { id: 2, text: "Ticket TKT-198 escalated — SLA breach in 1h", time: "22m ago", unread: true },
  { id: 3, text: "AI resolved 12 tickets in the last hour", time: "1h ago", unread: true },
  { id: 4, text: "Google Workspace integration reconnected", time: "3h ago", unread: false },
];

const pageTitles: Record<string, { title: string; desc: string }> = {
  "/admin": { title: "Admin Dashboard", desc: "Company-wide IT support overview" },
  "/admin/ai-assistant": { title: "AI Assistant", desc: "Configure & monitor the AI assistant" },
  "/admin/tickets": { title: "Tickets", desc: "Manage all support tickets" },
  "/admin/employees": { title: "Employees", desc: "Manage your workforce" },
  "/admin/departments": { title: "Departments", desc: "Manage company departments" },
  "/admin/knowledge-base": { title: "Knowledge Base", desc: "Manage documentation & guides" },
  "/admin/automation": { title: "Automation", desc: "Configure automated workflows" },
  "/admin/integrations": { title: "Integrations", desc: "Manage third-party integrations" },
  "/admin/analytics": { title: "Analytics", desc: "Performance insights & reports" },
  "/admin/settings": { title: "Settings", desc: "Platform configuration" },
};

export default function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [companyOpen, setCompanyOpen] = useState(false);
  const location = useLocation();
  const page = pageTitles[location.pathname] ?? { title: "Admin Portal", desc: "" };
  const unreadCount = notifications.filter((n) => n.unread).length;

  return (
    <div className="min-h-screen bg-background flex w-full">
      {/* ── SIDEBAR ── */}
      <aside
        className={`${
          sidebarOpen ? "w-[240px]" : "w-[64px]"
        } transition-all duration-300 flex flex-col shrink-0 relative border-r`}
        style={{ background: "#0F172A", borderColor: "rgba(255,255,255,0.06)" }}
      >
        {/* Logo */}
        <div className="h-16 flex items-center px-4 overflow-hidden" style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
          <div className="flex items-center gap-3 min-w-0 w-full">
            <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center shrink-0">
              <Bot className="w-4 h-4 text-primary-foreground" />
            </div>
            {sidebarOpen && (
              <div className="min-w-0 flex-1">
                <p className="font-heading font-bold text-sm text-white leading-none truncate">AI IT Support</p>
                <p className="text-[10px] mt-0.5 truncate" style={{ color: "rgba(255,255,255,0.4)" }}>Admin Console</p>
              </div>
            )}
            {sidebarOpen && (
              <button
                onClick={() => setSidebarOpen(false)}
                className="ml-auto text-white/30 hover:text-white/70 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Company switcher */}
        {sidebarOpen && (
          <div className="px-3 pt-3">
            <button
              onClick={() => setCompanyOpen(!companyOpen)}
              className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg transition-all text-left"
              style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)" }}
            >
              <div className="w-6 h-6 rounded-md gradient-primary flex items-center justify-center shrink-0">
                <Building className="w-3 h-3 text-white" />
              </div>
              <span className="text-xs font-medium text-white/80 flex-1 truncate">TechFlow Inc.</span>
              <ChevronDown className="w-3 h-3 text-white/30" />
            </button>
          </div>
        )}

        {/* Section label */}
        {sidebarOpen && (
          <div className="px-4 pt-4 pb-1">
            <span className="text-[10px] font-semibold uppercase tracking-widest" style={{ color: "rgba(255,255,255,0.25)" }}>
              Main Menu
            </span>
          </div>
        )}

        {/* Nav items */}
        <nav className="flex-1 py-2 px-2 space-y-0.5 overflow-y-auto">
          {navItems.map((item) => {
            const location = useLocation();
            const isActive = item.end ? location.pathname === item.to : location.pathname.startsWith(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                title={!sidebarOpen ? item.label : undefined}
                className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 group relative"
                style={{
                  color: isActive ? "#fff" : "rgba(255,255,255,0.45)",
                  background: isActive ? "rgba(79,70,229,0.2)" : "transparent",
                }}
                onMouseEnter={(e) => { if (!isActive) (e.currentTarget as HTMLAnchorElement).style.color = "#fff"; }}
                onMouseLeave={(e) => { if (!isActive) (e.currentTarget as HTMLAnchorElement).style.color = "rgba(255,255,255,0.45)"; }}
              >
                {isActive && (
                  <span className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 rounded-r" style={{ background: "#4F46E5" }} />
                )}
                <item.icon className="w-4 h-4 shrink-0 transition-colors" style={{ color: isActive ? "#4F46E5" : "inherit" }} />
                {sidebarOpen && (
                  <>
                    <span className="flex-1 truncate">{item.label}</span>
                    {item.badge && (
                      <Badge className="h-4 min-w-4 px-1 flex items-center justify-center text-[9px] text-white border-0 font-bold" style={{ background: "#4F46E5" }}>
                        {item.badge}
                      </Badge>
                    )}
                  </>
                )}
                {!sidebarOpen && item.badge && (
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full" style={{ background: "#4F46E5" }} />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Bottom */}
        <div className="p-3" style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
          {sidebarOpen ? (
            <div className="flex items-center gap-3 px-1">
              <div className="w-8 h-8 rounded-full gradient-primary flex items-center justify-center shrink-0 text-xs font-bold text-white">
                SA
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-white truncate leading-none">Sarah Admin</p>
                <p className="text-[10px] mt-0.5 truncate" style={{ color: "rgba(255,255,255,0.4)" }}>Super Admin</p>
              </div>
              <Link to="/login" title="Sign out">
                <LogOut className="w-4 h-4 text-white/30 hover:text-white/70 cursor-pointer transition-colors" />
              </Link>
            </div>
          ) : (
            <div className="flex justify-center">
              <div className="w-8 h-8 rounded-full gradient-primary flex items-center justify-center text-xs font-bold text-white">
                SA
              </div>
            </div>
          )}
        </div>
      </aside>

      {/* ── MAIN AREA ── */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top header */}
        <header className="h-16 border-b border-border bg-card/60 backdrop-blur-sm flex items-center px-5 gap-4 shrink-0 sticky top-0 z-20">
          {/* Sidebar toggle */}
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="w-8 h-8 rounded-lg hover:bg-muted flex items-center justify-center text-muted-foreground hover:text-foreground transition-all"
          >
            <Menu className="w-4 h-4" />
          </button>

          {/* Page title */}
          <div className="hidden sm:block">
            <h2 className="font-heading font-semibold text-sm leading-none">{page.title}</h2>
            <p className="text-xs text-muted-foreground mt-0.5">{page.desc}</p>
          </div>

          {/* Search */}
          <div className="flex-1 max-w-sm ml-2">
            <div className="relative">
              <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search tickets, employees, docs..."
                className="w-full h-8 pl-8 pr-4 rounded-lg bg-muted border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
              />
            </div>
          </div>

          <div className="ml-auto flex items-center gap-2">
            {/* AI Shortcut */}
            <Button
              size="sm"
              className="gradient-primary text-primary-foreground font-semibold hidden md:flex h-8 text-xs px-3 gap-1.5"
              asChild
            >
              <Link to="/admin/ai-assistant">
                <Sparkles className="w-3.5 h-3.5" /> AI Assistant
              </Link>
            </Button>

            {/* Notifications */}
            <div className="relative">
              <button
                onClick={() => { setNotifOpen(!notifOpen); setProfileOpen(false); }}
                className="w-8 h-8 rounded-lg bg-muted border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-primary/30 transition-all"
              >
                <Bell className="w-4 h-4" />
              </button>
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-primary text-[9px] font-bold text-white flex items-center justify-center">
                  {unreadCount}
                </span>
              )}

              {notifOpen && (
                <div className="absolute right-0 top-full mt-2 w-80 card-elevated rounded-xl overflow-hidden shadow-2xl z-50 border border-border">
                  <div className="flex items-center justify-between px-4 py-3 border-b border-border">
                    <p className="font-semibold text-sm">Notifications</p>
                    <button onClick={() => setNotifOpen(false)} className="text-muted-foreground hover:text-foreground">
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                  {notifications.map((n) => (
                    <div
                      key={n.id}
                      className={`px-4 py-3.5 border-b border-border last:border-0 hover:bg-muted/40 transition-colors cursor-pointer ${n.unread ? "bg-primary/5" : ""}`}
                    >
                      <div className="flex items-start gap-2">
                        {n.unread && <span className="w-2 h-2 rounded-full bg-primary mt-1.5 shrink-0" />}
                        <div className={n.unread ? "" : "pl-4"}>
                          <p className="text-xs leading-relaxed">{n.text}</p>
                          <p className="text-[10px] text-muted-foreground mt-1">{n.time}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                  <div className="px-4 py-2.5 text-center">
                    <button className="text-xs text-primary hover:underline">Mark all as read</button>
                  </div>
                </div>
              )}
            </div>

            {/* Profile dropdown */}
            <div className="relative">
              <button
                onClick={() => { setProfileOpen(!profileOpen); setNotifOpen(false); }}
                className="flex items-center gap-2 h-8 px-2 rounded-lg hover:bg-muted transition-all"
              >
                <div className="w-6 h-6 rounded-full gradient-primary flex items-center justify-center text-[10px] font-bold text-white">
                  SA
                </div>
                <span className="text-xs font-medium text-foreground hidden sm:block">Sarah Admin</span>
                <ChevronDown className="w-3 h-3 text-muted-foreground" />
              </button>

              {profileOpen && (
                <div className="absolute right-0 top-full mt-2 w-56 card-elevated rounded-xl overflow-hidden shadow-2xl z-50 border border-border py-1">
                  <div className="px-4 py-3 border-b border-border">
                    <p className="text-sm font-semibold">Sarah Admin</p>
                    <p className="text-xs text-muted-foreground">sarah@techflow.com</p>
                    <Badge className="mt-1 bg-primary/15 text-primary border-primary/20 text-[10px]">Super Admin</Badge>
                  </div>
                  {[
                    { label: "Profile Settings", to: "/admin/settings" },
                    { label: "Company Settings", to: "/admin/settings" },
                    { label: "Billing", to: "/admin/settings" },
                  ].map((item) => (
                    <Link
                      key={item.label}
                      to={item.to}
                      onClick={() => setProfileOpen(false)}
                      className="block px-4 py-2.5 text-sm text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors"
                    >
                      {item.label}
                    </Link>
                  ))}
                  <div className="border-t border-border mt-1">
                    <Link
                      to="/login"
                      className="flex items-center gap-2 px-4 py-2.5 text-sm text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors"
                    >
                      <LogOut className="w-4 h-4" /> Sign Out
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-auto p-6 bg-background">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
