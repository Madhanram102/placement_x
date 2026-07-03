import { Link, useLocation } from "wouter";
import { 
  LayoutDashboard, 
  BrainCircuit, 
  Code2, 
  FileText, 
  Users, 
  Target,
  GraduationCap
} from "lucide-react";
import { ReactNode } from "react";

const navItems = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/aptitude", label: "Aptitude Practice", icon: BrainCircuit },
  { href: "/leetcode", label: "LeetCode Recommender", icon: Code2 },
  { href: "/resume", label: "Resume Analyzer", icon: FileText },
  { href: "/interview", label: "Interview Prep", icon: Users },
  { href: "/skillgap", label: "Skill Gap Analysis", icon: Target },
];

export function AppLayout({ children }: { children: ReactNode }) {
  const [location] = useLocation();

  return (
    <div className="flex min-h-screen w-full bg-background dark">
      {/* Sidebar */}
      <aside className="w-64 flex-shrink-0 border-r border-border bg-card hidden md:flex flex-col">
        <div className="h-16 flex items-center px-6 border-b border-border">
          <GraduationCap className="h-6 w-6 text-primary mr-3" />
          <span className="font-bold text-lg tracking-tight">PrepAgent</span>
        </div>
        <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
          {navItems.map((item) => {
            const isActive = location === item.href;
            const Icon = item.icon;
            return (
              <Link key={item.href} href={item.href}>
                <div 
                  className={`flex items-center px-3 py-2.5 rounded-md transition-colors cursor-pointer group
                  ${isActive 
                    ? 'bg-primary/10 text-primary font-medium' 
                    : 'text-muted-foreground hover:bg-secondary hover:text-foreground'
                  }`}
                  data-testid={`nav-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  <Icon className={`h-5 w-5 mr-3 ${isActive ? 'text-primary' : 'text-muted-foreground group-hover:text-foreground'}`} />
                  {item.label}
                </div>
              </Link>
            );
          })}
        </nav>
        <div className="p-4 border-t border-border">
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-semibold text-sm">
              ST
            </div>
            <div className="text-sm font-medium">Student Profile</div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Mobile Header */}
        <header className="h-14 flex items-center px-4 border-b border-border bg-card md:hidden">
          <GraduationCap className="h-5 w-5 text-primary mr-2" />
          <span className="font-bold">PrepAgent</span>
        </header>
        
        <div className="flex-1 overflow-y-auto p-4 md:p-8">
          <div className="max-w-6xl mx-auto">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
}
