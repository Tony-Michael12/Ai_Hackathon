import { useState } from 'react';
import { Link } from 'wouter';
import { useMaterials } from '../lib/store.js';
import { ArrowLeft, Check, X, RotateCcw, LayoutGrid } from 'lucide-react';

export function Flashcards({ id }) {
  const { materials, updateFlashcard } = useMaterials();
  const material = materials.find(m => m.id === id);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [showFinished, setShowFinished] = useState(false);

  if (!material) return <div>Material not found</div>;

  const cards = material.flashcards || [];

  if (cards.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '5rem 1rem' }}>
        <h2 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '0.5rem' }}>No flashcards available</h2>
        <p style={{ color: 'var(--color-muted-fg)', marginBottom: '1.5rem' }}>AI hasn't generated flashcards for this material yet.</p>
        <Link href={`/materials/${id}`}>
          <button className="btn btn-primary">Go Back</button>
        </Link>
      </div>
    );
  }

  const handleNext = (status) => {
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
    <div className="flashcard-layout">
      <div className="flashcard-topbar">
        <Link href={`/materials/${id}`}>
          <button className="btn btn-ghost btn-sm gap-2" style={{ marginLeft: '-0.75rem' }}>
            <ArrowLeft size={16} /> Exit
          </button>
        </Link>
        <div className="flashcard-counter">{currentIndex + 1} / {cards.length}</div>
      </div>

      <div className="flashcard-area">
        {showFinished ? (
          <div className="finished-screen">
            <div className="finished-icon">
              <Check size={40} />
            </div>
            <div>
              <h2 style={{ fontSize: '1.875rem', fontWeight: 800 }}>Deck Completed!</h2>
              <p style={{ color: 'var(--color-muted-fg)', marginTop: '0.5rem' }}>You reviewed {cards.length} cards.</p>
            </div>
            <div className="finished-actions">
              <button className="btn btn-outline gap-2" onClick={handleRestart}>
                <RotateCcw size={16} /> Review Again
              </button>
              <Link href={`/materials/${id}`}>
                <button className="btn btn-primary gap-2">
                  <LayoutGrid size={16} /> Back to Material
                </button>
              </Link>
            </div>
          </div>
        ) : (
          <div style={{ width: '100%', maxWidth: '40rem' }}>
            <div className="flashcard-scene" onClick={() => setIsFlipped(!isFlipped)}>
              <div className={`flashcard-inner${isFlipped ? ' flipped' : ''}`}>
                {/* Front */}
                <div className="flashcard-face flashcard-front">
                  <div className="flashcard-label">Question</div>
                  <h3 className="flashcard-question">{currentCard.front}</h3>
                  <div className="flashcard-hint">Click to flip</div>
                </div>
                {/* Back */}
                <div className="flashcard-face flashcard-back">
                  <div className="flashcard-label">Answer</div>
                  <h3 className="flashcard-answer">{currentCard.back}</h3>
                  <div className="flashcard-hint">Click to flip back</div>
                </div>
              </div>
            </div>

            <div className={`flashcard-actions${isFlipped ? '' : ' hidden'}`}>
              <button
                className="btn btn-lg btn-wrong gap-2"
                onClick={e => { e.stopPropagation(); handleNext('review'); }}
              >
                <X size={20} className="btn-wrong-icon" /> Review Again
              </button>
              <button
                className="btn btn-primary btn-lg gap-2"
                onClick={e => { e.stopPropagation(); handleNext('known'); }}
              >
                <Check size={20} /> Got it!
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
