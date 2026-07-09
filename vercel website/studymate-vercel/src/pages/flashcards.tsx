import { useState } from "react";
import { Link } from "wouter";
import { useMaterials } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Check, X, RotateCcw, LayoutGrid } from "lucide-react";
import { cn } from "@/lib/utils";

export function Flashcards({ id }: { id: string }) {
  const { materials, updateFlashcard } = useMaterials();
  const material = materials.find(m => m.id === id);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [showFinished, setShowFinished] = useState(false);

  if (!material) return <div>Material not found</div>;

  const cards = material.flashcards || [];

  if (cards.length === 0) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold mb-2">No flashcards available</h2>
        <p className="text-muted-foreground mb-6">AI hasn't generated flashcards for this material yet.</p>
        <Button asChild><Link href={`/materials/${id}`}>Go Back</Link></Button>
      </div>
    );
  }

  const handleNext = (status: 'known' | 'review') => {
    updateFlashcard(id, cards[currentIndex].id, status);
    setIsFlipped(false);
    
    if (currentIndex < cards.length - 1) {
      setCurrentIndex(prev => prev + 1);
    } else {
      setShowFinished(true);
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setIsFlipped(false);
    setShowFinished(false);
  };

  const currentCard = cards[currentIndex];

  return (
    <div className="max-w-3xl mx-auto flex flex-col min-h-[calc(100vh-8rem)]">
      <div className="flex items-center justify-between mb-8">
        <Link href={`/materials/${id}`}>
          <Button variant="ghost" size="sm" className="gap-2 -ml-3">
            <ArrowLeft className="w-4 h-4" /> Exit
          </Button>
        </Link>
        <div className="text-sm font-medium text-muted-foreground bg-muted px-3 py-1 rounded-full">
          {currentIndex + 1} / {cards.length}
        </div>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center">
        {showFinished ? (
          <div className="text-center space-y-6 animate-in zoom-in duration-500">
            <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center mx-auto text-primary">
              <Check className="w-10 h-10" />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-foreground">Deck Completed!</h2>
              <p className="text-muted-foreground mt-2">You reviewed {cards.length} cards.</p>
            </div>
            <div className="flex gap-4 justify-center mt-8">
              <Button variant="outline" onClick={handleRestart} className="gap-2">
                <RotateCcw className="w-4 h-4" /> Review Again
              </Button>
              <Button asChild className="gap-2">
                <Link href={`/materials/${id}`}>
                  <LayoutGrid className="w-4 h-4" /> Back to Material
                </Link>
              </Button>
            </div>
          </div>
        ) : (
          <div className="w-full max-w-2xl">
            {/* Flashcard 3D flip container */}
            <div 
              className="relative w-full aspect-[3/2] perspective-[1000px] cursor-pointer group"
              onClick={() => setIsFlipped(!isFlipped)}
            >
              <div 
                className={cn(
                  "w-full h-full transition-transform duration-500 preserve-3d shadow-xl rounded-2xl",
                  isFlipped ? "rotate-y-180" : ""
                )}
              >
                {/* Front */}
                <div className="absolute inset-0 backface-hidden bg-card border border-primary/20 rounded-2xl p-8 md:p-12 flex flex-col items-center justify-center text-center">
                  <div className="text-xs font-bold uppercase tracking-widest text-primary mb-auto">Question</div>
                  <h3 className="text-2xl md:text-3xl font-semibold text-foreground leading-snug">
                    {currentCard.front}
                  </h3>
                  <div className="text-sm text-muted-foreground mt-auto pt-8">Click to flip</div>
                </div>
                
                {/* Back */}
                <div className="absolute inset-0 backface-hidden rotate-y-180 bg-primary text-primary-foreground rounded-2xl p-8 md:p-12 flex flex-col items-center justify-center text-center">
                  <div className="text-xs font-bold uppercase tracking-widest text-primary-foreground/70 mb-auto">Answer</div>
                  <h3 className="text-xl md:text-2xl font-medium leading-relaxed">
                    {currentCard.back}
                  </h3>
                  <div className="text-sm text-primary-foreground/70 mt-auto pt-8">Click to flip back</div>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className={cn(
              "flex justify-center gap-6 mt-12 transition-opacity duration-300",
              isFlipped ? "opacity-100" : "opacity-0 pointer-events-none"
            )}>
              <Button 
                size="lg" 
                variant="outline" 
                className="w-40 border-destructive/30 hover:bg-destructive hover:text-destructive-foreground hover:border-destructive group"
                onClick={(e) => { e.stopPropagation(); handleNext('review'); }}
              >
                <X className="w-5 h-5 mr-2 text-destructive group-hover:text-current" /> Review Again
              </Button>
              <Button 
                size="lg" 
                className="w-40 bg-primary hover:bg-primary/90 text-primary-foreground"
                onClick={(e) => { e.stopPropagation(); handleNext('known'); }}
              >
                <Check className="w-5 h-5 mr-2" /> Got it!
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
