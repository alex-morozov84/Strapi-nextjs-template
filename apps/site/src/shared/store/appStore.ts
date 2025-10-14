import { createStore } from 'zustand/vanilla'

export type AppState = Record<string, never>

export type AppActions = Record<string, never>

export type AppStore = AppState & AppActions

export const defaultAppState: AppState = {}

export const createAppStore = (initState: AppState = defaultAppState) => {
  return createStore<AppStore>()(() => ({
    ...initState,
  }))
}
