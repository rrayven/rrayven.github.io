import { useState, type JSX } from 'react';
import SelectDevices from './SelectDevices';
import useSelections from './useSelections';
import Manual from './manual/Manual';
import Auto from './auto/Auto';
import type { State } from '../../appConstants';
import { SelectionsContext } from './selectionsContext';

export default function MicfulTest ({ setSubCompletion }: GeneralTestParams): JSX.Element {
    const [isAuto, setIsAuto] = useState(true);
    const selections = useSelections();

    const toggleIsAuto = (): void => {
        setIsAuto(!isAuto);
    };

    return (
        <div className='SmartTest'>
            <SelectionsContext value={selections}>
                <SelectDevices selections={selections} />
                {
                    isAuto
                        ? <Auto toggleIsAuto={toggleIsAuto} setSubCompletion={setSubCompletion} />
                        : <Manual toggleIsAuto={toggleIsAuto} setSubCompletion={setSubCompletion} />
                }
            </SelectionsContext>
        </div>
    );
}

export interface GeneralTestParams {
    setSubCompletion: (state: State) => void;
}
