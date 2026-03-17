import { Users, UserPlus, Search, Filter } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const employees = [
  { name: "John Smith", email: "john.smith@techflow.com", dept: "Engineering", role: "Software Engineer", status: "Active", joined: "Jan 10, 2024", initials: "JS" },
  { name: "Lisa Chen", email: "lisa.chen@techflow.com", dept: "Design", role: "Senior Designer", status: "Active", joined: "Mar 5, 2023", initials: "LC" },
  { name: "Mark Torres", email: "mark.t@techflow.com", dept: "Sales", role: "Account Executive", status: "Active", joined: "Jun 15, 2023", initials: "MT" },
  { name: "Priya Sharma", email: "priya.s@techflow.com", dept: "HR", role: "HR Manager", status: "Active", joined: "Feb 20, 2022", initials: "PS" },
  { name: "Tom Blake", email: "tom.b@techflow.com", dept: "Finance", role: "Financial Analyst", status: "On Leave", joined: "Sep 1, 2022", initials: "TB" },
  { name: "Amy Davis", email: "amy.d@techflow.com", dept: "Operations", role: "Operations Manager", status: "Active", joined: "Apr 12, 2023", initials: "AD" },
  { name: "Chris Lane", email: "chris.l@techflow.com", dept: "Marketing", role: "Marketing Lead", status: "Active", joined: "Nov 8, 2023", initials: "CL" },
];

export default function AdminEmployees() {
  return (
    <div className="space-y-5 max-w-6xl">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading text-2xl font-bold">Employees</h1>
          <p className="text-muted-foreground text-sm mt-1">Manage your 348 employees across all departments.</p>
        </div>
        <button className="flex items-center gap-2 h-9 px-4 rounded-lg gradient-primary text-white text-sm font-semibold">
          <UserPlus className="w-4 h-4" /> Invite Employee
        </button>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {[
          { label: "Total Employees", value: "348", icon: Users, color: "text-primary" },
          { label: "Active", value: "332", icon: Users, color: "text-status-open" },
          { label: "On Leave", value: "16", icon: Users, color: "text-status-pending" },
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
            <input placeholder="Search employees..." className="w-full h-8 pl-8 pr-3 rounded-lg bg-muted border border-border text-sm placeholder:text-muted-foreground focus:outline-none focus:border-primary" />
          </div>
          <button className="flex items-center gap-1.5 h-8 px-3 rounded-lg bg-muted border border-border text-xs text-muted-foreground hover:text-foreground">
            <Filter className="w-3.5 h-3.5" /> Department
          </button>
        </div>
        <div className="divide-y divide-border">
          {employees.map((emp) => (
            <div key={emp.email} className="flex items-center gap-4 px-5 py-3.5 hover:bg-muted/30 transition-colors cursor-pointer">
              <div className="w-8 h-8 rounded-full gradient-primary flex items-center justify-center text-xs font-bold text-white shrink-0">
                {emp.initials}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium">{emp.name}</p>
                <p className="text-xs text-muted-foreground">{emp.email}</p>
              </div>
              <span className="text-xs text-muted-foreground hidden md:block w-24">{emp.dept}</span>
              <span className="text-xs text-muted-foreground hidden lg:block w-36">{emp.role}</span>
              <Badge className={`text-[10px] border shrink-0 ${emp.status === "Active" ? "bg-status-open/15 text-status-open border-status-open/20" : "bg-status-pending/15 text-status-pending border-status-pending/20"}`}>
                {emp.status}
              </Badge>
              <span className="text-xs text-muted-foreground shrink-0 hidden xl:block">{emp.joined}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
