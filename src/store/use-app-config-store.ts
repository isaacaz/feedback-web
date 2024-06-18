import { type StateCreator, create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { mountStoreDevtool } from "simple-zustand-devtools";
import type { Level } from "@/modules/levels/data/schema";
import type { Department } from "@/modules/departments/data/schema";

type State = {
  levels: Level[];
  selectedDepartment: Department;
  departments: Department[];
};

type Actions = {
  setLevels: (levels: Level[]) => void;
  setSelectedDepartment: (department: Department) => void;
  setDepartments: (departments: Department[]) => void;
};

const initialStore: State = {
  levels: [],
  departments: [],
  selectedDepartment: {} as Department,
};

const storeData: StateCreator<State & Actions> = (set) => ({
  ...initialStore,
  setLevels: (levels) => set({ levels }),
  setDepartments: (departments) => set({ departments }),
  setSelectedDepartment: (department) =>
    set({ selectedDepartment: department }),
});

export const useAppConfigStore = create(
  persist(storeData, {
    name: "app-config-store",
    storage: createJSONStorage(() => localStorage),
    partialize: (store) => store,
  }),
);

mountStoreDevtool("app-config-store", useAppConfigStore);
