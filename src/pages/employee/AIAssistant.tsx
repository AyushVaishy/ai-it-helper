import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Bot, Send, User, Plus, Ticket, Wifi, Monitor,
  KeyRound, HardDrive, Printer, Trash2, Sparkles,
} from "lucide-react";

type Message = {
  id: string;
  role: "user" | "ai";
  text: string;
  time: string;
};

type Conversation = {
  id: string;
  title: string;
  preview: string;
  time: string;
  messages: Message[];
};

const now = () =>
  new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

const aiReplies: Record<string, string> = {
  vpn: `I can help you connect to the company VPN! Here's how:

**Step 1 — Download GlobalProtect**
Visit the IT portal or go to vpn.company.com and download the GlobalProtect client for your OS.

**Step 2 — Configure the gateway**
Open GlobalProtect → Settings → Enter gateway: vpn.company.com

**Step 3 — Connect**
Enter your company email and password, then click Connect. You should see a green "Connected" status.

**Troubleshooting tip:** If the connection fails, make sure UDP port 4501 is not blocked by your firewall.

Would you like me to create a support ticket if this doesn't resolve the issue?`,

  lms: `To get access to the LMS admin panel:

**Option 1 — Request via portal (recommended)**
1. Go to "Request Access" in the sidebar
2. Select "LMS (Learning Management System)" 
3. Enter your reason for access
4. Your manager will approve within 24 hours

**Option 2 — Direct IT request**
If you need urgent access, I can escalate this as a high-priority ticket to your IT admin.

**Current LMS URL:** lms.company.com

Which option would you prefer? I can submit the access request right now on your behalf.`,

  figma: `Great news — Figma is easy to install and doesn't require admin rights!

**Option A — Web version (no install needed)**
→ Just open figma.com in your browser and sign in with your company Google account.

**Option B — Desktop app**
1. Go to figma.com/downloads
2. Select your OS (Windows or macOS)
3. Run the installer
4. Sign in with your company Google account (@yourcompany.com)

**Pro tip:** The desktop app gives you offline access and better performance for large files.

Need the company's shared Figma workspace link? I can look that up for you.`,

  password: `Here's how to reset your company password:

**Self-service reset (fastest):**
1. Go to accounts.google.com
2. Click "Forgot password?"
3. Verify with your recovery email or phone number
4. Set a new password (min. 12 chars, with a number & special character)

**Completely locked out?**
If you can't access the recovery methods, I can create a Priority ticket for IT to do a manual reset — they'll verify your identity via Employee ID.

**Password requirements:**
• Minimum 12 characters
• At least 1 uppercase, 1 number, 1 special character
• Cannot reuse last 5 passwords

Should I open a ticket for you right now?`,

  email: `If your email is not syncing, here are some quick fixes:

**For Outlook:**
1. Go to File → Account Settings → Repair
2. Or sign out and sign back in
3. Check your internet connection and try Send/Receive (F9)

**For Gmail:**
1. Click the refresh icon in Gmail
2. Go to Settings → See all settings → Accounts → Sync
3. Check that POP/IMAP is enabled

**Still not working?**
This could be a server-side issue. I can check the status of the email server or create a ticket for IT to investigate.`,

  default: `Thanks for reaching out! I'm looking into your request.

Based on what you've described, here are some steps to try first:

1. **Restart** the affected application or service
2. **Check for updates** — outdated software often causes unexpected issues
3. **Clear cache** — go to the app settings and clear temporary data
4. **Re-login** — sign out and sign back in to refresh your credentials

If none of these work, I'd recommend creating a support ticket so an IT technician can investigate further. I can do that for you right now.

Is there anything more specific about the issue I can help you troubleshoot?`,
};

function getAIReply(msg: string): string {
  const lower = msg.toLowerCase();
  if (lower.includes("vpn")) return aiReplies.vpn;
  if (lower.includes("lms") || lower.includes("learning") || lower.includes("admin panel")) return aiReplies.lms;
  if (lower.includes("figma") || lower.includes("design software") || lower.includes("install")) return aiReplies.figma;
  if (lower.includes("password") || lower.includes("locked out")) return aiReplies.password;
  if (lower.includes("email") || lower.includes("outlook") || lower.includes("gmail") || lower.includes("sync")) return aiReplies.email;
  return aiReplies.default;
}

function getConvTitle(msg: string): string {
  const lower = msg.toLowerCase();
  if (lower.includes("vpn")) return "VPN Connection Help";
  if (lower.includes("lms") || lower.includes("learning")) return "LMS Access Request";
  if (lower.includes("figma") || lower.includes("install")) return "Software Installation";
  if (lower.includes("password")) return "Password Reset";
  if (lower.includes("email")) return "Email Sync Issue";
  return msg.length > 30 ? msg.slice(0, 30) + "…" : msg;
}

