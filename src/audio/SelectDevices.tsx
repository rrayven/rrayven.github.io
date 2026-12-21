import { useEffect, useRef, type JSX } from 'react';

export default function Test ({ automatic, selections }: SelectDevicesParams): JSX.Element {
    const devices = useRef<DeviceList>({});

    useEffect(() => {
        navigator.mediaDevices?.enumerateDevices().then(rawDevices => {
            for (const device of rawDevices) {
                devices.current[device.deviceId] = device;
            }
        }).catch(error => {
            console.error(error);
        });
    }, []);

    // TODO: consider using groups??
    return (
        <div className='SelectDevices'>
            <label>
                Laptop Speakers
                <select
                    value={selections.laptop.speaker.value.deviceId}
                    onChange={event => selections.laptop.speaker.set(devices.current[event.target.value])}
                />
            </label>
            {automatic
                && (
                    <label>
                        Laptop Microphone
                        <select
                            value={selections.laptop.microphone.value.deviceId}
                            onChange={event => selections.laptop.microphone.set(devices.current[event.target.value])}
                        />
                    </label>
                )}
            <label>
                Headset Speakers
                <select
                    value={selections.headset.speaker.value.deviceId}
                    onChange={event => selections.headset.speaker.set(devices.current[event.target.value])}
                />
            </label>
            {automatic
                && (
                    <label>
                        Headset Microphone
                        <select
                            value={selections.headset.microphone.value.deviceId}
                            onChange={event => selections.headset.microphone.set(devices.current[event.target.value])}
                        />
                    </label>
                )}
        </div>
    );
}


interface AudioInterface {
    speaker: {
        value: MediaDeviceInfo;
        set: (newDevice: MediaDeviceInfo) => void;
    };
    microphone: {
        value: MediaDeviceInfo;
        set: (newDevice: MediaDeviceInfo) => void;
    };
};

interface Selections {
    laptop: AudioInterface;
    headset: AudioInterface;
}

type DeviceList = Record<string, MediaDeviceInfo>;

interface SelectDevicesParams {
    automatic: boolean;
    selections: Selections;
};
