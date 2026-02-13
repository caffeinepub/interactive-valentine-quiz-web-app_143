import { useState, useEffect } from 'react';
import { QuizQuestion } from './quizData';

export function useQuizController(
    questions: QuizQuestion[],
    onComplete: (score: number) => void
) {
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
    const [score, setScore] = useState(0);
    const [isAnswerLocked, setIsAnswerLocked] = useState(false);
    const [showFeedback, setShowFeedback] = useState(false);
    const [feedbackType, setFeedbackType] = useState<'correct' | 'incorrect' | 'special-q4' | 'special-q5'>('correct');

    const handleAnswerSelect = (answerIndex: number) => {
        if (isAnswerLocked) return;

        setSelectedAnswer(answerIndex);
        setIsAnswerLocked(true);

        const currentQuestion = questions[currentQuestionIndex];
        const isCorrect = answerIndex === currentQuestion.correctAnswer;

        if (isCorrect) {
            setScore(prev => prev + 1);
            
            // Check for special animations
            if (currentQuestionIndex === 3 && answerIndex === 3) {
                setFeedbackType('special-q4');
            } else if (currentQuestionIndex === 4 && answerIndex === 3) {
                setFeedbackType('special-q5');
            } else {
                setFeedbackType('correct');
            }
            
            setShowFeedback(true);
        } else {
            setFeedbackType('incorrect');
        }

        // Move to next question or complete quiz after delay
        setTimeout(() => {
            setShowFeedback(false);
            
            if (currentQuestionIndex < questions.length - 1) {
                setCurrentQuestionIndex(prev => prev + 1);
                setSelectedAnswer(null);
                setIsAnswerLocked(false);
            } else {
                // Quiz complete
                const finalScore = isCorrect ? score + 1 : score;
                onComplete(finalScore);
            }
        }, 1500);
    };

    return {
        currentQuestionIndex,
        selectedAnswer,
        score,
        isAnswerLocked,
        showFeedback,
        feedbackType,
        handleAnswerSelect,
    };
}
