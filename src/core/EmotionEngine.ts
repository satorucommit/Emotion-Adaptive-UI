import * as faceapi from 'face-api.js';

export interface Expressions {
    happy: number;
    sad: number;
    angry: number;
    fearful: number;
    surprised: number;
    disgusted: number;
    neutral: number;
}

const MODEL_URL = '/models';

let modelsLoaded = false;

export async function loadModels(
    onProgress?: (stage: number, total: number) => void
): Promise<void> {
    if (modelsLoaded) return;

    onProgress?.(0, 2);
    await faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL);
    onProgress?.(1, 2);
    await faceapi.nets.faceExpressionNet.loadFromUri(MODEL_URL);
    onProgress?.(2, 2);

    modelsLoaded = true;
}

export async function detectEmotions(
    videoElement: HTMLVideoElement
): Promise<Expressions | null> {
    if (!modelsLoaded) return null;
    if (videoElement.readyState < 2) return null;

    try {
        const result = await faceapi
            .detectSingleFace(videoElement, new faceapi.TinyFaceDetectorOptions())
            .withFaceExpressions();

        if (!result) return null;

        const e = result.expressions;
        return {
            happy: e.happy,
            sad: e.sad,
            angry: e.angry,
            fearful: e.fearful,
            surprised: e.surprised,
            disgusted: e.disgusted,
            neutral: e.neutral,
        };
    } catch {
        return null;
    }
}
