"use client";

import { useSyncExternalStore } from "react";
import { StoreModal } from "@/components/modals/store-modal";

const subscribe = () => () => {};

export const ModalProvider = () => {
  const isMounted = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );

  if (!isMounted) return null;

  return <StoreModal />;
};