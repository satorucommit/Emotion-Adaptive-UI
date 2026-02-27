import { useRef, useCallback } from 'react';
import { WebcamController } from '../core/WebcamController';
import type { WebcamError } from '../core/WebcamController';

export function useWebcam() {
    const controllerRef = useRef(new WebcamController());

    const startStream = useCallback(
        async (
            videoEl: HTMLVideoElement
        ): Promise<{ success: boolean; errorCode?: WebcamError }> => {
            try {
                await controllerRef.current.startStream(videoEl);
                return { success: true };
            } catch (err) {
                const code = (err as { code?: WebcamError }).code ?? 'UNKNOWN';
                return { success: false, errorCode: code };
            }
        },
        []
    );

    const stopStream = useCallback(() => {
        controllerRef.current.stopStream();
    }, []);

    return { startStream, stopStream, controller: controllerRef.current };
}
