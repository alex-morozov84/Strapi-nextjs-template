import { useAppStore } from './AppStoreProvider'

export const useAppStoreSelectors = () => {
  return useAppStore((state) => state)
}
