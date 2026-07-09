import { useState, useEffect } from "react";
import { Link } from "wouter";
import { useMaterials } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, PenTool, CheckCircle2, XCircle, RefreshCcw } from "lucide-react";
import { cn } from "@/lib/utils";

export function Exam({ id }: { id: string }) {
  const { materials, generateExam } = useMaterials();
  const material = materials.find(m => m.id === id);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);

  useEffect(() => {
    if (material && material.exam.length === 0 && !isGenerating) {
      setIsGenerating(true);
      generateExam(id).then(() => setIsGenerating(false));
    }
  }, [material, id, generateExam, isGenerating]);

  if (!material) return <div>Material not found</div>;

  if (isGenerating) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-6">
        <PenTool className="w-12 h-12 text-primary animate-bounce" />
        <h2 className="text-2xl font-bold">Generating your exam...</h2>
        <p className="text-muted-foreground max-w-md">Our AI is reading your material and crafting customized questions to test your knowledge.</p>
      </div>
    );
  }

  const exam = material.exam;

  if (!exam || exam.length === 0) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold mb-2">No exam available</h2>
        <p className="text-muted-foreground mb-6">Failed to generate exam.</p>
        <Button asChild><Link href={`/materials/${id}`}>Go Back</Link></Button>
      </div>
    );
  }

  const calculateScore = () => {
    let correct = 0;
    exam.forEach(q => {
      if (answers[q.id] === q.correctAnswer) correct++;
    });
    return Math.round((correct / exam.length) * 100);
  };

  const handleRestart = () => {
    setAnswers({});
    setIsSubmitted(false);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8 animate-in fade-in duration-500 pb-20">
      <div className="flex items-center justify-between">
        <Link href={`/materials/${id}`}>
          <Button variant="ghost" size="sm" className="gap-2 -ml-3">
            <ArrowLeft className="w-4 h-4" /> Back
          </Button>
        </Link>
        <div className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-bold">
          Exam Mode
        </div>
      </div>

      <div className="mb-8 border-b pb-6">
        <h1 className="text-3xl font-bold text-foreground mb-2">Practice Exam: {material.title}</h1>
        <p className="text-muted-foreground">Test your understanding. The AI will grade your answers instantly.</p>
      </div>

      {isSubmitted && (
        <Card className="bg-primary/5 border-primary/20 mb-8 animate-in slide-in-from-top-4">
          <CardContent className="p-6 flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-foreground">Exam Complete</h2>
              <p className="text-muted-foreground">You scored {calculateScore()}%</p>
            </div>
            <div className="flex gap-4">
              <Button variant="outline" onClick={handleRestart} className="gap-2 bg-background">
                <RefreshCcw className="w-4 h-4" /> Retake
              </Button>
              <Button asChild>
                <Link href={`/materials/${id}`}>Done</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="space-y-8">
        {exam.map((q, index) => {
          const isCorrect = isSubmitted && answers[q.id] === q.correctAnswer;
          const isWrong = isSubmitted && answers[q.id] && answers[q.id] !== q.correctAnswer;
          
          return (
            <Card key={q.id} className={cn(
              "transition-colors",
              isCorrect && "border-primary/50 bg-primary/5 dark:bg-primary/10",
              isWrong && "border-destructive/50 bg-destructive/5"
            )}>
              <CardContent className="p-6">
                <div className="flex gap-4">
                  <div className="w-8 h-8 shrink-0 rounded-full bg-muted flex items-center justify-center font-bold text-sm">
                    {index + 1}
                  </div>
                  <div className="flex-1 space-y-4">
                    <h3 className="text-lg font-semibold text-foreground">{q.question}</h3>
                    
                    {q.type === 'multiple-choice' && q.options && (
                      <div className="space-y-2">
                        {q.options.map(opt => {
                          const isSelected = answers[q.id] === opt;
                          const showCorrect = isSubmitted && opt === q.correctAnswer;
                          const showWrong = isSubmitted && isSelected && opt !== q.correctAnswer;
                          
                          return (
                            <div 
                              key={opt}
                              onClick={() => !isSubmitted && setAnswers({...answers, [q.id]: opt})}
                              className={cn(
                                "p-3 rounded-lg border text-sm flex items-center justify-between cursor-pointer transition-colors",
                                !isSubmitted && isSelected && "border-primary bg-primary/5 text-primary font-medium",
                                !isSubmitted && !isSelected && "hover:border-primary/40",
                                isSubmitted && !showCorrect && !showWrong && "opacity-50 cursor-default border-border",
                                showCorrect && "border-primary bg-primary/10 text-primary font-medium",
                                showWrong && "border-destructive bg-destructive/10 text-destructive font-medium"
                              )}
                            >
                              {opt}
                              {showCorrect && <CheckCircle2 className="w-5 h-5 text-primary" />}
                              {showWrong && <XCircle className="w-5 h-5 text-destructive" />}
                            </div>
                          );
                        })}
                      </div>
                    )}

                    {q.type === 'true-false' && (
                      <div className="flex gap-4">
                        {['True', 'False'].map(opt => {
                          const isSelected = answers[q.id] === opt;
                          const showCorrect = isSubmitted && opt === q.correctAnswer;
                          const showWrong = isSubmitted && isSelected && opt !== q.correctAnswer;
                          
                          return (
                            <div 
                              key={opt}
                              onClick={() => !isSubmitted && setAnswers({...answers, [q.id]: opt})}
                              className={cn(
                                "px-6 py-3 rounded-lg border text-center flex-1 cursor-pointer transition-colors font-medium",
                                !isSubmitted && isSelected && "border-primary bg-primary text-primary-foreground",
                                !isSubmitted && !isSelected && "hover:border-primary/40",
                                isSubmitted && !showCorrect && !showWrong && "opacity-50 cursor-default",
                                showCorrect && "border-primary bg-primary text-primary-foreground",
                                showWrong && "border-destructive bg-destructive text-white"
                              )}
                            >
                              {opt}
                            </div>
                          );
                        })}
                      </div>
                    )}

                    {isSubmitted && (
                      <div className="mt-4 p-4 bg-muted/50 rounded-lg text-sm text-foreground animate-in fade-in">
                        <span className="font-bold text-primary block mb-1">Explanation:</span>
                        {q.explanation}
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {!isSubmitted && (
        <div className="flex justify-end pt-4">
          <Button 
            size="lg" 
            onClick={() => setIsSubmitted(true)}
            disabled={Object.keys(answers).length < exam.length}
          >
            Submit Exam
          </Button>
        </div>
      )}
    </div>
  );
}
