import { use, useState, type JSX } from 'react';
import { Devices, Interfaces, type DeviceMap } from '../../constants';
import { States, type State } from '../../../appConstants';
import ViewResults from './ViewResults';
import StartTest from './StartTest';
import { SelectionsContext } from '../selectionsContext';

export default function Auto ({ toggleIsAuto, setSubCompletion }: InnerTestParams): JSX.Element {
    const [results, setResults] = useState<Results | null>(null);
    const selections = use(SelectionsContext);

    function start (): void {
        setResults(initResults);
        // start test
    }

    return (
        <div className='AutoTest'>
            <h2>Auto Test</h2>
            <button onClick={toggleIsAuto}>Test Manually</button>
            {
                results === null
                    ? <StartTest start={start} selections={selections} />
                    : <ViewResults results={results} restart={() => setResults(null)} setSubCompletion={setSubCompletion} />
            }
        </div>
    );
}

const initResults: Results = {
    [Interfaces.LAPTOP]: {
        [Devices.SPEAKERS]: States.UNKNOWN,
        [Devices.MICROPHONE]: States.UNKNOWN,
    },
    [Interfaces.HEADSET]: {
        [Devices.SPEAKERS]: States.UNKNOWN,
        [Devices.MICROPHONE]: States.UNKNOWN,
    },
};

export type Results = DeviceMap<State>;

export interface InnerTestParams {
    toggleIsAuto: () => void;
    setSubCompletion: (state: State) => void;
}
