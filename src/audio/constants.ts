export const Devices = {
    SPEAKERS: 'SPEAKERS',
    MICROPHONE: 'MICROPHONE',
} as const;

export const Interfaces = {
    LAPTOP: 'Laptop',
    HEADSET: 'Headset',
} as const;

export const SelectorClasses = {
    [Interfaces.LAPTOP]: {
        [Devices.SPEAKERS]: 'Laptop Speakers',
        [Devices.MICROPHONE]: 'Laptop Microphone',
    },
    [Interfaces.HEADSET]: {
        [Devices.SPEAKERS]: 'Headset Speakers',
        [Devices.MICROPHONE]: 'Headset Microphone',
    },
} as const satisfies DeviceMap<string>;


export type DeviceMap<T> = Record<Interface, Record<Device, T>>;

export type Device = (typeof Devices)[keyof typeof Devices];
export type Interface = (typeof Interfaces)[keyof typeof Interfaces];
