import React, { useState, useMemo, useCallback } from 'react';
import { Scores } from '../types';
import { ENNEAGRAM_TYPES, ANSWER_OPTIONS } from '../constants';

interface QuestionnaireProps {
  onComplete: (scores: Scores) => void;
  onBackToTop: () => void;
}

const Questionnaire: React.FC<QuestionnaireProps> = ({ onComplete, onBackToTop }) => {
  const [currentTypeIndex, setCurrentTypeIndex] = useState(0);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<{ [key: string]: number }>({});
  const [scores, setScores] = useState<Scores>({});
  const [isTransitioning, setIsTransitioning] = useState(false);

  const currentType = ENNEAGRAM_TYPES[currentTypeIndex];
  const currentQuestion = currentType.questions[currentQuestionIndex];

  const questionNumberInfo = useMemo(() => {
    const total = ENNEAGRAM_TYPES.reduce((sum, type) => sum + type.questions.length, 0);
    let current = 0;
    for (let i = 0; i < currentTypeIndex; i++) {
      current += ENNEAGRAM_TYPES[i].questions.length;
    }
    current += currentQuestionIndex + 1;
    return { current, total };
  }, [currentTypeIndex, currentQuestionIndex]);

  const handleAnswerSelect = useCallback((score: number) => {
    if (isTransitioning) return;

    const newAnswers = {
      ...answers,
      [`${currentTypeIndex}-${currentQuestionIndex}`]: score,
    };
    setAnswers(newAnswers);
    setIsTransitioning(true);

    const isLastQuestionInType = currentQuestionIndex === currentType.questions.length - 1;
    const isLastType = currentTypeIndex === ENNEAGRAM_TYPES.length - 1;

    setTimeout(() => {
      if (isLastQuestionInType) {
        let typeScore = 0;
        currentType.questions.forEach((_, qIndex) => {
          typeScore += newAnswers[`${currentTypeIndex}-${qIndex}`] || 0;
        });

        const updatedScores = {
          ...scores,
          [`type${currentType.id}`]: typeScore,
        };
        setScores(updatedScores);

        if (isLastType) {
          onComplete(updatedScores);
        } else {
          setCurrentTypeIndex(prev => prev + 1);
          setCurrentQuestionIndex(0);
          setIsTransitioning(false);
        }
      } else {
        setCurrentQuestionIndex(prev => prev + 1);
        setIsTransitioning(false);
      }
    }, 300);
  }, [answers, scores, currentTypeIndex, currentQuestionIndex, currentType, isTransitioning, onComplete]);

  const handleBack = useCallback(() => {
    if (isTransitioning) return;
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
    } else if (currentTypeIndex > 0) {
      const prevTypeIndex = currentTypeIndex - 1;
      const prevType = ENNEAGRAM_TYPES[prevTypeIndex];
      setCurrentTypeIndex(prevTypeIndex);
      setCurrentQuestionIndex(prevType.questions.length - 1);
    }
  }, [currentTypeIndex, currentQuestionIndex, isTransitioning]);

  const progress = (questionNumberInfo.current / questionNumberInfo.total) * 100;
  const isFirstQuestion = currentTypeIndex === 0 && currentQuestionIndex === 0;
  const selectedScore = answers[`${currentTypeIndex}-${currentQuestionIndex}`];

  return (
    <div style={{ maxWidth: 720, margin: '0 auto', padding: '32px 16px' }}>
      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: 24 }}>
        <h1 style={{ fontSize: 24, fontWeight: 'bold', background: 'linear-gradient(135deg, #7c3aed, #4f46e5)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', marginBottom: 4 }}>
          九つの大罪診断
        </h1>
        <p style={{ fontSize: 14, color: '#7c3aed', fontWeight: 600 }}>
          ～BLINK式エニアグラム診断～
        </p>
      </div>

      {/* Progress */}
      <div style={{ marginBottom: 24 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
          <span style={{ fontSize: 13, fontWeight: 600, color: '#6366f1' }}>プログレス</span>
          <span style={{ fontSize: 13, fontWeight: 600, color: '#6366f1' }}>{questionNumberInfo.current} / {questionNumberInfo.total}</span>
        </div>
        <div style={{ width: '100%', background: '#e2e8f0', borderRadius: 99, height: 10 }}>
          <div style={{
            width: `${progress}%`,
            background: 'linear-gradient(90deg, #7c3aed, #6366f1)',
            height: 10,
            borderRadius: 99,
            transition: 'width 0.5s ease',
          }} />
        </div>
      </div>

      {/* Question card */}
      <div style={{
        background: 'white',
        borderRadius: 16,
        padding: 28,
        boxShadow: '0 4px 24px rgba(99,102,241,0.1)',
        border: '1px solid #e2e8f0',
        marginBottom: 24,
        minHeight: 280,
      }}>
        <p style={{ fontSize: 16, fontWeight: 600, color: '#1e293b', lineHeight: 1.8, marginBottom: 24 }}>
          Q{questionNumberInfo.current}: {currentQuestion}
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 12 }}>
          {ANSWER_OPTIONS.map((option) => {
            const isSelected = selectedScore === option.score;
            return (
              <button
                key={option.score}
                onClick={() => handleAnswerSelect(option.score)}
                disabled={isTransitioning}
                style={{
                  padding: '12px 16px',
                  textAlign: 'left',
                  borderRadius: 10,
                  border: isSelected ? '2px solid #4f46e5' : '2px solid #e2e8f0',
                  background: isSelected ? '#4f46e5' : 'white',
                  color: isSelected ? 'white' : '#334155',
                  cursor: isTransitioning ? 'wait' : 'pointer',
                  transition: 'all 0.2s',
                  transform: isSelected ? 'translateY(-2px)' : 'none',
                  boxShadow: isSelected ? '0 4px 12px rgba(79,70,229,0.3)' : 'none',
                  opacity: isTransitioning && !isSelected ? 0.75 : 1,
                }}
              >
                <span style={{ fontWeight: 'bold', display: 'block' }}>{option.text}</span>
                <span style={{ fontSize: 12, opacity: 0.8 }}>{option.description}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Navigation */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
        <div style={{ display: 'flex', gap: 8 }}>
          <button
            onClick={onBackToTop}
            style={{
              background: '#f1f5f9',
              color: '#475569',
              border: 'none',
              borderRadius: 50,
              fontWeight: 600,
              fontSize: 14,
              cursor: 'pointer',
              padding: '8px 16px',
              transition: 'background 0.2s',
            }}
            onMouseEnter={e => (e.currentTarget.style.background = '#e2e8f0')}
            onMouseLeave={e => (e.currentTarget.style.background = '#f1f5f9')}
          >
            TOPへ戻る
          </button>
          <button
            onClick={handleBack}
            disabled={isFirstQuestion || isTransitioning}
            style={{
              background: isFirstQuestion ? '#f1f5f9' : '#6366f1',
              color: isFirstQuestion ? '#cbd5e1' : 'white',
              border: 'none',
              borderRadius: 50,
              fontWeight: 600,
              fontSize: 14,
              cursor: isFirstQuestion ? 'not-allowed' : 'pointer',
              padding: '8px 20px',
              transition: 'background 0.2s',
            }}
          >
            ← 1つ前に戻る
          </button>
        </div>
        <span style={{ fontSize: 12, color: '#94a3b8' }}>
          タイプ {currentTypeIndex + 1}/9
        </span>
      </div>
    </div>
  );
};

export default Questionnaire;
