"use client";

import { useEffect, useRef } from "react";
import { useStore } from "@/components/providers/StoreProvider";

/** Keeps the address bar on /p/<id> while a product is open, so it can be copied and shared. */
export function ProductUrl({ initialId }: { initialId?: string }) {
  const { introDone, openQuickView, quickViewProduct } = useStore();
  const openId = quickViewProduct?.id;
  const pending = useRef(initialId);
  const shown = useRef(false);

  useEffect(() => {
    if (!introDone || !pending.current) return;
    openQuickView(pending.current);
    pending.current = undefined;
  }, [introDone, openQuickView]);

  useEffect(() => {
    if (openId) {
      shown.current = true;
      window.history.replaceState(null, "", `/p/${openId}`);
    } else if (shown.current) {
      shown.current = false;
      window.history.replaceState(null, "", "/");
    }
  }, [openId]);

  return null;
}
