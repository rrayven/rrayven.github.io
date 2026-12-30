import type React from 'react';

export interface Completion {
    Audio: CompletionValue;
    Camera: CompletionValue;
    Drivers: CompletionValue;
    Keyboard: CompletionValue;
}

interface CompletionValue {
    state: State;
}

export const Sections = {
    Audio: 'Audio',
    Camera: 'Camera',
    Drivers: 'Drivers',
    Keyboard: 'Keyboard',
} as const;

export const States = {
    UNKNOWN: 'unknown',
    FAILED: 'failed',
    PARTIAL: 'partial',
    PASSED: 'passed',
} as const;

export type State = typeof States[keyof typeof States];
export type Section = keyof Completion;

export type SetState<T> = React.Dispatch<React.SetStateAction<T>>;
