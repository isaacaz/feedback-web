import { type StateCreator, create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { mountStoreDevtool } from "simple-zustand-devtools";
import type { Department } from "@/modules/departments/data/schema";


type State = {
  selectedDepartment: Department
}

type Actions = {
  setSelectedDepartment: (department: Department) => void
};

const initialStore: State = {
  selectedDepartment: {} as Department
};

const storeData: StateCreator<State & Actions> = (set) => ({
  ...initialStore,
  setSelectedDepartment: (department) => set((state) => ({ ...state, selectedDepartment: department })),

});

export const usePageStore = create(
  persist(storeData, {
    name: "page-store",
    storage: createJSONStorage(() => localStorage),
  }),
);

mountStoreDevtool("page-store", usePageStore);
