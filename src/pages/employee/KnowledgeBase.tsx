import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  BookOpen, Search, Wifi, KeyRound, HardDrive,
  Monitor, Printer, Mail, Video, Shield, FileText,
  X, ArrowLeft, Clock, User, ChevronRight, Hash,
} from "lucide-react";

type Doc = {
  id: string;
  title: string;
  category: string;
  icon: React.ElementType;
  updated: string;
  readTime: string;
  views: number;
  content: string[];
};

const docs: Doc[] = [
  {
    id: "1",
    title: "VPN Setup Guide",
    category: "Network",
    icon: Wifi,
    updated: "Jan 10, 2024",
    readTime: "3 min",
    views: 248,
    content: [
      "## Overview",
      "This guide explains how to set up and connect to the company VPN using GlobalProtect.",
      "## Prerequisites",
      "- Company-issued laptop or approved personal device\n- Your company email and password\n- Stable internet connection",
      "## Step 1 — Download GlobalProtect",
      "Open your browser and go to vpn.company.com. Sign in with your company credentials and download the GlobalProtect installer for your OS.",
      "## Step 2 — Install the App",
      "1. Run the installer file\n2. Follow the on-screen instructions\n3. Restart your computer if prompted",
      "## Step 3 — Configure the Gateway",
      "1. Open GlobalProtect\n2. Click the gear icon → Settings\n3. Enter gateway address: vpn.company.com\n4. Click Save",
      "## Step 4 — Connect",
      "1. Open GlobalProtect\n2. Enter your company email and password\n3. Click Connect\n4. You should see a green 'Connected' status",
      "## Troubleshooting",
      "- Connection fails: Ensure UDP port 4501 is not blocked by firewall\n- Auth error: Reset password at accounts.company.com\n- Slow speeds: Disconnect and reconnect, or change gateway region",
    ],
  },
  {
    id: "2",
    title: "Password Reset Instructions",
    category: "Account",
    icon: KeyRound,
    updated: "Jan 8, 2024",
    readTime: "2 min",
    views: 412,
    content: [
      "## Self-Service Reset",
      "You can reset your password at any time through the self-service portal without contacting IT.",
      "## Steps for Google Workspace",
      "1. Go to accounts.google.com\n2. Click Forgot password?\n3. Enter your company email\n4. Verify via your recovery email or phone\n5. Set a new password",
      "## IT-Assisted Reset",
      "If you're completely locked out:\n1. Contact IT via Employee Portal\n2. Verify your identity with Employee ID\n3. IT will send a temporary password to your backup email",
      "## Password Requirements",
      "- Minimum 12 characters\n- At least one uppercase letter\n- At least one number\n- At least one special character\n- Cannot reuse last 5 passwords",
      "## Setting Up MFA",
      "After reset, re-enroll in MFA:\n1. Download Google Authenticator\n2. Scan the QR code in account settings\n3. Enter the 6-digit code to verify",
    ],
  },
  {
    id: "3",
    title: "LMS Upload Tutorial",
    category: "Software",
    icon: HardDrive,
    updated: "Dec 20, 2023",
    readTime: "4 min",
    views: 156,
    content: [
      "## Accessing the LMS",
      "1. Go to lms.company.com\n2. Sign in with your company credentials\n3. Navigate to your assigned courses",
      "## Supported File Formats",
      "- Video: MP4, MOV, AVI (max 2GB per file)\n- Documents: PDF, DOCX, PPTX\n- Images: JPG, PNG, GIF\n- SCORM packages: ZIP",
      "## How to Upload Content",
      "1. Log into the LMS admin panel\n2. Select the course you want to update\n3. Click Add Content → Upload File\n4. Drag and drop or browse for your file\n5. Add a title and description\n6. Click Publish to make it available to learners",
      "## Troubleshooting",
      "- Upload fails: Check file size is within limit\n- Video won't play: Ensure MP4 format with H.264 codec\n- SCORM not loading: Validate your package with SCORM Cloud before uploading",
    ],
  },
  {
    id: "4",
    title: "Video Call & Screen Share Setup",
    category: "Software",
    icon: Video,
    updated: "Jan 5, 2024",
    readTime: "2 min",
    views: 320,
    content: [
      "## Recommended Tools",
      "The company uses Google Meet for all internal and external video calls.",
      "## Starting a Meeting",
      "1. Go to meet.google.com\n2. Sign in with your company Google account\n3. Click New Meeting or enter a meeting code",
      "## Camera & Microphone Check",
      "1. Before joining, click the settings gear\n2. Test your camera and microphone\n3. Select the correct input/output devices",
      "## Screen Sharing",
      "1. During a call, click the Present Now icon\n2. Choose: Entire screen, A window, or A browser tab\n3. Click Share",
      "## Troubleshooting",
      "- No camera: Check browser permissions (click lock icon in URL bar)\n- Blurry video: Close background apps to free bandwidth\n- Echo: Use headphones to prevent audio feedback",
    ],
  },
  {
    id: "5",
    title: "Network Drive Mapping",
    category: "Network",
    icon: Monitor,
    updated: "Dec 15, 2023",
    readTime: "3 min",
    views: 198,
    content: [
      "## Available Network Paths",
      "- Marketing: \\\\fileserver\\marketing\n- Engineering: \\\\fileserver\\engineering\n- HR: \\\\fileserver\\hr (restricted)",
      "## Windows Setup",
      "1. Open File Explorer\n2. Click This PC → Map Network Drive\n3. Choose a drive letter\n4. Enter the network path\n5. Check Reconnect at sign-in\n6. Enter your company credentials",
      "## macOS Setup",
      "1. Open Finder\n2. Press Cmd + K\n3. Enter: smb://fileserver/department/yourfolder\n4. Click Connect\n5. Enter your company credentials",
    ],
  },
  {
    id: "6",
    title: "Email Signature Setup",
    category: "Account",
    icon: Mail,
    updated: "Jan 2, 2024",
    readTime: "2 min",
    views: 267,
    content: [
      "## Standard Signature Policy",
      "All company emails must use the approved signature template to maintain brand consistency.",
      "## Setup in Gmail",
      "1. Open Gmail → Settings (gear icon) → See all settings\n2. Scroll to Signature section\n3. Click Create new signature\n4. Paste and customize the template below",
      "## Template",
      "[Your Full Name]\n[Your Job Title] | [Department]\n\nCompany Name\n📧 your.email@company.com\n📞 +1 (555) 000-0000\n🌐 www.company.com",
      "## Brand Guidelines",
      "Do not modify the template format without written IT approval. Font: Arial 11pt. Color: #1a1a2e.",
    ],
  },
  {
    id: "7",
    title: "Printer Network Setup",
    category: "Hardware",
    icon: Printer,
    updated: "Nov 28, 2023",
    readTime: "3 min",
    views: 143,
    content: [
      "## Office Printers",
      "- Floor 2 – HP LaserJet Pro (IP: 192.168.1.50)\n- Floor 3 – Canon MF644Cdw (IP: 192.168.1.51)\n- Executive – Xerox VersaLink (requires IT access)",
      "## Windows Setup",
      "1. Settings → Devices → Printers & Scanners\n2. Click Add a printer or scanner\n3. Select The printer I want isn't listed\n4. Choose Add by IP address\n5. Enter the printer IP\n6. Install recommended driver",
      "## macOS Setup",
      "1. System Preferences → Printers & Scanners\n2. Click the + button\n3. Select IP tab\n4. Enter printer IP and click Add",
      "## Troubleshooting",
      "- Ensure you're on office Wi-Fi (not guest network)\n- Restart the printer using the side button\n- If still failing, submit a hardware ticket",
    ],
  },
  {
    id: "8",
    title: "Security & Antivirus Policy",
    category: "Security",
    icon: Shield,
    updated: "Jan 12, 2024",
    readTime: "4 min",
    views: 389,
    content: [
      "## Required Security Software",
      "All company devices must have:\n- CrowdStrike Falcon (auto-installed)\n- 1Password — password manager (license provided)\n- Duo Security — MFA authenticator",
      "## Password Policy",
      "- Use unique passwords for every service\n- Use 1Password to generate and store passwords\n- Never share credentials with colleagues or via email",
      "## Device Security Rules",
      "- Lock screen when leaving your desk (Win+L or Ctrl+Cmd+Q)\n- Full disk encryption must be enabled\n- Never install unauthorized software",
      "## Reporting Security Incidents",
      "If you suspect a breach:\n1. Immediately disconnect from the network\n2. Do NOT turn off your device\n3. Contact IT Security: security@company.com\n4. Do not attempt to fix it yourself",
    ],
  },
];

