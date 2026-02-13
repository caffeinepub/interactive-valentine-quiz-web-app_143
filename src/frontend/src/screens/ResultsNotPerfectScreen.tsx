import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import AppLayout from '@/components/AppLayout';
import CopyLinkButton from '@/components/CopyLinkButton';

interface ResultsNotPerfectScreenProps {
    score: number;
    onValentinePrompt: () => void;
}

export default function ResultsNotPerfectScreen({ score, onValentinePrompt }: ResultsNotPerfectScreenProps) {
    return (
        <AppLayout>
            <div className="animate-scale-in">
                <Card className="p-8 md:p-12 text-center shadow-2xl border-2 border-primary/20 bg-card/95 backdrop-blur-sm">
                    <h1 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
                        Hmm… not perfect 👀
                    </h1>

                    <p className="text-xl mb-2 text-muted-foreground">
                        You scored {score} out of 5
                    </p>

                    <p className="text-lg mb-8 text-muted-foreground">
                        You need to do better… but I still love you.
                    </p>

                    <div className="mb-8">
                        <img 
                            src="/assets/generated/tease-meme.dim_1200x800.png" 
                            alt="Cute teasing"
                            className="rounded-3xl shadow-xl mx-auto max-w-full h-auto"
                        />
                    </div>

                    <div className="bg-accent/20 rounded-3xl p-8 mb-6 border-2 border-accent/30">
                        <h2 className="text-2xl md:text-3xl font-bold mb-6 text-primary">
                            Will you still be my Valentine? 💘
                        </h2>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Button
                                onClick={onValentinePrompt}
                                size="lg"
                                className="text-lg px-8 py-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 bg-primary hover:bg-primary/90"
                            >
                                Yes 💖
                            </Button>
                            <Button
                                onClick={onValentinePrompt}
                                size="lg"
                                variant="outline"
                                className="text-lg px-8 py-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
                            >
                                No 😈
                            </Button>
                        </div>
                    </div>

                    <div className="mt-6">
                        <CopyLinkButton />
                    </div>
                </Card>
            </div>
        </AppLayout>
    );
}
