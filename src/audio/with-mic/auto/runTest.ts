// TODO add support for when not all devices are present

import type { SetState } from '../../../appConstants';
import type { Selections } from '../SelectDevices';
import type { Results } from './Auto';

export default function runTest (selections: Selections, stream: MediaStream, setResults: SetState<Results | null>): void {
    void [selections, stream, setResults];
};
