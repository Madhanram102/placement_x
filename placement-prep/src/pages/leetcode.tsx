import { useState } from "react";
import { useRecommendLeetcode } from "@workspace/api-client-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Code2, Loader2, Target, Brain, ArrowRight } from "lucide-react";
type LeetcodeTopic = "arrays" | "strings" | "linked-list" | "stack" | "queue" | "trees" | "graphs" | "dynamic-programming";
type LeetcodeLevel = "beginner" | "intermediate" | "advanced";

const LEETCODE_TOPICS: LeetcodeTopic[] = ["arrays", "strings", "linked-list", "stack", "queue", "trees", "graphs", "dynamic-programming"];

export default function Leetcode() {
  const [topic, setTopic] = useState<LeetcodeTopic>("arrays");
  const [level, setLevel] = useState<LeetcodeLevel>("beginner");

  const recommendMutation = useRecommendLeetcode();
  const recommendation = recommendMutation.data;

  const handleRecommend = () => {
    recommendMutation.mutate({ data: { topic, level } });
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">LeetCode Recommender</h1>
          <p className="text-muted-foreground mt-2">Get personalized problem sets based on topic and skill level.</p>
        </div>
        <div className="p-3 bg-accent/10 text-accent rounded-full hidden md:block">
          <Code2 className="h-8 w-8" />
        </div>
      </div>

      <Card className="border-border bg-card">
        <CardContent className="p-6 flex flex-col sm:flex-row gap-4">
          <div className="flex-1 space-y-2">
            <Label htmlFor="topic">Data Structure / Algorithm</Label>
            <Select value={topic} onValueChange={(v) => setTopic(v as LeetcodeTopic)}>
              <SelectTrigger id="topic">
                <SelectValue placeholder="Select topic" />
              </SelectTrigger>
              <SelectContent>
                {LEETCODE_TOPICS.map(t => (
                  <SelectItem key={t} value={t}>
                    {t.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="flex-1 space-y-2">
            <Label htmlFor="level">Experience Level</Label>
            <Select value={level} onValueChange={(v) => setLevel(v as LeetcodeLevel)}>
              <SelectTrigger id="level">
                <SelectValue placeholder="Select level" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="beginner">Beginner</SelectItem>
                <SelectItem value="intermediate">Intermediate</SelectItem>
                <SelectItem value="advanced">Advanced</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex items-end">
            <Button 
              onClick={handleRecommend} 
              disabled={recommendMutation.isPending}
              className="w-full sm:w-auto bg-accent text-accent-foreground hover:bg-accent/90"
            >
              {recommendMutation.isPending ? (
                <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Analyzing...</>
              ) : (
                'Get Recommendations'
              )}
            </Button>
          </div>
        </CardContent>
      </Card>

      {recommendMutation.isError && (
        <Alert variant="destructive">
          <AlertDescription>Failed to fetch recommendations. Please try again.</AlertDescription>
        </Alert>
      )}

      {recommendation && (
        <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
          {recommendation.overallStrategy && (
            <Card className="border-primary/20 bg-primary/5">
              <CardContent className="p-6 flex gap-4">
                <Target className="h-6 w-6 text-primary shrink-0" />
                <div>
                  <h3 className="font-semibold text-lg mb-2">Strategy for {recommendation.topic}</h3>
                  <p className="text-muted-foreground">{recommendation.overallStrategy}</p>
                </div>
              </CardContent>
            </Card>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {recommendation.problems.map((prob, idx) => (
              <Card key={idx} className="flex flex-col h-full hover:border-accent/50 transition-colors">
                <CardHeader>
                  <div className="flex justify-between items-start mb-2">
                    <span className={`text-xs font-bold px-2.5 py-1 rounded-md uppercase tracking-wider
                      ${prob.difficulty === 'Easy' ? 'bg-green-500/10 text-green-500' : 
                        prob.difficulty === 'Medium' ? 'bg-yellow-500/10 text-yellow-500' : 
                        'bg-red-500/10 text-red-500'}`}
                    >
                      {prob.difficulty}
                    </span>
                  </div>
                  <CardTitle className="text-xl">{prob.name}</CardTitle>
                </CardHeader>
                <CardContent className="flex-1 flex flex-col gap-4">
                  <div className="flex gap-2">
                    <Brain className="h-5 w-5 text-muted-foreground shrink-0" />
                    <div>
                      <span className="font-semibold text-sm">Why solve this?</span>
                      <p className="text-sm text-muted-foreground mt-1">{prob.whyToSolve}</p>
                    </div>
                  </div>
                  
                  <div className="mt-auto pt-4 space-y-3 border-t border-border">
                    <div>
                      <span className="text-xs font-semibold text-muted-foreground uppercase mb-2 block">Concepts Covered</span>
                      <div className="flex flex-wrap gap-2">
                        {prob.conceptsCovered.map((concept, i) => (
                          <span key={i} className="text-xs bg-secondary text-secondary-foreground px-2 py-1 rounded-md">
                            {concept}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
