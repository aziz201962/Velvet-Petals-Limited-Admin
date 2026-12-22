import { create } from "zustand";

interface StoreModalState {
  isOpen: boolean;
  openModal: () => void;
  closeModal: () => void;
}

export const useStoreModal = create<StoreModalState>((set) => ({
  isOpen: false,
  openModal: () => set({ isOpen: true }),
  closeModal: () => set({ isOpen: false }),
}));