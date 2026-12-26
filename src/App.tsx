import { useState, type JSX } from 'react';
import Header from './header/Header';
import Keyboard from './keyboard/Keyboard';
import Audio from './audio/Audio';
import Camera from './camera/Camera';
import Drivers from './drivers/Drivers';
import { Sections, States, type Completion, type Section, type State } from './appConstants';

export default function App (): JSX.Element {
    const [completion, setCompletion] = useState(initCompletion);

    const setXCompletionFunc = (section: Section) => {
        return (state: State): void => {
            setCompletion((previous: Completion) => ({
                ...previous,
                [section]: { ...previous[section], state: state },
            }));
        };
    };

    return (
        <>
            <h1>
                Hello World
            </h1>
            <Header completion={completion} />
            <Keyboard setCompletion={setXCompletionFunc(Sections.Keyboard)} />
            <Audio setCompletion={setXCompletionFunc(Sections.Audio)} />
            <Camera setCompletion={setXCompletionFunc(Sections.Camera)} />
            <Drivers setCompletion={setXCompletionFunc(Sections.Drivers)} />
        </>
    );
}

const initCompletion: Completion = {
    Audio: { state: States.UNKNOWN },
    Camera: { state: States.UNKNOWN },
    Drivers: { state: States.UNKNOWN },
    Keyboard: { state: States.UNKNOWN },
};

export interface CommonParams {
    setCompletion: (state: State) => void;
}

export type SetSectionCompletion = (state: State) => void;
