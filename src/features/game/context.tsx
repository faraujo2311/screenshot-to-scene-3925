import { createContext, useContext, useReducer, type ReactNode, type Dispatch } from 'react';
import { reducer, initialState, type GameState, type Action } from './engine';
const Context=createContext<{ state:GameState;dispatch:Dispatch<Action> } | null>(null);
export function GameProvider({ children }:{ children:ReactNode }) { const [state,dispatch]=useReducer(reducer,initialState); return <Context.Provider value={{ state,dispatch }}>{children}</Context.Provider>; }
export function useGame() { const context=useContext(Context); if(!context) throw new Error('GameProvider required'); return context; }
