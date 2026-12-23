import { useState } from 'react';
import { type InterfaceType, type DeviceType, InterfaceTypes, DeviceTypes } from '../../constants';
import type { AudioDevice, Selections } from '../SelectDevices';

function createScorer (audioInterface: InterfaceType, device: DeviceType): (label: string) => number {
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
        [InterfaceTypes.LAPTOP]: { [DeviceTypes.SPEAKER]: null, [DeviceTypes.MICROPHONE]: null },
        [InterfaceTypes.HEADSET]: { [DeviceTypes.SPEAKER]: null, [DeviceTypes.MICROPHONE]: null },
    });

    function createAudioDevice (interfaceType: InterfaceType, deviceType: DeviceType, label: string): AudioDevice {
        return {
            deviceInfo: deviceInfos[interfaceType][deviceType],
            setDeviceInfo: (newInfo: MediaDeviceInfo): void => {
                const newInfos = deviceInfos;
                newInfos[interfaceType][deviceType] = newInfo;
                setDeviceInfos(newInfos);
            },
            label,
            className: (interfaceType === InterfaceTypes.LAPTOP ? 'Laptop' : 'Headset') + deviceType === DeviceTypes.SPEAKER ? ' Speaker' : ' Headset',
            direction: deviceType,
            scoreDevice: createScorer(interfaceType, deviceType),
        };
    }

    return {
        [InterfaceTypes.LAPTOP]: {
            [DeviceTypes.SPEAKER]: createAudioDevice(InterfaceTypes.LAPTOP, DeviceTypes.SPEAKER, 'Laptop speakers'),
            [DeviceTypes.MICROPHONE]: createAudioDevice(InterfaceTypes.LAPTOP, DeviceTypes.MICROPHONE, 'Headset microphone'),
        },
        [InterfaceTypes.HEADSET]: {
            [DeviceTypes.SPEAKER]: createAudioDevice(InterfaceTypes.HEADSET, DeviceTypes.SPEAKER, 'Headset speakers'),
            [DeviceTypes.MICROPHONE]: createAudioDevice(InterfaceTypes.HEADSET, DeviceTypes.MICROPHONE, 'Headset microphone'),
        },
    };
}

// TODO check laptop/headset device labels to fill this out
export const scorers = {
    [InterfaceTypes.LAPTOP]: {
        [DeviceTypes.SPEAKER]: [
            {
                score: 2,
                regex: /fdafd/gm,
            },
        ],
        [DeviceTypes.MICROPHONE]: [
            {
                score: 2,
                regex: /fdafd/gm,
            },
        ],
    },
    [InterfaceTypes.HEADSET]: {
        [DeviceTypes.SPEAKER]: [
            {
                score: 2,
                regex: /fdafd/gm,
            },
        ],
        [DeviceTypes.MICROPHONE]: [
            {
                score: 2,
                regex: /fdafd/gm,
            },
        ],
    },
};

type SelectedStates = Record<InterfaceType, Record<DeviceType, MediaDeviceInfo | null>>;
