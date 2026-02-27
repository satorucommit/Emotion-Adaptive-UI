import { useEmotionContext } from '../context/EmotionContext';

export function useEmotion() {
    const { dominantEmotion, scores, isDetecting, error, noFaceTimer } =
        useEmotionContext();
    return { dominantEmotion, scores, isDetecting, error, noFaceTimer };
}
