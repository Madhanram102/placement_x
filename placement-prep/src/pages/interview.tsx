import { useState } from "react";
import { useGenerateInterviewQuestions } from "@workspace/api-client-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Users, Loader2, MessageSquareQuote, CheckCircle2, Lightbulb } from "lucide-react";
type ExperienceLevel = "fresher" | "experienced";

export default function Interview() {
  const [degree, setDegree] = useState("");
  const [skillsInput, setSkillsInput] = useState("");
  const [targetRole, setTargetRole] = useState("");
  const [experienceLevel, setExperienceLevel] = useState<ExperienceLevel>("fresher");

  const interviewMutation = useGenerateInterviewQuestions();
  const result = interviewMutation.data;

  const handleGenerate = () => {
    if (!degree || !skillsInput) return;
    
    const skills = skillsInput.split(',').map(s => s.trim()).filter(Boolean);
    
    interviewMutation.mutate({ 
      data: { 
        degree, 
        skills, 
        targetRole: targetRole || null,
        experienceLevel 
      } 
    });
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">HR Interview Prep</h1>
          <p className="text-muted-foreground mt-2">Generate personalized behavioral and HR questions based on your profile.</p>
        </div>
        <div className="p-3 bg-primary/10 text-primary rounded-full hidden md:block">
          <Users className="h-8 w-8" />
        </div>
      </div>

      <Card className="border-border">
        <CardContent className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="degree">Degree / Education</Label>
              <Input 
                id="degree" 
                placeholder="e.g. B.Tech Computer Science" 
                value={degree}
                onChange={(e) => setDegree(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="role">Target Role</Label>
              <Input 
                id="role" 
                placeholder="e.g. Frontend Engineer" 
                value={targetRole}
                onChange={(e) => setTargetRole(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="skills">Key Skills (comma separated)</Label>
              <Input 
                id="skills" 
                placeholder="React, TypeScript, Node.js" 
                value={skillsInput}
                onChange={(e) => setSkillsInput(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="experience">Experience Level</Label>
              <Select value={experienceLevel} onValueChange={(v) => setExperienceLevel(v as ExperienceLevel)}>
                <SelectTrigger id="experience">
                  <SelectValue placeholder="Select level" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="fresher">Fresher / New Grad</SelectItem>
                  <SelectItem value="experienced">Experienced Professional</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          
          <div className="mt-6 flex justify-end">
            <Button 
              onClick={handleGenerate} 
              disabled={interviewMutation.isPending || !degree || !skillsInput}
              className="w-full md:w-auto"
            >
              {interviewMutation.isPending ? (
                <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Generating Questions...</>
              ) : (
                'Generate Q&A Set'
              )}
            </Button>
          </div>
        </CardContent>
      </Card>

      {interviewMutation.isError && (
        <Alert variant="destructive">
          <AlertDescription>Failed to generate questions. Please try again.</AlertDescription>
        </Alert>
      )}

      {result && (
        <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
          {result.profileSummary && (
            <Alert className="bg-primary/5 border-primary/20">
              <Lightbulb className="h-4 w-4 text-primary" />
              <AlertDescription className="text-primary/90 ml-2">
                {result.profileSummary}
              </AlertDescription>
            </Alert>
          )}

          <Accordion type="single" collapsible className="w-full space-y-4">
            {result.questions.map((qa, idx) => (
              <AccordionItem key={idx} value={`item-${idx}`} className="border rounded-lg bg-card px-4 border-border data-[state=open]:border-primary/50 transition-colors">
                <AccordionTrigger className="hover:no-underline py-4">
                  <div className="flex flex-col items-start text-left gap-2">
                    <span className="text-xs font-semibold px-2 py-1 rounded bg-secondary text-muted-foreground uppercase tracking-wider">
                      {qa.category}
                    </span>
                    <span className="text-lg font-medium leading-tight">{qa.question}</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="pt-2 pb-6 space-y-4">
                  <div className="flex gap-3">
                    <MessageSquareQuote className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-semibold mb-1">Ideal Answer Structure</h4>
                      <p className="text-muted-foreground leading-relaxed whitespace-pre-wrap">{qa.idealAnswer}</p>
                    </div>
                  </div>
                  {qa.tips && (
                    <div className="flex gap-3 bg-secondary/50 p-4 rounded-md mt-4">
                      <CheckCircle2 className="h-5 w-5 text-accent shrink-0" />
                      <div>
                        <h4 className="font-semibold mb-1 text-sm">Pro Tips</h4>
                        <p className="text-sm text-muted-foreground">{qa.tips}</p>
                      </div>
                    </div>
                  )}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      )}
    </div>
  );
}
