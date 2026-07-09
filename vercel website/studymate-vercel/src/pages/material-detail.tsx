import { useState } from "react";
import { Link, useLocation } from "wouter";
import { useMaterials } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, Sparkles, BookOpen, PenTool, LayoutGrid, RotateCw, Loader2, MessageSquare } from "lucide-react";
import logo from "@/assets/logo.png";

export function MaterialDetail({ id }: { id: string }) {
  const { materials } = useMaterials();
  const material = materials.find(m => m.id === id);
  const [isRegenerating, setIsRegenerating] = useState(false);
  const [explanation, setExplanation] = useState("");
  const [isExplaining, setIsExplaining] = useState(false);

  if (!material) {
    return <div className="p-8 text-center text-muted-foreground">Material not found.</div>;
  }

  const handleRegenerate = async () => {
    setIsRegenerating(true);
    await new Promise(r => setTimeout(r, 1500));
    setIsRegenerating(false);
  };

  const handleExplain = async () => {
    setIsExplaining(true);
    setExplanation("");
    await new Promise(r => setTimeout(r, 1500));
    setExplanation("Sure! Cellular respiration is like a power plant for cells. It takes fuel (glucose from food) and oxygen, and turns them into usable energy (ATP). Without it, our cells wouldn't have the energy to function, move, or grow. The process has three main stages, each extracting a bit more energy along the way.");
    setIsExplaining(false);
  };

  // Very basic markdown bold renderer for mock summaries
  const renderSummary = (text: string) => {
    const parts = text.split(/(\*\*.*?\*\*)/g);
    return parts.map((part, i) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return <strong key={i} className="text-primary font-bold bg-primary/5 px-1 rounded">{part.slice(2, -2)}</strong>;
      }
      return part;
    });
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500 max-w-4xl mx-auto">
      <Link href="/materials">
        <Button variant="ghost" size="sm" className="gap-2 -ml-3 text-muted-foreground hover:text-foreground">
          <ArrowLeft className="w-4 h-4" />
          Back to Materials
        </Button>
      </Link>

      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b">
        <div>
          <div className="px-2 py-1 bg-secondary/50 text-secondary-foreground text-xs font-medium rounded w-fit mb-3">
            {material.subject}
          </div>
          <h1 className="text-3xl font-bold text-foreground">{material.title}</h1>
          <p className="text-muted-foreground mt-2 text-sm">
            Uploaded {new Date(material.uploadedAt).toLocaleDateString()}
          </p>
        </div>
        
        <div className="flex flex-wrap gap-3">
          <Button asChild variant="outline" className="gap-2 bg-background">
            <Link href={`/materials/${material.id}/flashcards`}>
              <LayoutGrid className="w-4 h-4 text-primary" />
              Flashcards
            </Link>
          </Button>
          <Button asChild className="gap-2">
            <Link href={`/materials/${material.id}/exam`}>
              <PenTool className="w-4 h-4" />
              Take Exam
            </Link>
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pt-2">
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-primary" />
              AI Summary
            </h2>
            <Button variant="ghost" size="sm" onClick={handleRegenerate} disabled={isRegenerating} className="text-muted-foreground">
              <RotateCw className={`w-4 h-4 mr-2 ${isRegenerating ? 'animate-spin' : ''}`} />
              Regenerate
            </Button>
          </div>

          <Card className="border-primary/10 shadow-md bg-gradient-to-b from-background to-primary/5">
            <CardContent className="p-6 md:p-8 text-lg leading-relaxed text-foreground">
              {isRegenerating ? (
                <div className="flex flex-col items-center justify-center py-12 text-muted-foreground space-y-4">
                  <div className="relative">
                    <div className="absolute inset-0 bg-primary/20 blur-xl rounded-full"></div>
                    <img src={logo} alt="Bot" className="w-12 h-12 animate-pulse relative" />
                  </div>
                  <p>Analyzing text and rewriting summary...</p>
                </div>
              ) : (
                <div className="prose prose-purple prose-lg max-w-none">
                  {renderSummary(material.summary)}
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="border-border shadow-sm">
            <CardContent className="p-6 space-y-4">
              <div className="flex items-center gap-3 font-semibold text-lg text-foreground mb-2">
                <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                  <img src={logo} alt="Tutor" className="w-5 h-5" />
                </div>
                Ask Tutor Bot
              </div>
              <p className="text-sm text-muted-foreground">Confused about a concept? Ask me to explain it differently.</p>
              
              <Button 
                variant="secondary" 
                className="w-full gap-2" 
                onClick={handleExplain}
                disabled={isExplaining}
              >
                {isExplaining ? <Loader2 className="w-4 h-4 animate-spin" /> : <MessageSquare className="w-4 h-4" />}
                Explain this topic
              </Button>

              {explanation && (
                <div className="mt-4 p-4 bg-primary/10 rounded-xl text-sm leading-relaxed text-foreground animate-in fade-in slide-in-from-top-2">
                  <p>{explanation}</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
