import { use, useState, type JSX } from 'react';
import { Devices, Interfaces, type DeviceMap } from '../../constants';
import { States, type State } from '../../../appConstants';
import ViewResults from './ViewResults';
import runTest from './runTest';
import { SelectionsContext, StreamContext } from '../contexts';

export default function Auto ({ toggleIsAuto, setSubCompletion }: InnerTestParams): JSX.Element {
    const [results, setResults] = useState<Results | null>(null);
    const selections = use(SelectionsContext);
    const stream = use(StreamContext);

    function start (): void {
        setResults(initResults);
        if (selections !== null && stream?.current)
            runTest(selections, stream.current, setResults);
    }

    return (
        <div className='AutoTest'>
            <h2>Auto Test</h2>
            <button onClick={toggleIsAuto}>Test Manually</button>
            { results === null && <button onClick={start}>Start Test</button> }
            <ViewResults results={results} restart={() => setResults(null)} setSubCompletion={setSubCompletion} />
        </div>
    );
}

const initResults: Results = {
    [Interfaces.LAPTOP]: {
        [Devices.SPEAKERS]: States.UNKNOWN,
        [Devices.MICROPHONE]: States.UNKNOWN,
    },
    [Interfaces.HEADSET]: {
        [Devices.SPEAKERS]: null,
        [Devices.MICROPHONE]: States.UNKNOWN,
    },
};

export type Results = DeviceMap<State | null>;

export interface InnerTestParams {
    toggleIsAuto: () => void;
    setSubCompletion: (state: State) => void;
}
