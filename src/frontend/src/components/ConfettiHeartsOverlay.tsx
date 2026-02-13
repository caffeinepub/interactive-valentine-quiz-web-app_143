import { useEffect, useState } from 'react';
import { Heart, Sparkles } from 'lucide-react';

export default function ConfettiHeartsOverlay() {
    const [show, setShow] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => setShow(false), 4000);
        return () => clearTimeout(timer);
    }, []);

    if (!show) return null;

    return (
        <div className="fixed inset-0 pointer-events-none z-50">
            {/* Hearts */}
            {[...Array(20)].map((_, i) => (
                <Heart
                    key={`heart-${i}`}
                    className="absolute text-primary fill-primary animate-confetti"
                    style={{
                        left: `${Math.random() * 100}%`,
                        top: '-50px',
                        width: `${30 + Math.random() * 40}px`,
                        height: `${30 + Math.random() * 40}px`,
                        animationDelay: `${Math.random() * 1}s`,
                        animationDuration: `${2.5 + Math.random() * 1.5}s`,
                    }}
                />
            ))}

            {/* Sparkles */}
            {[...Array(15)].map((_, i) => (
                <Sparkles
                    key={`sparkle-${i}`}
                    className="absolute text-accent animate-sparkle"
                    style={{
                        left: `${Math.random() * 100}%`,
                        top: `${Math.random() * 100}%`,
                        width: `${25 + Math.random() * 25}px`,
                        height: `${25 + Math.random() * 25}px`,
                        animationDelay: `${Math.random() * 0.5}s`,
                    }}
                />
            ))}
        </div>
    );
}
