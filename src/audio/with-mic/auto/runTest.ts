// TODO add support for when not all devices are present

import type { SetState } from '../../../appConstants';
import type { Selections } from '../SelectDevices';
import type { Results } from './Auto';

// TODO consider some testing here to validate TuneSchedules eg.
// test whether tones too close together at the same time cause
// issues with detection, ensure frequencies are within a
// certain range, make sure tones last long enough, etc. etc.
export default function runTest (selections: Selections, stream: MediaStream, setResults: SetState<Results | null>): void {
    void [selections, stream, setResults];

    // TODO select speaker
    const audioContext = new AudioContext();
    const oscillator = new OscillatorNode(audioContext, {});

    void oscillator;
};


export interface TestTune {
    transitionMs: number;
    track1: Composition;
    track2?: Composition;
}

type Composition = Beat[];

interface Note {
    frequency: number;
    durationMs: number;
    /**
     * 1 is full volume, 0 is silent, default 1
     */
    volume?: number;
    /**
     * -1 is left, 1 is right, default 0
     */
    panning?: number;
}

interface Rest {
    durationMs: number;
}

type Beat = Note | Rest;