const quickQuestions = [
  { icon: Wifi, text: "How do I connect to VPN?" },
  { icon: KeyRound, text: "I need access to LMS admin panel." },
  { icon: HardDrive, text: "Install Figma on my laptop." },
  { icon: Monitor, text: "My email is not syncing." },
  { icon: Printer, text: "My printer won't connect." },
];

const initialConversations: Conversation[] = [
  {
    id: "1",
    title: "VPN Setup Help",
    preview: "How do I connect to VPN?",
    time: "2h ago",
    messages: [
      { id: "m1", role: "user", text: "How do I connect to VPN?", time: "10:30 AM" },
      { id: "m2", role: "ai", text: aiReplies.vpn, time: "10:30 AM" },
    ],
  },
  {
    id: "2",
    title: "Password Reset",
    preview: "How do I reset my email password?",
    time: "Yesterday",
    messages: [
      { id: "m1", role: "user", text: "How do I reset my email password?", time: "3:15 PM" },
      { id: "m2", role: "ai", text: aiReplies.password, time: "3:15 PM" },
    ],
  },
  {
    id: "3",
    title: "Figma Installation",
    preview: "Install Figma on my laptop.",
    time: "2 days ago",
    messages: [
      { id: "m1", role: "user", text: "Install Figma on my laptop.", time: "2:00 PM" },
      { id: "m2", role: "ai", text: aiReplies.figma, time: "2:00 PM" },
    ],
  },
];

