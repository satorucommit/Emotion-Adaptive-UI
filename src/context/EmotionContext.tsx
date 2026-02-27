import React, {
    createContext,
    useContext,
    useEffect,
    useRef,
    useState,
    useCallback,
} from 'react';
import type { Expressions } from '../core/EmotionEngine';
import { detectEmotions } from '../core/EmotionEngine';
import { EmotionSmoother } from '../core/EmotionSmoother';
import { WebcamController } from '../core/WebcamController';
import type { ThemeConfig } from '../themes/types';
import { getTheme } from '../themes/themeMap';
import { neutralTheme } from '../themes/neutral.theme';

export interface EmotionContextValue {
    dominantEmotion: string;
    scores: Expressions;
    theme: ThemeConfig;
    isDetecting: boolean;
    error: string | null;
    noFaceTimer: number;
    webcamController: WebcamController;
    startDetection: (videoEl: HTMLVideoElement) => void;
    stopDetection: () => void;
}

const defaultScores: Expressions = {
    happy: 0,
    sad: 0,
    angry: 0,
    fearful: 0,
    surprised: 0,
    disgusted: 0,
    neutral: 1,
};

const EmotionContext = createContext<EmotionContextValue | null>(null);

export function useEmotionContext(): EmotionContextValue {
    const ctx = useContext(EmotionContext);
    if (!ctx) throw new Error('useEmotionContext must be used inside EmotionProvider');
    return ctx;
}

interface EmotionProviderProps {
    children: React.ReactNode;
    inferenceRateMs?: number;
}

export function EmotionProvider({ children, inferenceRateMs = 400 }: EmotionProviderProps) {
    const [dominantEmotion, setDominantEmotion] = useState<string>('neutral');
    const [scores, setScores] = useState<Expressions>(defaultScores);
    const [theme, setTheme] = useState<ThemeConfig>(neutralTheme);
    const [isDetecting, setIsDetecting] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [noFaceTimer, setNoFaceTimer] = useState(0);

    const smootherRef = useRef(new EmotionSmoother());
    const webcamControllerRef = useRef(new WebcamController());
    const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
    const videoRef = useRef<HTMLVideoElement | null>(null);
    const noFaceCountRef = useRef(0);
    // Each tick is inferenceRateMs. 5s = 5000/inferenceRateMs ticks
    const noFaceThreshold = Math.ceil(5000 / inferenceRateMs);

    const stopDetection = useCallback(() => {
        if (intervalRef.current) {
            clearInterval(intervalRef.current);
            intervalRef.current = null;
        }
        webcamControllerRef.current.stopStream();
        setIsDetecting(false);
        noFaceCountRef.current = 0;
        setNoFaceTimer(0);
        smootherRef.current.reset();
    }, []);

    const startDetection = useCallback(
        (videoEl: HTMLVideoElement) => {
            videoRef.current = videoEl;

            const loop = async () => {
                if (!videoRef.current) return;
                try {
                    const raw = await detectEmotions(videoRef.current);
                    if (raw) {
                        noFaceCountRef.current = 0;
                        setNoFaceTimer(0);
                        const smoothed = smootherRef.current.smooth(raw);
                        const dominant = smootherRef.current.getDominantEmotion(smoothed);
                        setScores(smoothed);
                        setDominantEmotion(dominant);
                        setTheme(getTheme(dominant));
                    } else {
                        noFaceCountRef.current += 1;
                        setNoFaceTimer(noFaceCountRef.current);
                        if (noFaceCountRef.current >= noFaceThreshold) {
                            setDominantEmotion('neutral');
                            setTheme(neutralTheme);
                            setScores(defaultScores);
                            smootherRef.current.reset();
                        }
                    }
                } catch (e) {
                    console.warn('Detection error:', e);
                }
            };

            intervalRef.current = setInterval(loop, inferenceRateMs);
            setIsDetecting(true);
            setError(null);
        },
        [inferenceRateMs, noFaceThreshold]
    );

    // Force emotion override
    const forceEmotion = useCallback((emotion: string) => {
        setDominantEmotion(emotion);
        setTheme(getTheme(emotion));
    }, []);

    useEffect(() => {
        return () => {
            stopDetection();
        };
    }, [stopDetection]);

    const value: EmotionContextValue & { forceEmotion: (e: string) => void } = {
        dominantEmotion,
        scores,
        theme,
        isDetecting,
        error,
        noFaceTimer,
        webcamController: webcamControllerRef.current,
        startDetection,
        stopDetection,
        forceEmotion,
    };

    return (
        <EmotionContext.Provider value={value as unknown as EmotionContextValue}>
            {children}
        </EmotionContext.Provider>
    );
}

// Extended context with forceEmotion exposed
export const EmotionContextFull = EmotionContext;
