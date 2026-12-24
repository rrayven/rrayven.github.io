import { useState, type JSX } from 'react';
import type { CommonParams } from '../../App';
import SelectDevices from './SelectDevices';
import useSelections from './hooks/useSelections';
import Manual from './tests/Manual';
import Auto from './tests/Auto';

export default function SmartTest ({ setCompletion }: CommonParams): JSX.Element {
    const selections = useSelections();
    const [isAuto, setIsAuto] = useState(true);

    const toggleIsAuto = (): void => {
        setIsAuto(!isAuto);
    };

    return (
        <div className='SmartTest'>
            <SelectDevices selections={selections} />
            {
                isAuto
                    ? <Auto toggleIsAuto={toggleIsAuto} setCompletion={setCompletion} />
                    : <Manual toggleIsAuto={toggleIsAuto} setCompletion={setCompletion} />
            }
        </div>
    );
}
