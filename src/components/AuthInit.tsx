"use client";

import { useEffect, useRef } from "react";
import { useAuthStore } from "@/store/authStore";

export function AuthInit({ children }: { children: React.ReactNode }) {
  const checkSession = useAuthStore((state) => state.checkSession);
  const initialized = useRef(false);

  useEffect(() => {
    if (!initialized.current) {
       checkSession();
       initialized.current = true;
    }
  }, [checkSession]);

  return <>{children}</>;
}
