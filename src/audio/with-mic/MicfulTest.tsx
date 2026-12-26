import { useState, type JSX } from 'react';
import SelectDevices from './SelectDevices';
import useSelections from './hooks/useSelections';
import Manual from './manual/Manual';
import Auto from './auto/Auto';
import type { State } from '../../appConstants';

// TODO rename this since only the auto test is the smart one
export default function MicfulTest ({ setSubCompletion }: GeneralTestParams): JSX.Element {
    const [isAuto, setIsAuto] = useState(true);
    const selections = useSelections();

    const toggleIsAuto = (): void => {
        setIsAuto(!isAuto);
    };

    return (
        <div className='SmartTest'>
            <SelectDevices selections={selections} />
            {
                isAuto
                    ? <Auto toggleIsAuto={toggleIsAuto} setSubCompletion={setSubCompletion} selections={selections} />
                    : <Manual toggleIsAuto={toggleIsAuto} setSubCompletion={setSubCompletion} selections={selections} />
            }
        </div>
    );
}

export interface GeneralTestParams {
    setSubCompletion: (state: State) => void;
}
