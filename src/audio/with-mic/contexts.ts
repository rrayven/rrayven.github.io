import type React from 'react';
import { createContext } from 'react';
import type { Selections } from './SelectDevices';

export const SelectionsContext = createContext<Selections | null>(null);
export const StreamContext = createContext<React.RefObject<MediaStream | null> | null>(null);
