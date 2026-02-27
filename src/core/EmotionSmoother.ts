import type { Expressions } from './EmotionEngine';

const BUFFER_SIZE = 5;

export class EmotionSmoother {
    private buffer: Expressions[] = [];

    smooth(raw: Expressions): Expressions {
        this.buffer.push(raw);
        if (this.buffer.length > BUFFER_SIZE) {
            this.buffer.shift();
        }

        const keys = Object.keys(raw) as (keyof Expressions)[];
        const averaged = {} as Expressions;

        for (const key of keys) {
            const sum = this.buffer.reduce((acc, frame) => acc + frame[key], 0);
            averaged[key] = sum / this.buffer.length;
        }

        return averaged;
    }

    getDominantEmotion(expressions: Expressions): string {
        let maxEmotion = 'neutral';
        let maxVal = 0;
        for (const [key, val] of Object.entries(expressions)) {
            if (val > maxVal) {
                maxVal = val;
                maxEmotion = key;
            }
        }
        return maxEmotion;
    }

    reset(): void {
        this.buffer = [];
    }
}
