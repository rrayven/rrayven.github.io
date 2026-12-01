import type { JSX } from 'react';
import Translations from '../translations/enUS';

export default function ConsentPrompt ({ deny, getConsent }: MicPromptParams): JSX.Element {
    return (
        <div className='ConsentPrompt'>
            <p className='Description'>
                {Translations.Audio.ConsentPrompt.DESCRIPTION}
            </p>
            <button className='Deny' onClick={deny}>
                {Translations.Audio.ConsentPrompt.Buttons.DENY}
            </button>
            <button className='Allow' onClick={getConsent}>
                {Translations.Audio.ConsentPrompt.Buttons.ALLOW}
            </button>
        </div>
    );
}

interface MicPromptParams {
    deny: () => void;
    getConsent: () => void;
}
