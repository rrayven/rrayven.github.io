import { useRef, useState, type JSX } from 'react';
import type { CommonParams } from '../App';
import ConsentPrompt from './ConsentPrompt';
import SmartTest from './smart-test/SmartTest';
import BasicTest from './basic-test/BasicTest';

export default function Audio ({ setCompletion }: CommonParams): JSX.Element {
    console.log(setCompletion);
    const [consented, setConsented] = useState<boolean | null>(null);
    const stream = useRef<MediaStream>(null);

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
        <div className='Audio'>
            {consented === null && (
                <ConsentPrompt deny={deny} getConsent={getConsent} />
            )}
            {consented ? <SmartTest setCompletion={setCompletion} /> : <BasicTest setCompletion={setCompletion} />}
        </div>
    );
}
