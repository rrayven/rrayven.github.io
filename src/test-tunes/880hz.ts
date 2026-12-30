import type { TestTune } from '../audio/with-mic/auto/runTest';

const Tone880Hz: TestTune = {
    transitionMs: 20,
    track1: [
        {
            frequency: 440,
            durationMs: 2000,
            panning: 0,
            volume: 1,
        },
    ],
} as const;

export default Tone880Hz;
