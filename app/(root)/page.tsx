"use client";

import { useEffect } from "react";
import { useStoreModal } from "@/app/hooks/use-store-modal";

export default function SetupPage() {
  const onOpen = useStoreModal((state) => state.openModal);
  const isOpen = useStoreModal((state) => state.isOpen);

  useEffect(() => {
    if (!isOpen) onOpen();
  }, [isOpen, onOpen]);

  return null;
}