import { useEffect, useState } from 'react';
import { Heart, Sparkles } from 'lucide-react';

interface AnswerFeedbackEffectsProps {
    type: 'correct' | 'incorrect' | 'special-q4' | 'special-q5';
    questionIndex: number;
    selectedAnswer: number | null;
}

export default function AnswerFeedbackEffects({ type, questionIndex, selectedAnswer }: AnswerFeedbackEffectsProps) {
    const [show, setShow] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => setShow(false), 2000);
        return () => clearTimeout(timer);
    }, []);

    if (!show) return null;

    const isSpecialQ4 = questionIndex === 3 && selectedAnswer === 3;
    const isSpecialQ5 = questionIndex === 4 && selectedAnswer === 3;

    return (
        <div className="fixed inset-0 pointer-events-none z-50">
            {(type === 'correct' || isSpecialQ4 || isSpecialQ5) && (
                <>
                    {/* Hearts animation */}
                    {[...Array(8)].map((_, i) => (
                        <Heart
                            key={`heart-${i}`}
                            className="absolute text-primary fill-primary animate-confetti"
                            style={{
                                left: `${Math.random() * 100}%`,
                                top: '-50px',
                                width: `${30 + Math.random() * 30}px`,
                                height: `${30 + Math.random() * 30}px`,
                                animationDelay: `${Math.random() * 0.5}s`,
                                animationDuration: `${2 + Math.random()}s`,
                            }}
                        />
                    ))}
                </>
            )}

            {(isSpecialQ4 || isSpecialQ5) && (
                <>
                    {/* Special sparkle effects */}
                    {[...Array(12)].map((_, i) => (
                        <Sparkles
                            key={`sparkle-${i}`}
                            className="absolute text-accent animate-sparkle"
                            style={{
                                left: `${Math.random() * 100}%`,
                                top: `${Math.random() * 100}%`,
                                width: `${20 + Math.random() * 20}px`,
                                height: `${20 + Math.random() * 20}px`,
                                animationDelay: `${Math.random() * 0.3}s`,
                            }}
                        />
                    ))}
                </>
            )}
        </div>
    );
}
