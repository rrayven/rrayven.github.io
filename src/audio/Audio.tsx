import { useRef, useState, type JSX } from 'react';
import type { CommonParams, SetCompletion } from '../App';
import ConsentPrompt from './ConsentPrompt';
import MicfulTest from './with-mic/MicfulTest';
import MiclessTest from './no-mic/MiclessTest';
import { States, type State } from '../appConstants';
import { StreamContext } from './with-mic/contexts';

export default function Audio ({ setCompletion }: CommonParams): JSX.Element {
    const [audioCompletion, setAudioCompletion] = useState<AudioCompletion>(initCompletion);
    const [consented, setConsented] = useState<boolean | null>(null);
    const stream = useRef<MediaStream>(null);

    updateCompletion(audioCompletion, setCompletion);

    function deny (): void {
        setConsented(false);
    }

    function getConsent (): void {
        navigator.mediaDevices.getUserMedia({ audio: true })
            .then(audioStream => {
                stream.current = audioStream;
                setConsented(true);
            }).catch(console.error);
    }

    function createSetSubCompletion (section: SubSection) {
        return (state: State): void => setAudioCompletion(
            prev => ({ [section]: state, ...prev }),
        );
    }

    function getInner (): JSX.Element {
        switch (consented) {
            case (null): return <ConsentPrompt deny={deny} getConsent={getConsent} />;
            case (true): {
                return (
                    <StreamContext value={stream}>
                        <MicfulTest setSubCompletion={createSetSubCompletion(SubSections.GENERAL)} />
                    </StreamContext>
                );
            }
            case (false): return <MiclessTest setSubCompletion={createSetSubCompletion(SubSections.GENERAL)} />;
        }
    }

    return (
        <div className='Audio'>
            {getInner()}
        </div>
    );
}

const SubSections = {
    GENERAL: 'general',
    PORTS: 'ports',
} as const;

const initCompletion: AudioCompletion = {
    [SubSections.GENERAL]: States.UNKNOWN,
    [SubSections.PORTS]: States.UNKNOWN,
};

type SubSection = typeof SubSections[keyof typeof SubSections];
type AudioCompletion = Record<SubSection, State>;

function updateCompletion (audioCompletion: AudioCompletion, setCompletion: SetCompletion): void {
    // update section completion from subcompletions
    if (audioCompletion.general === States.PASSED) {
        if (audioCompletion.ports === States.PASSED) setCompletion(States.PASSED);
        else setCompletion(States.PARTIAL);
    } else if (audioCompletion.ports === States.PASSED) setCompletion(States.PARTIAL);
    else if (
        audioCompletion.general === States.FAILED
        && audioCompletion.ports === States.FAILED
    ) setCompletion(States.FAILED);
}
