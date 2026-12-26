import { use, useRef, useState, type JSX } from 'react';
import type { CommonParams } from '../App';
import ConsentPrompt from './ConsentPrompt';
import MicfulTest from './with-mic/MicfulTest';
import MiclessTest from './no-mic/MiclessTest';
import { SetCompletion } from './SetCompletion';

export default function Audio ({ setCompletion }: CommonParams): JSX.Element {
    const [consented, setConsented] = useState<boolean | null>(null);
    const stream = useRef<MediaStream>(null);
    use(SetCompletion);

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

    // make this consent prompt only pop up when prompted
    return (
        <SetCompletion value={setCompletion}>
            <div className='Audio'>
                {consented === null && (
                    <ConsentPrompt deny={deny} getConsent={getConsent} />
                )}
                {consented ? <MicfulTest /> : <MiclessTest />}
            </div>
        </SetCompletion>
    );
}
