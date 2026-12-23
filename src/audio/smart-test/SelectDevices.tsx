import { type JSX } from 'react';
import { DeviceTypes, type DeviceType } from '../constants';

export default function SelectDevices ({ selections }: SelectDevicesParams): JSX.Element {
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
            const isInput = deviceSel.direction === DeviceTypes.MICROPHONE;

            for (const userDeviceId of isInput ? inputs : outputs) {
                const userDevice = userDevices[userDeviceId];

                // rank devices. first encountered element of highest score set as default
                const score = deviceSel.scoreDevice(userDevice.label);
                if (score > topScore) {
                    deviceSel.setDeviceInfo(userDevice);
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
                        value={deviceSel.deviceInfo?.deviceId}
                        onChange={event => deviceSel.setDeviceInfo(userDevices[event.target.value])}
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

export interface Selections {
    laptop: AudioInterface;
    headset: AudioInterface;
}

interface AudioInterface {
    speaker: AudioDevice;
    microphone: AudioDevice;
};

export interface AudioDevice {
    deviceInfo: MediaDeviceInfo | null;
    setDeviceInfo: (newDevice: MediaDeviceInfo) => void;
    scoreDevice: (label: string) => number;
    label: string;
    className: string;
    direction: DeviceType;
};

type DeviceList = Record<string, MediaDeviceInfo>;

interface SelectDevicesParams {
    selections: Selections;
};
