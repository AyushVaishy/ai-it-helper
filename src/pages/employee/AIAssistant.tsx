import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Bot,
  Send,
  User,
  Plus,
  Ticket,
  Wifi,
  Monitor,
  KeyRound,
  HardDrive,
  Printer,
  ChevronRight,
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
  vpn: `To connect to the company VPN:

1. Download **GlobalProtect** from the IT portal.
2. Open the app and enter the gateway: **vpn.company.com**
3. Log in with your company email and password.
4. Click **Connect** — you should see a "Connected" status.

If you still have issues, check that your firewall isn't blocking UDP port 4501. Would you like me to create a support ticket?`,
  lms: `To request access to the Learning Management System (LMS):

1. Go to **Request Access** in the sidebar.
2. Select **LMS (Learning Management System)**.
3. Fill in your department and reason.
4. Your manager will be notified for approval (usually within 24hrs).

Alternatively, your IT admin can grant direct access. Should I submit the request now?`,
  figma: `To install **Figma** on your laptop:

**Option A — Web app** (no install needed):
→ Open your browser and go to figma.com

**Option B — Desktop app:**
1. Visit figma.com/downloads
2. Download for your OS (Windows/macOS)
3. Run the installer
4. Sign in with your company Google account

No admin rights are required for Figma. Let me know if you run into any issues!`,
  password: `To reset your password:

1. Go to **accounts.google.com** (if using Google Workspace)
2. Click **Forgot password?**
3. Follow the verification steps via your recovery email or phone.

Or contact IT directly via a ticket if you're locked out completely. I can create a **Priority ticket** right now if needed.`,
  default: `I understand you need help with that. Let me look into it for you.

Based on your request, here are some steps to try:

1. First, try restarting the affected service or application.
2. Check that your device has the latest updates installed.
3. Clear any cached data that might be causing the issue.

If the problem persists, I can create a support ticket and escalate this to an IT technician. Would you like me to do that?`,
};

function getAIReply(msg: string): string {
  const lower = msg.toLowerCase();
  if (lower.includes("vpn")) return aiReplies.vpn;
  if (lower.includes("lms") || lower.includes("learning")) return aiReplies.lms;
  if (lower.includes("figma") || lower.includes("design software") || lower.includes("install")) return aiReplies.figma;
  if (lower.includes("password")) return aiReplies.password;
  return aiReplies.default;
}

