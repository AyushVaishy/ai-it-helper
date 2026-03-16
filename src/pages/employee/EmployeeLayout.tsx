import { Outlet, NavLink, Link, useLocation } from "react-router-dom";
import { useState } from "react";
import {
  Home, Bot, Ticket, BookOpen, KeyRound, User,
  Bell, Search, Menu, X, ChevronRight, LogOut,
  Settings, HelpCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const navItems = [
  { to: "/employee", label: "Home", icon: Home, end: true },
  { to: "/employee/ai-assistant", label: "AI Assistant", icon: Bot, badge: null },
  { to: "/employee/tickets", label: "My Tickets", icon: Ticket, badge: "3" },
  { to: "/employee/knowledge-base", label: "Knowledge Base", icon: BookOpen },
  { to: "/employee/request-access", label: "Request Access", icon: KeyRound },
  { to: "/employee/profile", label: "Profile", icon: User },
];

const pageTitles: Record<string, { title: string; desc: string }> = {
  "/employee": { title: "Home", desc: "Your IT support overview" },
  "/employee/ai-assistant": { title: "AI Assistant", desc: "Get instant IT help" },
  "/employee/tickets": { title: "My Tickets", desc: "Track your support requests" },
  "/employee/knowledge-base": { title: "Knowledge Base", desc: "Browse documentation & guides" },
  "/employee/request-access": { title: "Request Access", desc: "Request access to tools" },
  "/employee/profile": { title: "My Profile", desc: "Account settings & activity" },
};

export default function EmployeeLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [notifOpen, setNotifOpen] = useState(false);
  const location = useLocation();
  const page = pageTitles[location.pathname] ?? { title: "Employee Portal", desc: "" };

  const notifications = [
    { id: 1, text: "TKT-041 has been assigned to Sarah Chen", time: "10m ago", unread: true },
    { id: 2, text: "Your access request for Figma was approved", time: "1h ago", unread: true },
    { id: 3, text: "TKT-035 resolved — Shared drive access restored", time: "3h ago", unread: false },
  ];

  return (
    <div className="min-h-screen bg-background flex w-full">
      {/* Sidebar */}
      <aside
        className={`${
          sidebarOpen ? "w-[220px]" : "w-[60px]"
        } transition-all duration-300 bg-sidebar flex flex-col border-r border-sidebar-border shrink-0 relative`}
      >
        {/* Logo */}
        <div className="h-16 flex items-center px-4 border-b border-sidebar-border overflow-hidden">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center shrink-0">
              <Bot className="w-4 h-4 text-primary-foreground" />
            </div>
            {sidebarOpen && (
              <div className="min-w-0">
                <p className="font-heading font-bold text-sm text-foreground leading-none truncate">
                  AI IT Support
                </p>
                <p className="text-xs text-muted-foreground mt-0.5">Employee Portal</p>
              </div>
            )}
          </div>
        </div>

        {/* Nav section label */}
        {sidebarOpen && (
          <div className="px-4 pt-4 pb-1">
            <span className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground/60">
              Navigation
            </span>
          </div>
        )}

        {/* Nav items */}
        <nav className="flex-1 py-2 px-2 space-y-0.5">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              title={!sidebarOpen ? item.label : undefined}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 group relative ${
                  isActive
                    ? "bg-primary/15 text-primary"
                    : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-foreground"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <span className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 rounded-r bg-primary" />
                  )}
                  <item.icon
                    className={`w-4 h-4 shrink-0 transition-colors ${
                      isActive ? "text-primary" : "text-muted-foreground group-hover:text-foreground"
                    }`}
                  />
                  {sidebarOpen && (
                    <>
                      <span className="flex-1 truncate">{item.label}</span>
                      {item.badge && (
                        <Badge className="h-5 min-w-5 px-1 flex items-center justify-center text-[10px] bg-primary text-primary-foreground border-0 font-bold">
                          {item.badge}
                        </Badge>
                      )}
                      {isActive && !item.badge && (
                        <ChevronRight className="w-3 h-3 text-primary/40" />
                      )}
                    </>
                  )}
                  {/* Dot badge when collapsed */}
                  {!sidebarOpen && item.badge && (
                    <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-primary" />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Bottom section */}
        <div className="p-2 border-t border-sidebar-border space-y-0.5">
          <button
            title={!sidebarOpen ? "Help" : undefined}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-sidebar-foreground hover:bg-sidebar-accent hover:text-foreground transition-all"
          >
            <HelpCircle className="w-4 h-4 text-muted-foreground shrink-0" />
            {sidebarOpen && <span>Help & Support</span>}
          </button>
          <button
            title={!sidebarOpen ? "Settings" : undefined}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-sidebar-foreground hover:bg-sidebar-accent hover:text-foreground transition-all"
          >
            <Settings className="w-4 h-4 text-muted-foreground shrink-0" />
            {sidebarOpen && <span>Settings</span>}
          </button>
        </div>

        {/* User profile */}
        <div className="p-3 border-t border-sidebar-border">
          {sidebarOpen ? (
            <div className="flex items-center gap-3 px-1">
              <div className="w-8 h-8 rounded-full gradient-primary flex items-center justify-center shrink-0 text-xs font-bold text-primary-foreground">
                AJ
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-foreground truncate leading-none">
                  Alex Johnson
                </p>
                <p className="text-xs text-muted-foreground mt-0.5 truncate">
                  Engineering
                </p>
              </div>
              <Link to="/login" title="Sign out">
                <LogOut className="w-4 h-4 text-muted-foreground hover:text-foreground cursor-pointer transition-colors" />
              </Link>
            </div>
          ) : (
            <div className="flex justify-center">
              <div className="w-8 h-8 rounded-full gradient-primary flex items-center justify-center text-xs font-bold text-primary-foreground">
                AJ
              </div>
            </div>
          )}
        </div>
      </aside>

      {/* Main content area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top bar */}
        <header className="h-16 border-b border-border bg-card/60 backdrop-blur-sm flex items-center px-5 gap-4 shrink-0 sticky top-0 z-20">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="w-8 h-8 rounded-lg hover:bg-surface-2 flex items-center justify-center text-muted-foreground hover:text-foreground transition-all"
            aria-label="Toggle sidebar"
          >
            <Menu className="w-4 h-4" />
          </button>

          {/* Page title */}
          <div className="hidden sm:block">
            <h2 className="font-heading font-semibold text-sm leading-none">{page.title}</h2>
            <p className="text-xs text-muted-foreground mt-0.5">{page.desc}</p>
          </div>

          <div className="flex-1 max-w-sm ml-4">
            <div className="relative">
              <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search..."
                className="w-full h-8 pl-8 pr-4 rounded-lg bg-surface-2 border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
              />
            </div>
          </div>

          <div className="ml-auto flex items-center gap-2">
            <Button
              size="sm"
              className="gradient-primary text-primary-foreground font-semibold hidden md:flex h-8 text-xs px-3"
              asChild
            >
              <NavLink to="/employee/ai-assistant">
                <Bot className="w-3.5 h-3.5 mr-1.5" /> Ask AI
              </NavLink>
            </Button>

            {/* Notifications */}
            <div className="relative">
              <button
                onClick={() => setNotifOpen(!notifOpen)}
                className="w-8 h-8 rounded-lg bg-surface-2 border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-primary/30 transition-all"
              >
                <Bell className="w-4 h-4" />
              </button>
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-primary text-[9px] font-bold text-primary-foreground flex items-center justify-center">
                2
              </span>

              {notifOpen && (
                <div className="absolute right-0 top-full mt-2 w-80 card-elevated rounded-xl overflow-hidden shadow-2xl z-50">
                  <div className="flex items-center justify-between px-4 py-3 border-b border-border">
                    <p className="font-semibold text-sm">Notifications</p>
                    <button
                      onClick={() => setNotifOpen(false)}
                      className="text-muted-foreground hover:text-foreground"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                  {notifications.map((n) => (
                    <div
                      key={n.id}
                      className={`px-4 py-3.5 border-b border-border last:border-0 hover:bg-surface-2/50 transition-colors cursor-pointer ${
                        n.unread ? "bg-primary/3" : ""
                      }`}
                    >
                      <div className="flex items-start gap-2">
                        {n.unread && (
                          <span className="w-2 h-2 rounded-full bg-primary mt-1.5 shrink-0" />
                        )}
                        <div className={n.unread ? "" : "pl-4"}>
                          <p className="text-xs leading-relaxed">{n.text}</p>
                          <p className="text-[10px] text-muted-foreground mt-1">{n.time}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                  <div className="px-4 py-2.5 text-center">
                    <button className="text-xs text-primary hover:underline">
                      Mark all as read
                    </button>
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
