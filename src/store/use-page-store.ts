import { type StateCreator, create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { mountStoreDevtool } from "simple-zustand-devtools";
import type { Department } from "@/modules/departments/data/schema";
import type { RangeDate } from "@/modules/ratings/types";
import {
  endOfDay,
  endOfMonth,
  endOfWeek,
  startOfDay,
  startOfMonth,
  startOfWeek,
} from "date-fns";

type State = {
  selectedDepartment: Department;
  selectedRangeDates: RangeDate;
};

type Actions = {
  setSelectedDepartment: (department: Department) => void;
  setRangeDates: (rangeDate: RangeDate) => void;
};

const today = new Date();

const initialStore: State = {
  selectedDepartment: {} as Department,
  selectedRangeDates: {
    start: startOfWeek(today),
    end: endOfWeek(today),
  },
};

const storeData: StateCreator<State & Actions> = (set) => ({
  ...initialStore,
  setSelectedDepartment: (department) =>
    set((state) => ({ ...state, selectedDepartment: department })),
  setRangeDates: (rangeDate) =>
    set((state) => ({ ...state, selectedRangeDates: rangeDate })),
});

export const usePageStore = create(
  persist(storeData, {
    name: "page-store",
    storage: createJSONStorage(() => localStorage),
    partialize: ({ selectedRangeDates, ...rest }) => ({ rest }),
  }),
);

mountStoreDevtool("page-store", usePageStore);
