import { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import AppLayout from '@/components/AppLayout';
import AnswerFeedbackEffects from '@/components/AnswerFeedbackEffects';
import { quizData } from '@/quiz/quizData';
import { useQuizController } from '@/quiz/useQuizController';

interface QuizScreenProps {
    onComplete: (score: number) => void;
}

export default function QuizScreen({ onComplete }: QuizScreenProps) {
    const {
        currentQuestionIndex,
        selectedAnswer,
        score,
        isAnswerLocked,
        showFeedback,
        feedbackType,
        handleAnswerSelect,
    } = useQuizController(quizData, onComplete);

    const currentQuestion = quizData[currentQuestionIndex];
    const progress = ((currentQuestionIndex + 1) / quizData.length) * 100;

    return (
        <AppLayout>
            <div className="animate-slide-up">
                <div className="mb-6">
                    <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-medium text-muted-foreground">
                            Question {currentQuestionIndex + 1} of {quizData.length}
                        </span>
                        <span className="text-sm font-medium text-primary">
                            Score: {score}/{quizData.length}
                        </span>
                    </div>
                    <Progress value={progress} className="h-2" />
                </div>

                <Card className="p-6 md:p-8 shadow-2xl border-2 border-primary/20 bg-card/95 backdrop-blur-sm">
                    <h2 className="text-2xl md:text-3xl font-bold mb-8 text-center text-foreground">
                        {currentQuestion.question}
                    </h2>

                    <div className="space-y-4">
                        {currentQuestion.options.map((option, index) => {
                            const isSelected = selectedAnswer === index;
                            const isCorrect = index === currentQuestion.correctAnswer;
                            const showCorrect = isAnswerLocked && isCorrect;
                            const showIncorrect = isAnswerLocked && isSelected && !isCorrect;

                            return (
                                <Button
                                    key={index}
                                    onClick={() => handleAnswerSelect(index)}
                                    disabled={isAnswerLocked}
                                    variant={showCorrect ? 'default' : showIncorrect ? 'destructive' : 'outline'}
                                    className={`w-full p-6 text-left text-lg justify-start transition-all duration-300 ${
                                        !isAnswerLocked && 'hover:scale-[1.02] hover:shadow-lg'
                                    } ${
                                        isSelected && !isAnswerLocked && 'ring-2 ring-primary'
                                    } ${
                                        showCorrect && 'bg-primary hover:bg-primary animate-heart-pop'
                                    }`}
                                >
                                    <span className="mr-3 font-bold">
                                        {String.fromCharCode(65 + index)}.
                                    </span>
                                    {option}
                                </Button>
                            );
                        })}
                    </div>
                </Card>
            </div>

            {showFeedback && (
                <AnswerFeedbackEffects 
                    type={feedbackType}
                    questionIndex={currentQuestionIndex}
                    selectedAnswer={selectedAnswer}
                />
            )}
        </AppLayout>
    );
}