export default function AIAssistant() {
  const [conversations, setConversations] = useState<Conversation[]>(initialConversations);
  const [activeId, setActiveId] = useState("1");
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  const active = conversations.find((c) => c.id === activeId)!;

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [active?.messages, isTyping]);

  const sendMessage = (text: string = input) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const userMsg: Message = { id: Date.now().toString(), role: "user", text: trimmed, time: now() };
    setConversations((prev) =>
      prev.map((c) =>
        c.id === activeId
          ? {
              ...c,
              messages: [...c.messages, userMsg],
              preview: trimmed,
              title: c.messages.length === 0 ? getConvTitle(trimmed) : c.title,
            }
          : c
      )
    );
    setInput("");
    setIsTyping(true);
    setTimeout(
      () => {
        const aiMsg: Message = {
          id: (Date.now() + 1).toString(),
          role: "ai",
          text: getAIReply(trimmed),
          time: now(),
        };
        setConversations((prev) =>
          prev.map((c) =>
            c.id === activeId ? { ...c, messages: [...c.messages, aiMsg] } : c
          )
        );
        setIsTyping(false);
      },
      1200 + Math.random() * 600
    );
  };

  const newChat = () => {
    const id = Date.now().toString();
    setConversations((prev) => [
      {
        id,
        title: "New Conversation",
        preview: "Start typing to begin...",
        time: "Just now",
        messages: [],
      },
      ...prev,
    ]);
    setActiveId(id);
  };

  const deleteConv = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const remaining = conversations.filter((c) => c.id !== id);
    setConversations(remaining);
    if (activeId === id && remaining.length > 0) setActiveId(remaining[0].id);
  };

  return (
    <div className="h-[calc(100vh-8rem)] flex gap-4 animate-fade-in">
      {/* Left panel */}
      <div className="w-56 shrink-0 flex flex-col gap-3">
        <Button
          onClick={newChat}
          className="w-full gradient-primary text-primary-foreground font-semibold h-9 text-sm"
        >
          <Plus className="w-3.5 h-3.5 mr-1.5" /> New Chat
        </Button>

        <div className="card-elevated rounded-xl flex-1 overflow-y-auto">
          <div className="px-3 py-2.5 border-b border-border">
            <p className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground/60">
              Conversations
            </p>
          </div>
          {conversations.map((c) => (
            <button
              key={c.id}
              onClick={() => setActiveId(c.id)}
              className={`w-full text-left px-3 py-3 hover:bg-surface-2/50 transition-colors relative group border-b border-border last:border-0 ${
                c.id === activeId ? "bg-primary/8 border-l-2 !border-l-primary" : ""
              }`}
            >
              <div className="flex items-center justify-between mb-0.5">
                <p
                  className={`text-xs font-semibold truncate pr-5 ${
                    c.id === activeId ? "text-primary" : "text-foreground"
                  }`}
                >
                  {c.title}
                </p>
                <button
                  onClick={(e) => deleteConv(c.id, e)}
                  className="absolute right-2 top-3 opacity-0 group-hover:opacity-100 text-muted-foreground hover:text-destructive transition-all"
                >
                  <Trash2 className="w-3 h-3" />
                </button>
              </div>
              <p className="text-[11px] text-muted-foreground truncate">{c.preview}</p>
              <p className="text-[10px] text-muted-foreground/50 mt-0.5">{c.time}</p>
            </button>
          ))}
          {conversations.length === 0 && (
            <p className="text-xs text-muted-foreground text-center py-6 px-4">
              No conversations yet. Start a new chat!
            </p>
          )}
        </div>
      </div>

      {/* Chat area */}
      <div className="flex-1 card-elevated rounded-xl flex flex-col overflow-hidden min-w-0">
        {/* Header */}
        <div className="px-5 py-3.5 border-b border-border flex items-center gap-3 bg-surface-2/30">
          <div className="w-9 h-9 rounded-xl gradient-primary flex items-center justify-center shrink-0">
            <Bot className="w-4 h-4 text-primary-foreground" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <p className="font-semibold text-sm">AI IT Assistant</p>
              <Badge className="bg-status-open/15 text-status-open border-status-open/20 text-[10px] px-1.5 py-0">
                Online
              </Badge>
            </div>
            <p className="text-xs text-muted-foreground">
              Powered by AI · Resolves 70% of issues instantly
            </p>
          </div>
          <div className="flex items-center gap-1 text-xs text-muted-foreground bg-surface-2 border border-border rounded-lg px-2.5 py-1.5 shrink-0">
            <Sparkles className="w-3 h-3 text-primary" />
            IT Support AI
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-5 space-y-5">
          {active && active.messages.length === 0 && (
            <div className="flex flex-col items-center justify-center h-full text-center py-8">
              <div className="w-16 h-16 rounded-2xl gradient-primary flex items-center justify-center mx-auto mb-4 glow-primary">
                <Bot className="w-8 h-8 text-primary-foreground" />
              </div>
              <h3 className="font-heading text-xl font-semibold mb-2">
                How can I help you today?
              </h3>
              <p className="text-muted-foreground text-sm mb-8 max-w-sm">
                Ask me anything about IT support — VPN, software, passwords, access requests, and more.
              </p>
              <div className="flex flex-wrap gap-2 justify-center max-w-md">
                {quickQuestions.map((q) => (
                  <button
                    key={q.text}
                    onClick={() => sendMessage(q.text)}
                    className="flex items-center gap-2 px-3.5 py-2 rounded-xl border border-border bg-surface-2 hover:bg-surface-3 hover:border-primary/40 text-sm transition-all text-left"
                  >
                    <q.icon className="w-3.5 h-3.5 text-primary shrink-0" />
                    <span>{q.text}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {active &&
            active.messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex items-start gap-3 ${msg.role === "user" ? "flex-row-reverse" : ""}`}
              >
                <div
                  className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 mt-0.5 ${
                    msg.role === "ai" ? "gradient-primary" : "bg-surface-3 border border-border"
                  }`}
                >
                  {msg.role === "ai" ? (
                    <Bot className="w-4 h-4 text-primary-foreground" />
                  ) : (
                    <User className="w-3.5 h-3.5 text-muted-foreground" />
                  )}
                </div>
                <div
                  className={`max-w-[76%] flex flex-col gap-1.5 ${
                    msg.role === "user" ? "items-end" : "items-start"
                  }`}
                >
                  <div
                    className={`rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap ${
                      msg.role === "ai"
                        ? "bg-surface-2 border border-border"
                        : "gradient-primary text-primary-foreground rounded-tr-sm"
                    }`}
                  >
                    {msg.text}
                  </div>
                  <span className="text-[10px] text-muted-foreground px-1">{msg.time}</span>
                  {msg.role === "ai" && (
                    <Button
                      size="sm"
                      variant="outline"
                      className="mt-0.5 h-7 text-xs border-border hover:border-primary/30 hover:text-primary"
                    >
                      <Ticket className="w-3 h-3 mr-1.5" /> Create Support Ticket
                    </Button>
                  )}
                </div>
              </div>
            ))}

          {isTyping && (
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-xl gradient-primary flex items-center justify-center shrink-0">
                <Bot className="w-4 h-4 text-primary-foreground" />
              </div>
              <div className="bg-surface-2 border border-border rounded-2xl px-4 py-3.5 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-primary animate-bounce [animation-delay:0ms]" />
                <span className="w-1.5 h-1.5 rounded-full bg-primary animate-bounce [animation-delay:150ms]" />
                <span className="w-1.5 h-1.5 rounded-full bg-primary animate-bounce [animation-delay:300ms]" />
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        {/* Input area */}
        <div className="p-4 border-t border-border bg-surface-2/20">
          <div className="flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && sendMessage()}
              placeholder="Ask about VPN, software installs, passwords, access…"
              className="flex-1 h-11 px-4 rounded-xl bg-surface-2 border border-border text-sm placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
              disabled={isTyping}
            />
            <Button
              onClick={() => sendMessage()}
              disabled={!input.trim() || isTyping}
              className="h-11 w-11 p-0 gradient-primary text-primary-foreground shrink-0"
            >
              <Send className="w-4 h-4" />
            </Button>
          </div>
          <p className="text-[10px] text-muted-foreground mt-2 text-center">
            AI may make mistakes — for urgent issues, create a support ticket directly.
          </p>
        </div>
      </div>
    </div>
  );
}
