import { useState } from "react";
import { useAnalyzeResume } from "@workspace/api-client-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Progress } from "@/components/ui/progress";
import { FileText, Loader2, CheckCircle, AlertTriangle, Lightbulb } from "lucide-react";

export default function Resume() {
  const [resumeText, setResumeText] = useState("");
  const [targetRole, setTargetRole] = useState("");

  const analyzeMutation = useAnalyzeResume();
  const analysis = analyzeMutation.data;

  const handleAnalyze = () => {
    if (!resumeText.trim()) return;
    analyzeMutation.mutate({ data: { resumeText, targetRole: targetRole || null } });
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-500';
    if (score >= 60) return 'text-yellow-500';
    return 'text-red-500';
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Resume Analyzer</h1>
          <p className="text-muted-foreground mt-2">Get ATS scoring and actionable feedback for your resume.</p>
        </div>
        <div className="p-3 bg-primary/10 text-primary rounded-full hidden md:block">
          <FileText className="h-8 w-8" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Input Form */}
        <Card className="lg:col-span-5 border-border h-fit">
          <CardHeader>
            <CardTitle>Input Data</CardTitle>
            <CardDescription>Paste your raw resume text and optionally target a role.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="role">Target Role (Optional)</Label>
              <Input 
                id="role" 
                placeholder="e.g. Frontend Developer" 
                value={targetRole}
                onChange={(e) => setTargetRole(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="resume">Resume Text</Label>
              <Textarea 
                id="resume" 
                placeholder="Paste your resume content here..." 
                className="h-[300px] font-mono text-sm resize-none"
                value={resumeText}
                onChange={(e) => setResumeText(e.target.value)}
              />
            </div>
            <Button 
              onClick={handleAnalyze} 
              disabled={analyzeMutation.isPending || !resumeText.trim()}
              className="w-full"
            >
              {analyzeMutation.isPending ? (
                <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Analyzing Document...</>
              ) : (
                'Analyze Resume'
              )}
            </Button>
            {analyzeMutation.isError && (
              <Alert variant="destructive" className="mt-4">
                <AlertDescription>Failed to analyze resume. Please check your input and try again.</AlertDescription>
              </Alert>
            )}
          </CardContent>
        </Card>

        {/* Results */}
        <div className="lg:col-span-7 space-y-6">
          {!analysis && !analyzeMutation.isPending && (
            <Card className="h-full border-dashed border-2 flex items-center justify-center bg-secondary/20 min-h-[400px]">
              <div className="text-center p-8">
                <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4 opacity-50" />
                <h3 className="text-lg font-medium">No Analysis Yet</h3>
                <p className="text-sm text-muted-foreground mt-2 max-w-sm mx-auto">
                  Paste your resume text and click analyze to see your ATS score, strengths, and areas for improvement.
                </p>
              </div>
            </Card>
          )}

          {analyzeMutation.isPending && (
            <Card className="h-full border-border flex items-center justify-center min-h-[400px]">
              <div className="text-center p-8 space-y-4">
                <Loader2 className="h-12 w-12 text-primary animate-spin mx-auto" />
                <p className="text-muted-foreground animate-pulse">Running AI analysis on resume content...</p>
              </div>
            </Card>
          )}

          {analysis && (
            <div className="space-y-6 animate-in slide-in-from-right-8 duration-500">
              {/* Score Card */}
              <Card className="overflow-hidden border-border">
                <div className="p-6 md:p-8 flex flex-col md:flex-row items-center gap-8">
                  <div className="text-center shrink-0">
                    <div className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-2">ATS Score</div>
                    <div className={`text-6xl font-bold tracking-tighter ${getScoreColor(analysis.atsScore)}`}>
                      {analysis.atsScore}
                    </div>
                  </div>
                  <div className="flex-1 w-full space-y-2">
                    <Progress value={analysis.atsScore} className="h-3" />
                    <p className="text-sm text-muted-foreground text-center md:text-left">
                      {analysis.atsScore >= 80 ? 'Excellent! Highly optimized for ATS.' :
                       analysis.atsScore >= 60 ? 'Good, but has room for improvement.' :
                       'Needs significant optimization to pass ATS filters.'}
                    </p>
                  </div>
                </div>
                {analysis.overallFeedback && (
                  <div className="bg-secondary/50 px-6 py-4 border-t border-border">
                    <p className="text-sm text-foreground/90 leading-relaxed">{analysis.overallFeedback}</p>
                  </div>
                )}
              </Card>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Strengths */}
                <Card className="border-border">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <CheckCircle className="h-5 w-5 text-green-500" /> Strengths
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {analysis.strengths.map((item, i) => (
                        <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                          <span className="text-green-500 font-bold mt-0.5">•</span> {item}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>

                {/* Weaknesses */}
                <Card className="border-border">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <AlertTriangle className="h-5 w-5 text-red-500" /> Areas to Improve
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {analysis.weaknesses.map((item, i) => (
                        <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                          <span className="text-red-500 font-bold mt-0.5">•</span> {item}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </div>

              {/* Suggestions */}
              <Card className="border-border bg-primary/5">
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Lightbulb className="h-5 w-5 text-primary" /> Actionable Suggestions
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {analysis.suggestions.map((item, i) => (
                      <li key={i} className="text-sm bg-background p-3 rounded border border-border">
                        {item}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              {/* Skills Tags */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Identified Skills</h4>
                  <div className="flex flex-wrap gap-2">
                    {analysis.technicalSkills.map(skill => (
                      <span key={skill} className="bg-secondary text-secondary-foreground px-2.5 py-1 rounded text-xs font-medium">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
                {analysis.missingSkills.length > 0 && (
                  <div className="space-y-3">
                    <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Missing Keywords</h4>
                    <div className="flex flex-wrap gap-2">
                      {analysis.missingSkills.map(skill => (
                        <span key={skill} className="bg-destructive/10 text-destructive border border-destructive/20 px-2.5 py-1 rounded text-xs font-medium">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
