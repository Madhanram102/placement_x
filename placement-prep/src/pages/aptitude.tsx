import { useState } from "react";
import { useGenerateAptitudeQuestion } from "@workspace/api-client-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { BrainCircuit, Loader2, CheckCircle2, XCircle } from "lucide-react";
type AptitudeTopic = "quantitative" | "logical" | "verbal";
type AptitudeDifficulty = "easy" | "medium" | "hard";

export default function Aptitude() {
  const [topic, setTopic] = useState<AptitudeTopic>("quantitative");
  const [difficulty, setDifficulty] = useState<AptitudeDifficulty>("medium");
  const [selectedOption, setSelectedOption] = useState<string>("");
  const [showAnswer, setShowAnswer] = useState(false);

  const generateMutation = useGenerateAptitudeQuestion();
  const question = generateMutation.data;

  const handleGenerate = () => {
    setSelectedOption("");
    setShowAnswer(false);
    generateMutation.mutate({ data: { topic, difficulty } });
  };

  const isCorrect = selectedOption === question?.correctAnswer;

  return (
    <div className="space-y-6 max-w-4xl mx-auto animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Aptitude Practice</h1>
          <p className="text-muted-foreground mt-2">Sharpen your quantitative, logical, and verbal skills.</p>
        </div>
        <div className="p-3 bg-primary/10 text-primary rounded-full hidden md:block">
          <BrainCircuit className="h-8 w-8" />
        </div>
      </div>

      <Card className="border-border">
        <CardHeader>
          <CardTitle>Configure Practice</CardTitle>
          <CardDescription>Select topic and difficulty to generate a new question.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 space-y-2">
            <Label htmlFor="topic">Topic</Label>
            <Select value={topic} onValueChange={(v) => setTopic(v as AptitudeTopic)}>
              <SelectTrigger id="topic">
                <SelectValue placeholder="Select topic" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="quantitative">Quantitative</SelectItem>
                <SelectItem value="logical">Logical</SelectItem>
                <SelectItem value="verbal">Verbal</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex-1 space-y-2">
            <Label htmlFor="difficulty">Difficulty</Label>
            <Select value={difficulty} onValueChange={(v) => setDifficulty(v as AptitudeDifficulty)}>
              <SelectTrigger id="difficulty">
                <SelectValue placeholder="Select difficulty" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="easy">Easy</SelectItem>
                <SelectItem value="medium">Medium</SelectItem>
                <SelectItem value="hard">Hard</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex items-end">
            <Button 
              onClick={handleGenerate} 
              disabled={generateMutation.isPending}
              className="w-full sm:w-auto"
            >
              {generateMutation.isPending ? (
                <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Generating...</>
              ) : (
                'Generate Question'
              )}
            </Button>
          </div>
        </CardContent>
      </Card>

      {generateMutation.isError && (
        <Alert variant="destructive">
          <AlertDescription>Failed to generate question. Please try again.</AlertDescription>
        </Alert>
      )}

      {question && (
        <Card className="border-border animate-in slide-in-from-bottom-4 duration-500">
          <CardHeader>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium px-2.5 py-0.5 rounded-full bg-secondary text-secondary-foreground uppercase tracking-wider">
                {question.topic}
              </span>
              <span className={`text-sm font-medium px-2.5 py-0.5 rounded-full uppercase tracking-wider
                ${question.difficulty === 'Easy' ? 'bg-green-500/20 text-green-500' : 
                  question.difficulty === 'Medium' ? 'bg-yellow-500/20 text-yellow-500' : 
                  'bg-red-500/20 text-red-500'}`}
              >
                {question.difficulty}
              </span>
            </div>
            <CardTitle className="text-xl leading-relaxed">{question.question}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <RadioGroup value={selectedOption} onValueChange={setSelectedOption} disabled={showAnswer}>
              {question.options.map((opt, idx) => (
                <div 
                  key={idx} 
                  className={`flex items-center space-x-3 p-4 rounded-lg border transition-colors
                    ${showAnswer && opt === question.correctAnswer ? 'border-green-500 bg-green-500/10' : ''}
                    ${showAnswer && selectedOption === opt && opt !== question.correctAnswer ? 'border-red-500 bg-red-500/10' : ''}
                    ${!showAnswer && selectedOption === opt ? 'border-primary bg-primary/5' : 'border-border hover:bg-secondary/50'}
                  `}
                >
                  <RadioGroupItem value={opt} id={`opt-${idx}`} />
                  <Label htmlFor={`opt-${idx}`} className="flex-1 cursor-pointer font-medium text-base">
                    {opt}
                  </Label>
                  {showAnswer && opt === question.correctAnswer && <CheckCircle2 className="h-5 w-5 text-green-500" />}
                  {showAnswer && selectedOption === opt && opt !== question.correctAnswer && <XCircle className="h-5 w-5 text-red-500" />}
                </div>
              ))}
            </RadioGroup>

            {showAnswer && (
              <div className="mt-6 p-5 bg-secondary rounded-lg border border-border">
                <h4 className="font-semibold text-lg mb-2">Explanation</h4>
                <p className="text-muted-foreground leading-relaxed">{question.explanation}</p>
              </div>
            )}
          </CardContent>
          <CardFooter>
            {!showAnswer ? (
              <Button 
                onClick={() => setShowAnswer(true)} 
                disabled={!selectedOption}
                className="w-full"
              >
                Submit Answer
              </Button>
            ) : (
              <Button onClick={handleGenerate} variant="secondary" className="w-full">
                Next Question
              </Button>
            )}
          </CardFooter>
        </Card>
      )}
    </div>
  );
}
