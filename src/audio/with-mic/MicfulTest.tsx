import { useState, type JSX } from 'react';
import SelectDevices from './SelectDevices';
import useSelections from './hooks/useSelections';
import Manual from './manual/Manual';
import Auto from './auto/Auto';

// TODO rename this since only the auto test is the smart one
export default function MicfulTest (): JSX.Element {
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
