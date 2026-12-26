import { useState } from 'react';
import { type Interface, type Device, Interfaces, Devices } from '../../constants';
import type { AudioDevice, Selections } from '../SelectDevices';

function createScorer (audioInterface: Interface, device: Device): (label: string) => number {
    return (label: string): number => {
        let score = 0;
        for (const scorer of scorers[audioInterface][device]) {
            if (scorer.regex.test(label)) score += scorer.score;
        }

        return score;
    };
}

export default function useSelections (): Selections {
    const [deviceInfos, setDeviceInfos] = useState<SelectedStates>({
        [Interfaces.LAPTOP]: { [Devices.SPEAKERS]: null, [Devices.MICROPHONE]: null },
        [Interfaces.HEADSET]: { [Devices.SPEAKERS]: null, [Devices.MICROPHONE]: null },
    });

    function createAudioDevice (interfaceType: Interface, deviceType: Device, label: string): AudioDevice {
        return {
            deviceInfo: deviceInfos[interfaceType][deviceType],
            setDeviceInfo: (newInfo: MediaDeviceInfo): void => {
                const newInfos = deviceInfos;
                newInfos[interfaceType][deviceType] = newInfo;
                setDeviceInfos(newInfos);
            },
            label,
            className: (interfaceType === Interfaces.LAPTOP ? 'Laptop' : 'Headset') + deviceType === Devices.SPEAKERS ? ' Speaker' : ' Headset',
            direction: deviceType,
            scoreDevice: createScorer(interfaceType, deviceType),
        };
    }

    return {
        [Interfaces.LAPTOP]: {
            [Devices.SPEAKERS]: createAudioDevice(Interfaces.LAPTOP, Devices.SPEAKERS, 'Laptop speakers'),
            [Devices.MICROPHONE]: createAudioDevice(Interfaces.LAPTOP, Devices.MICROPHONE, 'Headset microphone'),
        },
        [Interfaces.HEADSET]: {
            [Devices.SPEAKERS]: createAudioDevice(Interfaces.HEADSET, Devices.SPEAKERS, 'Headset speakers'),
            [Devices.MICROPHONE]: createAudioDevice(Interfaces.HEADSET, Devices.MICROPHONE, 'Headset microphone'),
        },
    };
}

// TODO check laptop/headset device labels to fill this out
export const scorers = {
    [Interfaces.LAPTOP]: {
        [Devices.SPEAKERS]: [
            {
                score: 2,
                regex: /fdafd/gm,
            },
        ],
        [Devices.MICROPHONE]: [
            {
                score: 2,
                regex: /fdafd/gm,
            },
        ],
    },
    [Interfaces.HEADSET]: {
        [Devices.SPEAKERS]: [
            {
                score: 2,
                regex: /fdafd/gm,
            },
        ],
        [Devices.MICROPHONE]: [
            {
                score: 2,
                regex: /fdafd/gm,
            },
        ],
    },
};

type SelectedStates = Record<Interface, Record<Device, MediaDeviceInfo | null>>;
