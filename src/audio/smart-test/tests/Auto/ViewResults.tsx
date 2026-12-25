import { useState, type JSX } from 'react';
import type { Results } from './Auto';
import { States, type State } from '../../../../appConstants';

export default function Results ({ restart, results, setSubCompletion }: ViewResultsParams): JSX.Element {
    const [detailed, setDetailed] = useState(false);

    let anyNotFail = true;
    let numPass = 0;
    for (const audioInterface of Object.values(results)) {
        for (const deviceState of Object.values(audioInterface)) {
            if (deviceState === States.FAILED) anyNotFail = false;
            else if (deviceState === States.PASSED) numPass++;
        }
    }

    const allFail = !anyNotFail;

    if (allFail) setSubCompletion(States.FAILED);
    else if (numPass > 0) {
        if (numPass === 4) setSubCompletion(States.PASSED);
        else setSubCompletion(States.PARTIAL);
    }

    return (
        <>
            <h3>Results</h3>
            <button onClick={() => setDetailed(!detailed)}>Detailed View</button>
            <button onClick={restart}>Restart</button>
        </>
    );
}

interface ViewResultsParams {
    restart: () => void;
    results: Results;
    setSubCompletion: (state: State) => void;
};
