import { useRef, useState, type JSX } from 'react';
import ConsentPrompt from './ConsentPrompt';
import type { CommonParams } from '../App';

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

    return (
        <div className='Audio'>
            {consented === null && (
                <ConsentPrompt deny={deny} getConsent={getConsent} />
            )}
            <SelectDevices consented={consented} />
            <Test consented={consented} stream={stream} />
        </div>
    );
}
