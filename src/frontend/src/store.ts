import { create } from "zustand";
import { persist } from "zustand/middleware";

interface AppState {
  selectedProgramId: bigint | null;
  selectedSectionId: bigint | null;
  selectedCourseId: bigint | null;
  selectedDate: string; // ISO date string YYYY-MM-DD
  sidebarOpen: boolean;

  setSelectedProgramId: (id: bigint | null) => void;
  setSelectedSectionId: (id: bigint | null) => void;
  setSelectedCourseId: (id: bigint | null) => void;
  setSelectedDate: (date: string) => void;
  setSidebarOpen: (open: boolean) => void;
  toggleSidebar: () => void;
}

const today = () => new Date().toISOString().split("T")[0];

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      selectedProgramId: null,
      selectedSectionId: null,
      selectedCourseId: null,
      selectedDate: today(),
      sidebarOpen: true,

      setSelectedProgramId: (id) =>
        set({ selectedProgramId: id, selectedSectionId: null }),
      setSelectedSectionId: (id) => set({ selectedSectionId: id }),
      setSelectedCourseId: (id) => set({ selectedCourseId: id }),
      setSelectedDate: (date) => set({ selectedDate: date }),
      setSidebarOpen: (open) => set({ sidebarOpen: open }),
      toggleSidebar: () =>
        set((state) => ({ sidebarOpen: !state.sidebarOpen })),
    }),
    {
      name: "attendance-app-store",
      partialize: (state) => ({
        selectedProgramId: state.selectedProgramId
          ? state.selectedProgramId.toString()
          : null,
        selectedSectionId: state.selectedSectionId
          ? state.selectedSectionId.toString()
          : null,
        selectedCourseId: state.selectedCourseId
          ? state.selectedCourseId.toString()
          : null,
        selectedDate: state.selectedDate,
      }),
      merge: (persisted, current) => {
        const p = persisted as Record<string, unknown>;
        return {
          ...current,
          selectedProgramId: p.selectedProgramId
            ? BigInt(p.selectedProgramId as string)
            : null,
          selectedSectionId: p.selectedSectionId
            ? BigInt(p.selectedSectionId as string)
            : null,
          selectedCourseId: p.selectedCourseId
            ? BigInt(p.selectedCourseId as string)
            : null,
          selectedDate:
            typeof p.selectedDate === "string" ? p.selectedDate : today(),
        };
      },
    },
  ),
);
