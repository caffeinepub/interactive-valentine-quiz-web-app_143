import { Volume2, VolumeX } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useBackgroundMusic } from '@/hooks/useBackgroundMusic';

export default function MusicToggle() {
    const { isMuted, toggleMute } = useBackgroundMusic();

    return (
        <div className="fixed top-4 right-4 z-50">
            <Button
                onClick={toggleMute}
                size="icon"
                variant="outline"
                className="rounded-full shadow-lg bg-card/95 backdrop-blur-sm hover:scale-110 transition-transform"
            >
                {isMuted ? (
                    <VolumeX className="h-5 w-5" />
                ) : (
                    <Volume2 className="h-5 w-5" />
                )}
            </Button>
        </div>
    );
}
