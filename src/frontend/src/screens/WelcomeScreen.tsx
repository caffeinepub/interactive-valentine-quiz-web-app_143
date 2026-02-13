import { Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import AppLayout from '@/components/AppLayout';
import CopyLinkButton from '@/components/CopyLinkButton';

interface WelcomeScreenProps {
    onStart: () => void;
}

export default function WelcomeScreen({ onStart }: WelcomeScreenProps) {
    return (
        <AppLayout>
            <div className="animate-fade-in">
                <Card className="p-8 md:p-12 text-center shadow-2xl border-2 border-primary/20 bg-card/95 backdrop-blur-sm">
                    <div className="mb-6 flex justify-center">
                        <div className="animate-pulse-soft">
                            <Heart className="w-20 h-20 text-primary fill-primary" />
                        </div>
                    </div>
                    
                    <h1 className="text-4xl md:text-5xl font-bold mb-4 text-primary">
                        How well do you know about me ?
                    </h1>
                    
                    <p className="text-lg md:text-xl text-muted-foreground mb-8">
                        A tiny test made with love just for you
                    </p>
                    
                    <Button 
                        onClick={onStart}
                        size="lg"
                        className="text-lg px-8 py-6 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 bg-primary hover:bg-primary/90"
                    >
                        Start the Love Test →
                    </Button>
                    
                    <div className="mt-8">
                        <CopyLinkButton />
                    </div>
                </Card>
            </div>
        </AppLayout>
    );
}
