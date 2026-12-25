export const Devices = {
    SPEAKER: 'SPEAKERS',
    MICROPHONE: 'MICROPHONE',
} as const;

export const Interfaces = {
    LAPTOP: 'Laptop',
    HEADSET: 'Headset',
} as const;

export type DeviceMap<T> = Record<Interface, Record<Device, T>>;

export const SelectorClasses = {
    Laptop: {
        SPEAKERS: 'Laptop Speakers',
        MICROPHONE: 'Laptop Microphone',
    },
    Headset: {
        SPEAKERS: 'Headset Speakers',
        MICROPHONE: 'Headset Microphone',
    },
} as const satisfies DeviceMap<string>;

export type Device = (typeof Devices)[keyof typeof Devices];
export type Interface = (typeof Interfaces)[keyof typeof Interfaces];
