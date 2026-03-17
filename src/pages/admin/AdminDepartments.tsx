import { Building2, Users, Ticket } from "lucide-react";

const departments = [
  { name: "Engineering", head: "Alex Johnson", employees: 92, openTickets: 8, resolvedAI: 88, color: "bg-primary/10 border-primary/20 text-primary" },
  { name: "Sales", head: "Mark Torres", employees: 64, openTickets: 5, resolvedAI: 91, color: "bg-accent/10 border-accent/20 text-accent" },
  { name: "HR", head: "Priya Sharma", employees: 31, openTickets: 2, resolvedAI: 78, color: "bg-status-open/10 border-status-open/20 text-status-open" },
  { name: "Finance", head: "Tom Blake", employees: 28, openTickets: 3, resolvedAI: 85, color: "bg-status-pending/10 border-status-pending/20 text-status-pending" },
  { name: "Design", head: "Lisa Chen", employees: 24, openTickets: 2, resolvedAI: 92, color: "bg-purple-500/10 border-purple-500/20 text-purple-400" },
  { name: "Marketing", head: "Chris Lane", employees: 41, openTickets: 2, resolvedAI: 80, color: "bg-pink-500/10 border-pink-500/20 text-pink-400" },
  { name: "Operations", head: "Amy Davis", employees: 38, openTickets: 1, resolvedAI: 94, color: "bg-cyan-500/10 border-cyan-500/20 text-cyan-400" },
  { name: "Legal", head: "Dan Foster", employees: 18, openTickets: 0, resolvedAI: 96, color: "bg-yellow-500/10 border-yellow-500/20 text-yellow-400" },
  { name: "Product", head: "Nina Park", employees: 12, openTickets: 0, resolvedAI: 90, color: "bg-orange-500/10 border-orange-500/20 text-orange-400" },
];

export default function AdminDepartments() {
  return (
    <div className="space-y-5 max-w-6xl">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading text-2xl font-bold">Departments</h1>
          <p className="text-muted-foreground text-sm mt-1">Overview of all 9 departments across TechFlow Inc.</p>
        </div>
        <button className="flex items-center gap-2 h-9 px-4 rounded-lg gradient-primary text-white text-sm font-semibold">
          <Building2 className="w-4 h-4" /> Add Department
        </button>
      </div>

      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
        {departments.map((dept) => (
          <div key={dept.name} className="card-elevated rounded-xl border border-border p-5 hover:-translate-y-0.5 transition-all duration-200 cursor-pointer group">
            <div className="flex items-start justify-between mb-4">
              <div className={`w-10 h-10 rounded-xl border flex items-center justify-center ${dept.color}`}>
                <Building2 className="w-5 h-5" />
              </div>
              <span className="text-xs text-muted-foreground bg-muted border border-border rounded-lg px-2 py-1">
                Head: {dept.head.split(" ")[0]}
              </span>
            </div>
            <h3 className="font-heading font-semibold">{dept.name}</h3>
            <div className="mt-3 grid grid-cols-3 gap-3">
              <div>
                <p className="text-lg font-bold font-heading text-foreground stat-number">{dept.employees}</p>
                <p className="text-[10px] text-muted-foreground flex items-center gap-0.5"><Users className="w-2.5 h-2.5" /> Employees</p>
              </div>
              <div>
                <p className="text-lg font-bold font-heading text-status-pending stat-number">{dept.openTickets}</p>
                <p className="text-[10px] text-muted-foreground flex items-center gap-0.5"><Ticket className="w-2.5 h-2.5" /> Open</p>
              </div>
              <div>
                <p className="text-lg font-bold font-heading text-status-open stat-number">{dept.resolvedAI}%</p>
                <p className="text-[10px] text-muted-foreground">AI Rate</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
