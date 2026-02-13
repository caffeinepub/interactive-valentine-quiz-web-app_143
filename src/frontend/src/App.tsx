import { useState } from 'react';
import WelcomeScreen from './screens/WelcomeScreen';
import QuizScreen from './screens/QuizScreen';
import ResultsPerfectScreen from './screens/ResultsPerfectScreen';
import ResultsNotPerfectScreen from './screens/ResultsNotPerfectScreen';
import ValentinePromptScreen from './screens/ValentinePromptScreen';
import FloatingHeartsBackground from './components/FloatingHeartsBackground';
import MusicToggle from './components/MusicToggle';
import { useBackgroundMusic } from './hooks/useBackgroundMusic';
import { Toaster } from '@/components/ui/sonner';

type AppState = 'welcome' | 'quiz' | 'results' | 'valentine';

function App() {
    const [appState, setAppState] = useState<AppState>('welcome');
    const [score, setScore] = useState(0);
    const { initializeMusic } = useBackgroundMusic();

    const handleStartQuiz = () => {
        initializeMusic();
        setAppState('quiz');
    };

    const handleQuizComplete = (finalScore: number) => {
        setScore(finalScore);
        setAppState('results');
    };

    const handleValentinePrompt = () => {
        setAppState('valentine');
    };

    const handleRestart = () => {
        setScore(0);
        setAppState('welcome');
    };

    return (
        <div className="min-h-screen relative overflow-hidden">
            <FloatingHeartsBackground />
            
            <div className="relative z-10">
                <MusicToggle />
                
                {appState === 'welcome' && (
                    <WelcomeScreen onStart={handleStartQuiz} />
                )}
                
                {appState === 'quiz' && (
                    <QuizScreen onComplete={handleQuizComplete} />
                )}
                
                {appState === 'results' && score === 5 && (
                    <ResultsPerfectScreen onRestart={handleRestart} />
                )}
                
                {appState === 'results' && score < 5 && (
                    <ResultsNotPerfectScreen 
                        score={score}
                        onValentinePrompt={handleValentinePrompt}
                    />
                )}
                
                {appState === 'valentine' && (
                    <ValentinePromptScreen onRestart={handleRestart} />
                )}
            </div>
            
            <Toaster />
        </div>
    );
}

export default App;
