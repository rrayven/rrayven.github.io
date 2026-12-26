import { useRef, useState, type JSX } from 'react';
import type { CommonParams } from '../App';
import ConsentPrompt from './ConsentPrompt';
import MicfulTest from './with-mic/MicfulTest';
import MiclessTest from './no-mic/MiclessTest';
import { States, type State } from '../appConstants';

export default function Audio ({ setCompletion }: CommonParams): JSX.Element {
    const [audioCompletion, setAudioCompletion] = useState<AudioCompletion>(initCompletion);
    const [consented, setConsented] = useState<boolean | null>(null);
    const stream = useRef<MediaStream>(null);

    if (audioCompletion.general === States.PASSED) {
        if (audioCompletion.ports === States.PASSED) setCompletion(States.PASSED);
        else setCompletion(States.PARTIAL);
    } else if (audioCompletion.ports === States.PASSED) setCompletion(States.PARTIAL);
    else if (
        audioCompletion.general === States.FAILED
        && audioCompletion.ports === States.FAILED
    ) setCompletion(States.FAILED);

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

    // probably will need to move consented checking/switching to separate variables n whatnot
    return (
        <div className='Audio'>
            {consented === null && (
                <ConsentPrompt deny={deny} getConsent={getConsent} />
            )}
            {
                consented
                    ? <MicfulTest setSubCompletion={createSetSubCompletion(SubSections.GENERAL)} />
                    : <MiclessTest setSubCompletion={createSetSubCompletion(SubSections.GENERAL)} />
            }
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
