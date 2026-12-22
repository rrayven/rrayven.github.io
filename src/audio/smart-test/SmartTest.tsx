import { type JSX } from 'react';
import type { CommonParams } from '../../App';

export default function BasicTest ({ setCompletion }: CommonParams): JSX.Element {
    console.log(setCompletion);
    return <></>;
}
