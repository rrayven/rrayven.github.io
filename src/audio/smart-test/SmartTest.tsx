import { useState, type JSX } from 'react';
import type { CommonParams } from '../../App';
import SelectDevices from './SelectDevices';
import useSelections from './hooks/useSelections';
import Manual from './tests/Manual';
import Auto from './tests/Auto/Auto';

// TODO rename this since only the auto test is the smart one
export default function SmartTest ({ setCompletion }: CommonParams): JSX.Element {
    void setCompletion;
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
                    ? <Auto toggleIsAuto={toggleIsAuto} setSubCompletion={void 0} selections={selections} />
                    : <Manual toggleIsAuto={toggleIsAuto} setSubCompletion={void 0} selections={selections} />
            }
        </div>
    );
}
