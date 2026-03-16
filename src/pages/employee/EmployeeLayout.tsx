import { Outlet, NavLink, Link } from "react-router-dom";
import { useState } from "react";
import {
  Home,
  Bot,
  Ticket,
  BookOpen,
  KeyRound,
  User,
  Bell,
  Search,
  Menu,
  X,
  ChevronRight,
  LogOut,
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

export default function EmployeeLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="min-h-screen bg-background flex w-full">
      {/* Sidebar */}
      <aside
        className={`${
          sidebarOpen ? "w-64" : "w-16"
        } transition-all duration-300 bg-sidebar flex flex-col border-r border-sidebar-border shrink-0`}
      >
        {/* Logo */}
        <div className="h-16 flex items-center px-4 border-b border-sidebar-border">
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center shrink-0">
              <Bot className="w-4 h-4 text-primary-foreground" />
            </div>
            {sidebarOpen && (
              <div className="overflow-hidden">
                <p className="font-heading font-bold text-sm text-sidebar-foreground leading-none">AI IT Support</p>
                <p className="text-xs text-muted-foreground mt-0.5">Employee Portal</p>
              </div>
            )}
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 py-4 px-2 space-y-1">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all group ${
                  isActive
                    ? "bg-primary/15 text-primary"
                    : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-foreground"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <item.icon className={`w-4 h-4 shrink-0 ${isActive ? "text-primary" : ""}`} />
                  {sidebarOpen && (
                    <span className="flex-1 truncate">{item.label}</span>
                  )}
                  {sidebarOpen && item.badge && (
                    <Badge className="h-5 w-5 p-0 flex items-center justify-center text-xs bg-primary text-primary-foreground border-0">
                      {item.badge}
                    </Badge>
                  )}
                  {sidebarOpen && isActive && (
                    <ChevronRight className="w-3.5 h-3.5 text-primary/50" />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Bottom user */}
        <div className="p-4 border-t border-sidebar-border">
          {sidebarOpen ? (
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                <User className="w-4 h-4 text-primary" />
              </div>
              <div className="flex-1 overflow-hidden">
                <p className="text-sm font-medium text-sidebar-foreground truncate">Alex Johnson</p>
                <p className="text-xs text-muted-foreground truncate">Engineering Dept.</p>
              </div>
              <Link to="/login">
                <LogOut className="w-4 h-4 text-muted-foreground hover:text-foreground cursor-pointer transition-colors" />
              </Link>
            </div>
          ) : (
            <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center mx-auto">
              <User className="w-4 h-4 text-primary" />
            </div>
          )}
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top bar */}
        <header className="h-16 border-b border-border bg-card/50 flex items-center px-6 gap-4 shrink-0">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          <div className="flex-1 max-w-md">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search tickets, knowledge base..."
                className="w-full h-9 pl-9 pr-4 rounded-lg bg-surface-2 border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
              />
            </div>
          </div>

          <div className="ml-auto flex items-center gap-3">
            <Button
              size="sm"
              className="gradient-primary text-primary-foreground font-semibold hidden sm:flex"
              asChild
            >
              <NavLink to="/employee/ai-assistant">
                <Bot className="w-3.5 h-3.5 mr-1.5" /> Ask AI
              </NavLink>
            </Button>
            <div className="relative">
              <button className="w-9 h-9 rounded-lg bg-surface-2 border border-border flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors">
                <Bell className="w-4 h-4" />
              </button>
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center">2</span>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-auto p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
