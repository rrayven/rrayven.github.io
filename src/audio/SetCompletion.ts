import { createContext } from 'react';
import type { SetSectionCompletion } from '../App';

export const SetCompletion = createContext<SetSectionCompletion | null>(null);
