import { type StateCreator, create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { mountStoreDevtool } from "simple-zustand-devtools";
import { Level } from "@/modules/levels/data/schema";

type State = {
  levels: Level[]
}

type Actions = {
  setLevels: (levels: Level[]) => void;
};

const initialStore: State = {
  levels: []
};

const storeData: StateCreator<State & Actions> = (set) => ({
  ...initialStore,
  setLevels: (levels) => set({ levels }),
});

export const useAppConfigStore = create(
  persist(storeData, {
    name: "app-config-store",
    storage: createJSONStorage(() => localStorage),
    partialize: (store) => store,
  }),
);

mountStoreDevtool("app-config-store", useAppConfigStore);