const quickQuestions = [
  { icon: Wifi, text: "How do I connect to VPN?" },
  { icon: KeyRound, text: "I need access to LMS." },
  { icon: HardDrive, text: "Install Figma on my laptop." },
  { icon: Monitor, text: "My screen is flickering." },
  { icon: Printer, text: "Printer won't connect." },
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
    preview: "Reset my email password",
    time: "Yesterday",
    messages: [
      { id: "m1", role: "user", text: "How do I reset my email password?", time: "3:15 PM" },
      { id: "m2", role: "ai", text: aiReplies.password, time: "3:15 PM" },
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
    if (!text.trim()) return;
    const userMsg: Message = { id: Date.now().toString(), role: "user", text, time: now() };
    setConversations((prev) =>
      prev.map((c) =>
        c.id === activeId ? { ...c, messages: [...c.messages, userMsg], preview: text } : c
      )
    );
    setInput("");
    setIsTyping(true);
    setTimeout(() => {
      const aiMsg: Message = { id: (Date.now() + 1).toString(), role: "ai", text: getAIReply(text), time: now() };
      setConversations((prev) =>
        prev.map((c) => (c.id === activeId ? { ...c, messages: [...c.messages, aiMsg] } : c))
      );
      setIsTyping(false);
    }, 1400);
  };

  const newChat = () => {
    const id = Date.now().toString();
    const newConv: Conversation = {
      id,
      title: "New Conversation",
      preview: "Start a new conversation...",
      time: "Just now",
      messages: [],
    };
    setConversations((prev) => [newConv, ...prev]);
    setActiveId(id);
  };

  return (
    <div className="h-[calc(100vh-7rem)] flex gap-4 animate-fade-in">
      {/* Left panel — history */}
      <div className="w-64 shrink-0 flex flex-col gap-3">
        <Button
          onClick={newChat}
          className="w-full gradient-primary text-primary-foreground font-semibold"
        >
          <Plus className="w-4 h-4 mr-2" /> New Chat
        </Button>
        <div className="card-elevated rounded-xl flex-1 overflow-y-auto divide-y divide-border">
          {conversations.map((c) => (
            <button
              key={c.id}
              onClick={() => setActiveId(c.id)}
              className={`w-full text-left px-4 py-3.5 hover:bg-surface-2/50 transition-colors ${
                c.id === activeId ? "bg-primary/10 border-l-2 border-primary" : ""
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <p className={`text-sm font-medium truncate ${c.id === activeId ? "text-primary" : ""}`}>
                  {c.title}
                </p>
                <span className="text-xs text-muted-foreground shrink-0 ml-2">{c.time}</span>
              </div>
              <p className="text-xs text-muted-foreground truncate">{c.preview}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Chat area */}
      <div className="flex-1 card-elevated rounded-xl flex flex-col overflow-hidden">
        {/* Chat header */}
        <div className="px-5 py-4 border-b border-border flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl gradient-primary flex items-center justify-center">
            <Bot className="w-4 h-4 text-primary-foreground" />
          </div>
          <div>
            <p className="font-semibold text-sm">AI IT Assistant</p>
            <p className="text-xs text-status-open flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-status-open inline-block" /> Online — responds instantly
            </p>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {active.messages.length === 0 && (
            <div className="text-center py-12">
              <div className="w-16 h-16 rounded-2xl gradient-primary flex items-center justify-center mx-auto mb-4">
                <Bot className="w-8 h-8 text-primary-foreground" />
              </div>
              <h3 className="font-heading text-lg font-semibold mb-2">How can I help you?</h3>
              <p className="text-muted-foreground text-sm mb-6">Ask me anything about IT support</p>
              <div className="flex flex-wrap gap-2 justify-center">
                {quickQuestions.map((q) => (
                  <button
                    key={q.text}
                    onClick={() => sendMessage(q.text)}
                    className="flex items-center gap-2 px-3 py-2 rounded-lg border border-border bg-surface-2 hover:bg-surface-3 hover:border-primary/30 text-sm transition-all"
                  >
                    <q.icon className="w-3.5 h-3.5 text-primary" />
                    {q.text}
                  </button>
                ))}
              </div>
            </div>
          )}

          {active.messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex items-start gap-3 ${msg.role === "user" ? "flex-row-reverse" : ""}`}
            >
              <div
                className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                  msg.role === "ai" ? "gradient-primary" : "bg-surface-3"
                }`}
              >
                {msg.role === "ai" ? (
                  <Bot className="w-4 h-4 text-primary-foreground" />
                ) : (
                  <User className="w-4 h-4 text-muted-foreground" />
                )}
              </div>
              <div className={`max-w-[75%] ${msg.role === "user" ? "items-end" : "items-start"} flex flex-col gap-1`}>
                <div
                  className={`rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap ${
                    msg.role === "ai"
                      ? "bg-surface-2 border border-border"
                      : "gradient-primary text-primary-foreground"
                  }`}
                >
                  {msg.text}
                </div>
                <span className="text-xs text-muted-foreground px-1">{msg.time}</span>
                {msg.role === "ai" && (
                  <Button size="sm" variant="outline" className="mt-1 h-7 text-xs border-border hover:border-primary/30">
                    <Ticket className="w-3 h-3 mr-1" /> Create Ticket
                  </Button>
                )}
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center shrink-0">
                <Bot className="w-4 h-4 text-primary-foreground" />
              </div>
              <div className="bg-surface-2 border border-border rounded-2xl px-4 py-3">
                <div className="flex gap-1.5 items-center h-4">
                  <span className="w-2 h-2 rounded-full bg-primary animate-bounce [animation-delay:0ms]" />
                  <span className="w-2 h-2 rounded-full bg-primary animate-bounce [animation-delay:150ms]" />
                  <span className="w-2 h-2 rounded-full bg-primary animate-bounce [animation-delay:300ms]" />
                </div>
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        {/* Input */}
        <div className="p-4 border-t border-border">
          <div className="flex gap-3">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && sendMessage()}
              placeholder="Ask about VPN, software, access requests..."
              className="flex-1 h-11 px-4 rounded-xl bg-surface-2 border border-border text-sm placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
            />
            <Button
              onClick={() => sendMessage()}
              className="h-11 w-11 p-0 gradient-primary text-primary-foreground"
              disabled={!input.trim() || isTyping}
            >
              <Send className="w-4 h-4" />
            </Button>
          </div>
          <p className="text-xs text-muted-foreground mt-2 text-center">
            AI can make mistakes. For urgent issues, create a support ticket.
          </p>
        </div>
      </div>
    </div>
  );
}
