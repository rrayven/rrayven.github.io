import { type JSX } from 'react';
import { DeviceDirections } from '../constants';

export default function Test ({ selections, scoreDevice }: SelectDevicesParams): JSX.Element {
    const userDevices: DeviceList = {};
    const inputs: string[] = [];
    const outputs: string[] = [];

    navigator.mediaDevices?.enumerateDevices().then(rawDevices => {
        for (const device of rawDevices) {
            userDevices[device.deviceId] = device;

            if (device.kind === 'audioinput') inputs.push(device.deviceId);
            if (device.kind === 'audiooutput') outputs.push(device.deviceId);
        }
    }).catch(error => {
        console.error(error);
    });

    const selectors: JSX.Element[] = [];
    let topScore = Number.NEGATIVE_INFINITY;

    // Sel means Selection (just using slang)
    for (const interfaceSelKey in selections) {
        const audioInterfaceSel = selections[interfaceSelKey as keyof Selections];
        for (const deviceSelKey in audioInterfaceSel) {
            const deviceSel = audioInterfaceSel[deviceSelKey as keyof AudioInterface];
            const options: JSX.Element[] = [];
            const isInput = deviceSel.direction === DeviceDirections.IN;

            for (const userDeviceId of isInput ? inputs : outputs) {
                const userDevice = userDevices[userDeviceId];

                // rank devices. first encountered element of highest score set as default
                const score = scoreDevice(userDevice.label);
                if (score > topScore) {
                    deviceSel.set(userDevice);
                    topScore = score;
                }

                options.push(
                    <option value={userDevice.deviceId}>{userDevice.label}</option>,
                );
            }

            selectors.push(
                <label className={deviceSel.className}>
                    {deviceSel.label}
                    <select
                        value={deviceSel.value.deviceId}
                        onChange={event => deviceSel.set(userDevices[event.target.value])}
                    >
                        {options}
                    </select>
                </label>,
            );
        }
    }

    // TODO: consider using groups??
    return (
        <div className='SelectDevices'>
            {selectors}
        </div>
    );
}

interface Selections {
    laptop: AudioInterface;
    headset: AudioInterface;
}

interface AudioInterface {
    speaker: AudioDevice;
    microphone: AudioDevice;
};

interface AudioDevice {
    value: MediaDeviceInfo;
    set: (newDevice: MediaDeviceInfo) => void;
    label: string;
    className: string;
    direction: (typeof DeviceDirections)[keyof typeof DeviceDirections];
};

type DeviceList = Record<string, MediaDeviceInfo>;

interface SelectDevicesParams {
    selections: Selections;
    scoreDevice: (label: string) => number;
};
