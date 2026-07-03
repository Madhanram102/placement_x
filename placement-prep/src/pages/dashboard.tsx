import { useGetDashboardStats } from "@workspace/api-client-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "wouter";
import { Lightbulb, ArrowRight, Brain, Code2, FileText, MessageSquare, TrendingUp, type LucideProps } from "lucide-react";
import type { ComponentType } from "react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

const ICON_MAP: Record<string, ComponentType<LucideProps>> = {
  Brain,
  Code2,
  FileText,
  MessageSquare,
  TrendingUp,
};

export default function Dashboard() {
  const { data: stats, isLoading, isError } = useGetDashboardStats();

  if (isLoading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-10 w-64" />
        <Skeleton className="h-32 w-full" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5].map(i => <Skeleton key={i} className="h-48 w-full" />)}
        </div>
      </div>
    );
  }

  if (isError || !stats) {
    return (
      <Alert variant="destructive">
        <AlertTitle>Error</AlertTitle>
        <AlertDescription>Failed to load dashboard data. Please try again later.</AlertDescription>
      </Alert>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-foreground">Welcome back, Student</h1>
        <p className="text-muted-foreground mt-2">Ready to level up your placement preparation?</p>
      </div>

      {stats.featuredTip && (
        <Card className="bg-primary/10 border-primary/20">
          <CardContent className="p-6 flex items-start gap-4">
            <div className="p-3 bg-primary/20 rounded-full text-primary">
              <Lightbulb className="h-6 w-6" />
            </div>
            <div>
              <h3 className="font-semibold text-primary mb-1">Tip of the Day</h3>
              <p className="text-foreground/90">{stats.featuredTip}</p>
            </div>
          </CardContent>
        </Card>
      )}

      <div>
        <h2 className="text-xl font-semibold mb-4">Preparation Modules</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {stats.modules.map((module) => (
            <Link key={module.route} href={module.route}>
              <Card className="h-full hover:border-primary/50 hover:bg-secondary/50 transition-all cursor-pointer group">
                <CardHeader>
                  <div className="p-2.5 w-max bg-secondary rounded-lg mb-3 group-hover:bg-primary/20 group-hover:text-primary transition-colors">
                    {(() => { const Icon = ICON_MAP[module.icon]; return Icon ? <Icon className="h-6 w-6" /> : null; })()}
                  </div>
                  <CardTitle className="text-lg">{module.name}</CardTitle>
                  <CardDescription className="line-clamp-2">{module.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center text-sm font-medium text-primary opacity-0 group-hover:opacity-100 transition-opacity translate-x-[-10px] group-hover:translate-x-0">
                    Get Started <ArrowRight className="ml-1 h-4 w-4" />
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
