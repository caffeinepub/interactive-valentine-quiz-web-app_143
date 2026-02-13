import { useState } from 'react';
import { Heart, Sparkles } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import AppLayout from '@/components/AppLayout';
import CopyLinkButton from '@/components/CopyLinkButton';

interface ResultsPerfectScreenProps {
    onRestart: () => void;
}

export default function ResultsPerfectScreen({ onRestart }: ResultsPerfectScreenProps) {
    const [showBookingMessage, setShowBookingMessage] = useState(false);

    return (
        <AppLayout>
            <div className="animate-scale-in">
                <Card className="p-8 md:p-12 text-center shadow-2xl border-2 border-primary/20 bg-card/95 backdrop-blur-sm">
                    <div className="mb-6 flex justify-center">
                        <div className="animate-pulse-soft">
                            <Sparkles className="w-20 h-20 text-primary" />
                        </div>
                    </div>

                    <h1 className="text-3xl md:text-4xl font-bold mb-4 text-primary">
                        OMG 5/5!!! 😭💖
                    </h1>

                    <p className="text-xl md:text-2xl mb-8 text-foreground font-medium">
                        You are officially the BEST IN THE WORLD<br />
                        I LOVE YOUUUUUU BUJJIIIIII❤️
                    </p>

                    <div className="mb-8">
                        <img 
                            src="/assets/generated/win-meme.dim_1200x800.png" 
                            alt="Romantic celebration"
                            className="rounded-3xl shadow-xl mx-auto max-w-full h-auto"
                        />
                    </div>

                    <div className="bg-accent/20 rounded-3xl p-6 mb-6 border-2 border-accent/30">
                        <div className="text-4xl mb-3">🎟</div>
                        <h2 className="text-2xl font-bold mb-2 text-foreground">
                            You have won a DATE COUPON!
                        </h2>
                        <p className="text-muted-foreground">
                            Redeemable for: One full of love, food, cuddles & surprises.
                        </p>
                    </div>

                    {!showBookingMessage ? (
                        <Button
                            onClick={() => setShowBookingMessage(true)}
                            size="lg"
                            className="text-lg px-8 py-6 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 bg-primary hover:bg-primary/90 mb-6"
                        >
                            Redeem My Date 💌
                        </Button>
                    ) : (
                        <div className="animate-scale-in bg-primary/10 rounded-3xl p-6 mb-6 border-2 border-primary/30">
                            <p className="text-xl font-medium text-primary">
                                I will contact you shortly for booking 😉
                            </p>
                        </div>
                    )}

                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                        <CopyLinkButton />
                        <Button
                            onClick={onRestart}
                            variant="outline"
                            className="rounded-full"
                        >
                            Take Quiz Again
                        </Button>
                    </div>
                </Card>
            </div>
        </AppLayout>
    );
}
