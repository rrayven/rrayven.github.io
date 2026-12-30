import { useState, type JSX } from 'react';
import type { Results } from './Auto';
import { States } from '../../../appConstants';
import type { SetCompletion } from '../../../App';

export default function Results ({ restart, results, setSubCompletion }: ViewResultsParams): JSX.Element {
    const [detailed, setDetailed] = useState(false);

    if (results) updateSubCompletion(results, setSubCompletion);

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
    results: Results | null;
    setSubCompletion: SetCompletion;
};

function updateSubCompletion (results: Results, setSubCompletion: SetCompletion): void {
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
}
