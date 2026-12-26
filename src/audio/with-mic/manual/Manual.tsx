import type { JSX } from 'react';
import type { InnerTestParams } from '../auto/Auto';

export default function Manual ({ toggleIsAuto, setSubCompletion, selections }: InnerTestParams): JSX.Element {
    void [toggleIsAuto, setSubCompletion, selections];
    return <></>;
}
