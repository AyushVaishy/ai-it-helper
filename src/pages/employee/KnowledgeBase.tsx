import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  BookOpen,
  Search,
  Wifi,
  KeyRound,
  HardDrive,
  Monitor,
  Printer,
  Mail,
  Video,
  Shield,
  FileText,
  X,
  ArrowLeft,
  Clock,
  User,
  ChevronRight,
} from "lucide-react";

type Doc = {
  id: string;
  title: string;
  category: string;
  icon: React.ElementType;
  updated: string;
  readTime: string;
  content: string;
};

const docs: Doc[] = [
  {
    id: "1",
    title: "VPN Setup Guide",
    category: "Network",
    icon: Wifi,
    updated: "Jan 10, 2024",
    readTime: "3 min read",
    content: `# VPN Setup Guide

## Overview
This guide explains how to set up and connect to the company VPN using GlobalProtect.

## Prerequisites
- Company-issued laptop or device
- Your company email and password
- Stable internet connection

## Installation Steps

### Step 1: Download GlobalProtect
1. Open your browser and go to **vpn.company.com**
2. Sign in with your company credentials
3. Download the GlobalProtect installer for your OS

### Step 2: Install the Application
1. Run the installer file
2. Follow the on-screen instructions
3. Restart your computer if prompted

### Step 3: Configure the Gateway
1. Open GlobalProtect
2. Click the gear icon → Settings
3. Enter gateway address: **vpn.company.com**
4. Click Save

### Step 4: Connect
1. Open GlobalProtect
2. Enter your company email and password
3. Click Connect
4. You should see a "Connected" status

## Troubleshooting
- **Connection fails**: Check firewall isn't blocking UDP port 4501
- **Authentication error**: Reset your password at accounts.company.com
- **Slow speeds**: Try disconnecting and reconnecting

If issues persist, create a support ticket.`,
  },
  {
    id: "2",
    title: "Password Reset Instructions",
    category: "Account",
    icon: KeyRound,
    updated: "Jan 8, 2024",
    readTime: "2 min read",
    content: `# Password Reset Instructions

## Self-Service Reset
You can reset your password at any time through the self-service portal.

### Steps:
1. Go to **accounts.google.com** (Google Workspace users)
2. Click **Forgot password?**
3. Enter your company email
4. Follow the verification steps

## IT-Assisted Reset
If you're completely locked out:
1. Contact IT via the Employee Portal
2. Verify your identity with your Employee ID
3. IT will send a temporary password to your backup email

## Password Requirements
- Minimum 12 characters
- At least one uppercase letter
- At least one number
- At least one special character (@, #, $, etc.)
- Cannot reuse last 5 passwords

## Multi-Factor Authentication
After reset, you'll need to re-enroll in MFA:
1. Download Google Authenticator
2. Scan the QR code shown in account settings
3. Enter the 6-digit code to verify`,
  },
  {
    id: "3",
    title: "LMS Upload Guide",
    category: "Software",
    icon: HardDrive,
    updated: "Dec 20, 2023",
    readTime: "4 min read",
    content: `# Learning Management System (LMS) Upload Guide

## Accessing the LMS
1. Go to **lms.company.com**
2. Sign in with your company credentials
3. Navigate to your assigned courses

## Uploading Course Materials

### Supported Formats
- Video: MP4, MOV, AVI (max 2GB)
- Documents: PDF, DOCX, PPTX
- Images: JPG, PNG, GIF
- SCORM packages: ZIP

### Upload Steps
1. Log in to the LMS admin panel
2. Select the course you want to update
3. Click **Add Content** → **Upload File**
4. Drag and drop or browse for your file
5. Add a title and description
6. Click **Publish** to make it available

## Common Issues
- **Upload fails**: Check file size is within limit
- **Video won't play**: Ensure MP4 format with H.264 codec
- **SCORM not loading**: Validate package with SCORM Cloud first`,
  },
  {
    id: "4",
    title: "Screen Share & Video Call Setup",
    category: "Software",
    icon: Video,
    updated: "Jan 5, 2024",
    readTime: "2 min read",
    content: `# Screen Share & Video Call Setup

## Recommended Tools
The company uses **Google Meet** and **Zoom** for video calls.

## Google Meet Setup
1. Go to meet.google.com
2. Sign in with your company Google account
3. Click New Meeting or enter a meeting code

## Camera & Microphone Check
1. Before joining, click the settings gear
2. Test your camera and microphone
3. Select the correct input/output devices

## Screen Sharing
1. Click the Present icon during a call
2. Choose to share your entire screen, a window, or a tab
3. Click Share to start

## Troubleshooting
- **No camera/mic**: Check browser permissions (click the lock icon in the URL bar)
- **Blurry video**: Close other applications to free up bandwidth
- **Echo**: Use headphones to prevent audio feedback`,
  },
  {
    id: "5",
    title: "Network Drive Mapping",
    category: "Network",
    icon: Monitor,
    updated: "Dec 15, 2023",
    readTime: "3 min read",
    content: `# Network Drive Mapping

## Windows
1. Open File Explorer
2. Click **This PC** → **Map Network Drive**
3. Choose a drive letter
4. Enter the path: **\\\\fileserver\\department\\yourfolder**
5. Check **Reconnect at sign-in**
6. Click Finish and enter your credentials

## macOS
1. Open Finder
2. Press **Cmd + K**
3. Enter: **smb://fileserver/department/yourfolder**
4. Click Connect
5. Enter your company credentials

## Common Network Paths
- Marketing: \\\\fileserver\\marketing
- Engineering: \\\\fileserver\\engineering
- HR: \\\\fileserver\\hr (restricted access)`,
  },
  {
    id: "6",
    title: "Email Signature Setup",
    category: "Account",
    icon: Mail,
    updated: "Jan 2, 2024",
    readTime: "2 min read",
    content: `# Company Email Signature Setup

## Standard Signature Format
All company emails should use the approved signature template.

## Setup in Gmail
1. Open Gmail → Settings (gear icon) → See all settings
2. Scroll to Signature section
3. Click Create new signature
4. Paste the template below and fill in your details

## Template
\`\`\`
[Your Full Name]
[Your Job Title]
[Your Department]

Company Name
📧 your.email@company.com
📞 +1 (555) 000-0000
🌐 www.company.com
\`\`\`

## Brand Colors
- Text: #1a1a2e
- Accent line: #3b82f6

Do not modify the template format without IT approval.`,
  },
  {
    id: "7",
    title: "Printer Network Setup",
    category: "Hardware",
    icon: Printer,
    updated: "Nov 28, 2023",
    readTime: "3 min read",
    content: `# Network Printer Setup

## Available Office Printers
- **Floor 2 – HP LaserJet Pro** (IP: 192.168.1.50)
- **Floor 3 – Canon MF644Cdw** (IP: 192.168.1.51)
- **Executive – Xerox VersaLink** (requires IT access)

## Windows Setup
1. Open Settings → Devices → Printers & Scanners
2. Click **Add a printer or scanner**
3. If not found, click **The printer I want isn't listed**
4. Select **Add by IP address**
5. Enter the printer IP from the list above
6. Install the recommended driver

## macOS Setup
1. System Preferences → Printers & Scanners
2. Click the + button
3. Select **IP** tab
4. Enter the printer IP address
5. Click Add

## Troubleshooting
- Ensure you're connected to the office Wi-Fi (not guest)
- Restart the printer using the button on the side
- If still failing, submit a ticket to IT`,
  },
  {
    id: "8",
    title: "Security & Antivirus Policy",
    category: "Security",
    icon: Shield,
    updated: "Jan 12, 2024",
    readTime: "4 min read",
    content: `# Company Security & Antivirus Policy

## Required Security Software
All company devices must have:
- **CrowdStrike Falcon** – Endpoint protection (auto-installed)
- **1Password** – Password manager (license provided)
- **Duo Security** – MFA authenticator

## Password Policy
- Unique passwords for every service
- Use 1Password to generate and store passwords
- Never share credentials with colleagues

## Device Security
- Lock screen when away from desk (Win+L or Ctrl+Cmd+Q)
- Full disk encryption must be enabled
- Never install unauthorized software

## Incident Reporting
If you suspect a security breach:
1. Immediately disconnect from the network
2. Do NOT turn off your device
3. Contact IT Security: security@company.com
4. Do NOT attempt to fix it yourself

## Phishing Awareness
- Verify sender email domains
- Never click links in suspicious emails
- Report suspicious emails to phishing@company.com`,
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

  if (selected) {
    return (
      <div className="max-w-3xl mx-auto animate-fade-in">
        <button
          onClick={() => setSelected(null)}
          className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-6"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Knowledge Base
        </button>
        <div className="card-elevated rounded-2xl overflow-hidden">
          <div className="p-6 border-b border-border">
            <Badge className="mb-3 bg-primary/10 text-primary border-primary/20">{selected.category}</Badge>
            <h1 className="font-heading text-2xl font-bold mb-3">{selected.title}</h1>
            <div className="flex items-center gap-4 text-xs text-muted-foreground">
              <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {selected.readTime}</span>
              <span className="flex items-center gap-1"><FileText className="w-3.5 h-3.5" /> Updated {selected.updated}</span>
              <span className="flex items-center gap-1"><User className="w-3.5 h-3.5" /> IT Team</span>
            </div>
          </div>
          <div className="p-8 prose prose-invert max-w-none">
            <pre className="whitespace-pre-wrap font-sans text-sm text-foreground leading-relaxed">
              {selected.content}
            </pre>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="font-heading text-2xl font-bold">Knowledge Base</h1>
        <p className="text-muted-foreground text-sm mt-1">Find answers to common IT questions and guides</p>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
        <input
          type="text"
          placeholder="Search documentation..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full h-12 pl-12 pr-4 rounded-xl bg-surface-2 border border-border text-sm placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
        />
        {search && (
          <button onClick={() => setSearch("")} className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Category filters */}
      <div className="flex gap-2 flex-wrap">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setCategory(c)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all border ${
              category === c
                ? "gradient-primary text-primary-foreground border-transparent"
                : "border-border text-muted-foreground hover:text-foreground hover:border-primary/30"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {/* Documents grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((doc) => (
          <button
            key={doc.id}
            onClick={() => setSelected(doc)}
            className="card-elevated rounded-xl p-5 text-left hover:border-primary/30 transition-all hover:-translate-y-0.5 group"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="w-10 h-10 rounded-xl bg-surface-2 flex items-center justify-center">
                <doc.icon className="w-5 h-5 text-primary" />
              </div>
              <Badge className="bg-surface-2 text-muted-foreground border-border text-xs">{doc.category}</Badge>
            </div>
            <h3 className="font-heading font-semibold text-sm mb-2 group-hover:text-primary transition-colors">
              {doc.title}
            </h3>
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{doc.readTime}</span>
              <span className="flex items-center gap-1 text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                Read <ChevronRight className="w-3 h-3" />
              </span>
            </div>
          </button>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-12 card-elevated rounded-xl">
          <BookOpen className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
          <p className="font-medium">No documents found</p>
          <p className="text-sm text-muted-foreground mt-1">Try a different search term</p>
        </div>
      )}
    </div>
  );
}
