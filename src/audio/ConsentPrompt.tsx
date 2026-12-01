import type { JSX } from 'react';
import Translations from '../translations/enUS';

export default function ConsentPrompt ({ getConsent }: MicPromptParams): JSX.Element {
    return (
        <button className='ConsentPrompt' onClick={getConsent}>
            {Translations.Audio.CONSENT_PROMPT}
        </button>
    );
}

interface MicPromptParams {
    getConsent: () => void;
}
