import { useState, useEffect } from 'react';
import { Link } from 'wouter';
import { useMaterials } from '../lib/store.js';
import { ArrowLeft, PenTool, CheckCircle2, XCircle, RefreshCcw } from 'lucide-react';

export function Exam({ id }) {
  const { materials, generateExam } = useMaterials();
  const material = materials.find(m => m.id === id);
  const [answers, setAnswers] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);

  useEffect(() => {
    if (material && material.exam.length === 0 && !isGenerating) {
      setIsGenerating(true);
      generateExam(id).then(() => setIsGenerating(false));
    }
  }, [material, id]);

  if (!material) return <div>Material not found</div>;

  if (isGenerating) {
    return (
      <div className="generating-screen">
        <PenTool size={48} color="var(--color-primary)" className="animate-bounce" />
        <h2 className="generating-title">Generating your exam...</h2>
        <p className="generating-subtitle">Our AI is reading your material and crafting customized questions to test your knowledge.</p>
      </div>
    );
  }

  const exam = material.exam;

  if (!exam || exam.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '5rem 1rem' }}>
        <h2 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '0.5rem' }}>No exam available</h2>
        <p style={{ color: 'var(--color-muted-fg)', marginBottom: '1.5rem' }}>Failed to generate exam.</p>
        <Link href={`/materials/${id}`}><button className="btn btn-primary">Go Back</button></Link>
      </div>
    );
  }

  const calculateScore = () => {
    let correct = 0;
    exam.forEach(q => { if (answers[q.id] === q.correctAnswer) correct++; });
    return Math.round((correct / exam.length) * 100);
  };

  const handleRestart = () => { setAnswers({}); setIsSubmitted(false); };

  return (
    <div className="exam-layout animate-fade-in" style={{ paddingBottom: '5rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
        <Link href={`/materials/${id}`}>
          <button className="btn btn-ghost btn-sm gap-2" style={{ marginLeft: '-0.75rem' }}>
            <ArrowLeft size={16} /> Back
          </button>
        </Link>
        <span className="exam-header-badge">Exam Mode</span>
      </div>

      <div className="exam-title-section">
        <h1 className="exam-title">Practice Exam: {material.title}</h1>
        <p className="exam-subtitle">Test your understanding. The AI will grade your answers instantly.</p>
      </div>

      {isSubmitted && (
        <div className="card card-primary exam-result-card animate-fade-in">
          <div>
            <h2 className="exam-result-title">Exam Complete</h2>
            <p className="exam-result-subtitle">You scored {calculateScore()}%</p>
          </div>
          <div className="exam-result-actions">
            <button className="btn btn-outline gap-2" onClick={handleRestart}>
              <RefreshCcw size={16} /> Retake
            </button>
            <Link href={`/materials/${id}`}><button className="btn btn-primary">Done</button></Link>
          </div>
        </div>
      )}

      <div className="exam-questions">
        {exam.map((q, index) => {
          const isCorrect = isSubmitted && answers[q.id] === q.correctAnswer;
          const isWrong = isSubmitted && answers[q.id] && answers[q.id] !== q.correctAnswer;
          return (
            <div key={q.id} className={`card question-card${isCorrect ? ' correct' : ''}${isWrong ? ' wrong' : ''}`}>
              <div className="card-content" style={{ padding: '1.5rem' }}>
                <div className="question-layout">
                  <div className="question-number">{index + 1}</div>
                  <div className="question-body">
                    <h3 className="question-text">{q.question}</h3>

                    {q.type === 'multiple-choice' && q.options && (
                      <div className="mc-options">
                        {q.options.map(opt => {
                          const isSelected = answers[q.id] === opt;
                          const showCorrect = isSubmitted && opt === q.correctAnswer;
                          const showWrong = isSubmitted && isSelected && opt !== q.correctAnswer;
                          const dim = isSubmitted && !showCorrect && !showWrong;
                          let cls = 'mc-option';
                          if (!isSubmitted && isSelected) cls += ' selected';
                          if (showCorrect) cls += ' show-correct';
                          if (showWrong) cls += ' show-wrong';
                          if (dim) cls += ' dim';
                          return (
                            <div key={opt} className={cls}
                              onClick={() => !isSubmitted && setAnswers({ ...answers, [q.id]: opt })}>
                              <span>{opt}</span>
                              {showCorrect && <CheckCircle2 size={20} color="var(--color-primary)" />}
                              {showWrong && <XCircle size={20} color="var(--color-destructive)" />}
                            </div>
                          );
                        })}
                      </div>
                    )}

                    {q.type === 'true-false' && (
                      <div className="tf-options">
                        {['True', 'False'].map(opt => {
                          const isSelected = answers[q.id] === opt;
                          const showCorrect = isSubmitted && opt === q.correctAnswer;
                          const showWrong = isSubmitted && isSelected && opt !== q.correctAnswer;
                          const dim = isSubmitted && !showCorrect && !showWrong;
                          let cls = 'tf-option';
                          if (!isSubmitted && isSelected) cls += ' selected';
                          if (showCorrect) cls += ' show-correct';
                          if (showWrong) cls += ' show-wrong';
                          if (dim) cls += ' dim';
                          return (
                            <div key={opt} className={cls}
                              onClick={() => !isSubmitted && setAnswers({ ...answers, [q.id]: opt })}>
                              {opt}
                            </div>
                          );
                        })}
                      </div>
                    )}

                    {isSubmitted && (
                      <div className="question-explanation">
                        <span className="explanation-label">Explanation:</span>
                        {q.explanation}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {!isSubmitted && (
        <div className="exam-submit">
          <button className="btn btn-primary btn-lg"
            onClick={() => setIsSubmitted(true)}
            disabled={Object.keys(answers).length < exam.length}>
            Submit Exam
          </button>
        </div>
      )}
    </div>
  );
}
