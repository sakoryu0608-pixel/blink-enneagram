import { useState } from 'react';
import { AppState, Scores } from './types';
import Introduction from './components/Introduction';
import Questionnaire from './components/Questionnaire';
import Results from './components/Results';

export default function App() {
  const [appState, setAppState] = useState<AppState>(AppState.Introduction);
  const [scores, setScores] = useState<Scores>({});

  const handleStart = () => setAppState(AppState.Questionnaire);

  const handleComplete = (finalScores: Scores) => {
    setScores(finalScores);
    setAppState(AppState.Results);
  };

  const handleRestart = () => {
    setScores({});
    setAppState(AppState.Introduction);
  };

  return (
    <div style={{ minHeight: '100vh', background: '#f8f9ff' }}>
      {appState === AppState.Introduction && (
        <Introduction onStart={handleStart} />
      )}
      {appState === AppState.Questionnaire && (
        <Questionnaire onComplete={handleComplete} />
      )}
      {appState === AppState.Results && (
        <Results scores={scores} onRestart={handleRestart} />
      )}
    </div>
  );
}
