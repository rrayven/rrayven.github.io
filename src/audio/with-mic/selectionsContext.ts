import { createContext } from 'react';
import type { Selections } from './SelectDevices';

export const SelectionsContext = createContext<Selections | null>(null);
