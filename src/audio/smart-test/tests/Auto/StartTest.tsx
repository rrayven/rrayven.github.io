import { type JSX } from 'react';
import type { Selections } from '../../SelectDevices';

export default function StartTest ({ start, selections }: StartTestParams): JSX.Element {
    void [start, selections];
    return <></>;
}

interface StartTestParams {
    start: () => void;
    selections: Selections;
}
