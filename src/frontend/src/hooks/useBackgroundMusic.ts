import { useState, useEffect, useRef } from 'react';

let globalAudio: HTMLAudioElement | null = null;
let globalIsMuted = false;
let globalIsInitialized = false;

export function useBackgroundMusic() {
    const [isMuted, setIsMuted] = useState(globalIsMuted);
    const [isInitialized, setIsInitialized] = useState(globalIsInitialized);
    const audioRef = useRef<HTMLAudioElement | null>(globalAudio);

    useEffect(() => {
        if (!audioRef.current) {
            audioRef.current = new Audio('/assets/audio/gentle-love.mp3');
            audioRef.current.loop = true;
            audioRef.current.volume = 0.3;
            globalAudio = audioRef.current;
        }

        return () => {
            // Don't cleanup on unmount to keep music playing across screens
        };
    }, []);

    const initializeMusic = () => {
        if (!isInitialized && audioRef.current) {
            audioRef.current.play().catch(error => {
                console.log('Autoplay prevented, will start on user interaction:', error);
            });
            setIsInitialized(true);
            globalIsInitialized = true;
        }
    };

    const toggleMute = () => {
        if (audioRef.current) {
            if (isMuted) {
                audioRef.current.play().catch(console.error);
                audioRef.current.muted = false;
            } else {
                audioRef.current.muted = true;
            }
            const newMutedState = !isMuted;
            setIsMuted(newMutedState);
            globalIsMuted = newMutedState;
        }
    };

    return {
        isMuted,
        toggleMute,
        initializeMusic,
    };
}
