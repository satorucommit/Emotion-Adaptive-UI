export type WebcamError =
    | 'PERMISSION_DENIED'
    | 'NO_CAMERA'
    | 'STREAM_INTERRUPTED'
    | 'UNKNOWN';

export class WebcamController {
    private stream: MediaStream | null = null;

    async startStream(videoElement: HTMLVideoElement): Promise<void> {
        try {
            this.stream = await navigator.mediaDevices.getUserMedia({
                video: {
                    width: { ideal: 640 },
                    height: { ideal: 480 },
                    facingMode: 'user',
                },
                audio: false,
            });

            videoElement.srcObject = this.stream;
            await new Promise<void>((resolve, reject) => {
                videoElement.onloadedmetadata = () => {
                    videoElement.play().then(resolve).catch(reject);
                };
                videoElement.onerror = reject;
            });

            this.stream.getVideoTracks()[0].addEventListener('ended', () => {
                throw new Error('STREAM_INTERRUPTED');
            });
        } catch (err) {
            if (err instanceof DOMException) {
                if (err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError') {
                    throw Object.assign(new Error('Camera permission denied'), { code: 'PERMISSION_DENIED' as WebcamError });
                }
                if (err.name === 'NotFoundError' || err.name === 'DevicesNotFoundError') {
                    throw Object.assign(new Error('No camera found'), { code: 'NO_CAMERA' as WebcamError });
                }
            }
            throw Object.assign(new Error('Unknown webcam error'), { code: 'UNKNOWN' as WebcamError });
        }
    }

    stopStream(): void {
        if (this.stream) {
            this.stream.getTracks().forEach((track) => track.stop());
            this.stream = null;
        }
    }

    isActive(): boolean {
        return this.stream !== null && this.stream.active;
    }
}
