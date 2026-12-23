import { type JSX } from 'react';
import type { CommonParams } from '../../App';
import SelectDevices from './SelectDevices';
import useSelections from './hooks/useSelections';

export default function SmartTest ({ setCompletion }: CommonParams): JSX.Element {
    console.log(setCompletion);
    const selections = useSelections();

    return (
        <div className='SmartTest'>
            <SelectDevices selections={selections} />
        </div>
    );
}