const categories = ["All", "Network", "Account", "Software", "Hardware", "Security"];

export default function KnowledgeBase() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [selected, setSelected] = useState<Doc | null>(null);

  const filtered = docs.filter((d) => {
    const matchSearch =
      d.title.toLowerCase().includes(search.toLowerCase()) ||
      d.category.toLowerCase().includes(search.toLowerCase());
    const matchCat = category === "All" || d.category === category;
    return matchSearch && matchCat;
  });

  const popularDocs = [...docs].sort((a, b) => b.views - a.views).slice(0, 3);

  if (selected) {
    return (
      <div className="max-w-3xl mx-auto animate-fade-in">
        <button
          onClick={() => setSelected(null)}
          className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-5"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Knowledge Base
        </button>

        <div className="card-elevated rounded-2xl overflow-hidden">
          <div className="p-6 border-b border-border">
            <Badge className="mb-3 bg-primary/10 text-primary border-primary/20">
              {selected.category}
            </Badge>
            <h1 className="font-heading text-2xl font-bold mb-3">
              {selected.title}
            </h1>
            <div className="flex items-center gap-5 text-xs text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" />
                {selected.readTime} read
              </span>
              <span className="flex items-center gap-1.5">
                <FileText className="w-3.5 h-3.5" />
                Updated {selected.updated}
              </span>
              <span className="flex items-center gap-1.5">
                <User className="w-3.5 h-3.5" />
                IT Team
              </span>
              <span className="flex items-center gap-1.5">
                <Hash className="w-3.5 h-3.5" />
                {selected.views} views
              </span>
            </div>
          </div>

          <div className="p-7 space-y-5">
            {selected.content.map((block, i) => {
              if (block.startsWith("## ")) {
                return (
                  <h2 key={i} className="font-heading text-base font-semibold text-foreground mt-6 first:mt-0">
                    {block.replace("## ", "")}
                  </h2>
                );
              }
              return (
                <p key={i} className="text-sm text-foreground/80 leading-relaxed whitespace-pre-wrap">
                  {block}
                </p>
              );
            })}
          </div>

          <div className="px-7 py-5 border-t border-border bg-surface-2/30">
            <p className="text-xs text-muted-foreground mb-3">Was this helpful?</p>
            <div className="flex gap-2">
              <Button size="sm" variant="outline" className="h-8 text-xs border-border hover:border-status-open/50 hover:text-status-open">
                👍 Yes, helpful
              </Button>
              <Button size="sm" variant="outline" className="h-8 text-xs border-border hover:border-destructive/50 hover:text-destructive">
                👎 Needs improvement
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-5 animate-fade-in">
      <div>
        <h1 className="font-heading text-2xl font-bold">Knowledge Base</h1>
        <p className="text-muted-foreground text-sm mt-0.5">
          Browse guides, tutorials, and IT documentation
        </p>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
        <input
          type="text"
          placeholder="Search documentation, guides, FAQs..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full h-12 pl-12 pr-4 rounded-xl bg-surface-2 border border-border text-sm placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
        />
        {search && (
          <button
            onClick={() => setSearch("")}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Popular docs — only show when no search */}
      {!search && category === "All" && (
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground/60 mb-3">
            Most Viewed
          </p>
          <div className="grid grid-cols-3 gap-3">
            {popularDocs.map((doc) => (
              <button
                key={doc.id}
                onClick={() => setSelected(doc)}
                className="card-elevated rounded-xl p-4 text-left hover:border-primary/30 transition-all hover:-translate-y-0.5 group flex items-center gap-3"
              >
                <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                  <doc.icon className="w-4 h-4 text-primary" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold truncate group-hover:text-primary transition-colors">
                    {doc.title}
                  </p>
                  <p className="text-[10px] text-muted-foreground">{doc.views} views</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Category filters */}
      <div className="flex gap-2 flex-wrap">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setCategory(c)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all border ${
              category === c
                ? "gradient-primary text-primary-foreground border-transparent"
                : "border-border text-muted-foreground hover:text-foreground hover:border-primary/30"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {/* Document grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filtered.map((doc) => (
          <button
            key={doc.id}
            onClick={() => setSelected(doc)}
            className="card-elevated rounded-xl p-5 text-left hover:border-primary/30 transition-all hover:-translate-y-0.5 group"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="w-10 h-10 rounded-xl bg-surface-2 flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                <doc.icon className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
              </div>
              <Badge className="bg-surface-3 text-muted-foreground border-border text-[10px]">
                {doc.category}
              </Badge>
            </div>
            <h3 className="font-heading font-semibold text-sm mb-3 leading-snug group-hover:text-primary transition-colors">
              {doc.title}
            </h3>
            <div className="flex items-center justify-between text-[10px] text-muted-foreground">
              <span className="flex items-center gap-1">
                <Clock className="w-3 h-3" />
                {doc.readTime} read
              </span>
              <span className="flex items-center gap-1 text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                Read guide <ChevronRight className="w-3 h-3" />
              </span>
            </div>
          </button>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-14 card-elevated rounded-xl">
          <BookOpen className="w-12 h-12 text-muted-foreground mx-auto mb-3 opacity-40" />
          <p className="font-semibold">No documents found</p>
          <p className="text-sm text-muted-foreground mt-1">
            Try a different search term or category
          </p>
        </div>
      )}
    </div>
  );
}
