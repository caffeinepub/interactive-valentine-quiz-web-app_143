import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import AppLayout from '@/components/AppLayout';
import ConfettiHeartsOverlay from '@/components/ConfettiHeartsOverlay';

interface ValentinePromptScreenProps {
    onRestart: () => void;
}

export default function ValentinePromptScreen({ onRestart }: ValentinePromptScreenProps) {
    const [noClickCount, setNoClickCount] = useState(0);
    const [showFinalMessage, setShowFinalMessage] = useState(false);

    const handleNoClick = () => {
        setNoClickCount(prev => prev + 1);
    };

    const handleYesClick = () => {
        setShowFinalMessage(true);
    };

    const getPromptText = () => {
        if (noClickCount === 0) return "Will you still be my Valentine? 💘";
        if (noClickCount === 1) return "Are you sure?? 🥺";
        return "You have no escape 😌";
    };

    const yesButtonScale = 1 + (noClickCount * 0.5);
    const noButtonScale = Math.max(0.3, 1 - (noClickCount * 0.2));

    if (showFinalMessage) {
        return (
            <AppLayout>
                <div className="animate-scale-in">
                    <Card className="p-8 md:p-12 text-center shadow-2xl border-2 border-primary/20 bg-card/95 backdrop-blur-sm">
                        <h1 className="text-4xl md:text-5xl font-bold mb-6 text-primary animate-heart-pop">
                            YAY!!! You are my forever 💖🌹
                        </h1>

                        <p className="text-xl text-muted-foreground mb-8">
                            I knew you couldn't resist! 😊
                        </p>

                        <Button
                            onClick={onRestart}
                            size="lg"
                            className="text-lg px-8 py-6 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 bg-primary hover:bg-primary/90"
                        >
                            Start Over ❤️
                        </Button>
                    </Card>
                </div>
                <ConfettiHeartsOverlay />
            </AppLayout>
        );
    }

    return (
        <AppLayout>
            <div className="animate-scale-in">
                <Card className="p-8 md:p-12 text-center shadow-2xl border-2 border-primary/20 bg-card/95 backdrop-blur-sm">
                    <h2 className="text-2xl md:text-3xl font-bold mb-8 text-primary transition-all duration-300">
                        {getPromptText()}
                    </h2>

                    <div className="flex flex-col sm:flex-row gap-6 justify-center items-center min-h-[200px]">
                        <Button
                            onClick={handleYesClick}
                            size="lg"
                            style={{
                                transform: `scale(${yesButtonScale})`,
                                transition: 'transform 0.3s ease-out'
                            }}
                            className="text-lg px-8 py-6 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 bg-primary hover:bg-primary/90"
                        >
                            Yes 💖
                        </Button>

                        <Button
                            onClick={handleNoClick}
                            size="lg"
                            variant="outline"
                            style={{
                                transform: `scale(${noButtonScale})`,
                                transition: 'transform 0.3s ease-out'
                            }}
                            className="text-lg px-6 py-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
                        >
                            No 😈
                        </Button>
                    </div>

                    {noClickCount > 0 && (
                        <p className="mt-6 text-sm text-muted-foreground animate-fade-in">
                            The "Yes" button is getting bigger... 👀
                        </p>
                    )}
                </Card>
            </div>
        </AppLayout>
    );
}
