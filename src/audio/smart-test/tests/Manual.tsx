import type { JSX } from 'react';
import type { InnerTestParams } from '../../constants';

export default function Manual ({ toggleIsAuto, setCompletion }: InnerTestParams): JSX.Element {
    console.log(toggleIsAuto, setCompletion);
    return <></>;
}
