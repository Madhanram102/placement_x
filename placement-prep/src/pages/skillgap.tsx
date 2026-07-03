import { useState } from "react";
import { useAnalyzeSkillGap } from "@workspace/api-client-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Target, Loader2, Milestone, Briefcase, GraduationCap, Clock } from "lucide-react";
type SkillGapRole = "software-engineer" | "data-analyst" | "ai-engineer" | "ml-engineer" | "full-stack-developer";

export default function SkillGap() {
  const [targetRole, setTargetRole] = useState<SkillGapRole>("software-engineer");
  const [skillsInput, setSkillsInput] = useState("");

  const analyzeMutation = useAnalyzeSkillGap();
  const result = analyzeMutation.data;

  const handleAnalyze = () => {
    if (!skillsInput) return;
    const currentSkills = skillsInput.split(',').map(s => s.trim()).filter(Boolean);
    analyzeMutation.mutate({ data: { targetRole, currentSkills } });
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Skill Gap Analysis</h1>
          <p className="text-muted-foreground mt-2">Identify missing skills and get a structured learning roadmap.</p>
        </div>
        <div className="p-3 bg-accent/10 text-accent rounded-full hidden md:block">
          <Target className="h-8 w-8" />
        </div>
      </div>

      <Card className="border-border">
        <CardContent className="p-6 flex flex-col md:flex-row gap-6 items-end">
          <div className="flex-1 space-y-2 w-full">
            <Label htmlFor="role">Target Role</Label>
            <Select value={targetRole} onValueChange={(v) => setTargetRole(v as SkillGapRole)}>
              <SelectTrigger id="role">
                <SelectValue placeholder="Select role" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="software-engineer">Software Engineer</SelectItem>
                <SelectItem value="data-analyst">Data Analyst</SelectItem>
                <SelectItem value="ai-engineer">AI Engineer</SelectItem>
                <SelectItem value="ml-engineer">ML Engineer</SelectItem>
                <SelectItem value="full-stack-developer">Full Stack Developer</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex-[2] space-y-2 w-full">
            <Label htmlFor="skills">Current Skills (comma separated)</Label>
            <Input 
              id="skills" 
              placeholder="e.g. Python, SQL, Git" 
              value={skillsInput}
              onChange={(e) => setSkillsInput(e.target.value)}
            />
          </div>
          <Button 
            onClick={handleAnalyze} 
            disabled={analyzeMutation.isPending || !skillsInput}
            className="w-full md:w-auto bg-accent text-accent-foreground hover:bg-accent/90"
          >
            {analyzeMutation.isPending ? (
              <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Analyzing...</>
            ) : (
              'Analyze Gap'
            )}
          </Button>
        </CardContent>
      </Card>

      {analyzeMutation.isError && (
        <Alert variant="destructive">
          <AlertDescription>Failed to analyze skill gap. Please try again.</AlertDescription>
        </Alert>
      )}

      {result && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-in slide-in-from-bottom-4 duration-500">
          
          <div className="lg:col-span-1 space-y-6">
            <Card className="border-border bg-card">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Target className="h-5 w-5 text-accent" /> Gap Overview
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h4 className="text-sm font-medium text-muted-foreground mb-3">Your Skills</h4>
                  <div className="flex flex-wrap gap-2">
                    {result.currentSkills.map(skill => (
                      <span key={skill} className="px-2 py-1 rounded bg-secondary text-xs text-secondary-foreground">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className="text-sm font-medium text-muted-foreground mb-3">Missing Critical Skills</h4>
                  <div className="flex flex-wrap gap-2">
                    {result.missingSkills.map(skill => (
                      <span key={skill} className="px-2 py-1 rounded bg-destructive/20 text-destructive border border-destructive/20 text-xs font-semibold">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
                {result.timelineEstimate && (
                  <div className="pt-4 border-t border-border flex items-center gap-3 text-muted-foreground">
                    <Clock className="h-5 w-5" />
                    <span className="text-sm font-medium">Estimated Time: {result.timelineEstimate}</span>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          <div className="lg:col-span-2 space-y-6">
            <Card className="border-border">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Milestone className="h-5 w-5 text-primary" /> Learning Roadmap
                </CardTitle>
                <CardDescription>Step-by-step path to acquire missing skills.</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {result.roadmap.map((step, idx) => (
                    <div key={idx} className="flex gap-4 p-4 rounded-lg bg-secondary/30 border border-border relative">
                      <div className="flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-full bg-primary/20 text-primary font-bold text-sm z-10">
                        {idx + 1}
                      </div>
                      <div className="pt-1 text-foreground/90 leading-relaxed">
                        {step}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="border-border bg-card">
                <CardHeader>
                  <CardTitle className="text-base flex items-center gap-2">
                    <Briefcase className="h-5 w-5 text-accent" /> Recommended Projects
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {result.projects.map((proj, idx) => (
                      <li key={idx} className="text-sm text-muted-foreground flex gap-2">
                        <span className="text-accent font-bold mt-0.5">•</span> {proj}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              <Card className="border-border bg-card">
                <CardHeader>
                  <CardTitle className="text-base flex items-center gap-2">
                    <GraduationCap className="h-5 w-5 text-primary" /> Relevant Certifications
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {result.certifications.map((cert, idx) => (
                      <li key={idx} className="text-sm text-muted-foreground flex gap-2">
                        <span className="text-primary font-bold mt-0.5">•</span> {cert}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>

        </div>
      )}
    </div>
  );
}
