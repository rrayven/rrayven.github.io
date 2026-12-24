import type { CommonParams } from '../App';

export const DeviceTypes = {
    SPEAKER: 'speaker',
    MICROPHONE: 'microphone',
} as const;

export const InterfaceTypes = {
    LAPTOP: 'laptop',
    HEADSET: 'headset',
} as const;

export const SelectorClasses = {
    Laptop: {
        SPEAKERS: 'Laptop Speakers',
        MICROPHONE: 'Laptop Microphone',
    },
    Headset: {
        SPEAKERS: 'Headset Speakers',
        MICROPHONE: 'Headset Microphone',
    },
} as const;

export type DeviceType = (typeof DeviceTypes)[keyof typeof DeviceTypes];
export type InterfaceType = (typeof InterfaceTypes)[keyof typeof InterfaceTypes];

// for auto and manual test in smart-test
export type InnerTestParams = { toggleIsAuto: () => void } & CommonParams;
