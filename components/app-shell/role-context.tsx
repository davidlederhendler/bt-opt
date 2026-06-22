"use client";

import { createContext, useContext, useEffect, useState } from "react";
import type { RoleId } from "@/lib/types";

interface RoleCtxValue {
  role: RoleId;
  setRole: (r: RoleId) => void;
}

const RoleCtx = createContext<RoleCtxValue>({
  role: "executive",
  setRole: () => {},
});

const KEY = "bison-demo-role";

export function RoleProvider({ children }: { children: React.ReactNode }) {
  const [role, setRoleState] = useState<RoleId>("executive");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(KEY) as RoleId | null;
      if (saved) setRoleState(saved);
    } catch {
      /* ignore */
    }
  }, []);

  const setRole = (r: RoleId) => {
    setRoleState(r);
    try {
      localStorage.setItem(KEY, r);
    } catch {
      /* ignore */
    }
  };

  return <RoleCtx.Provider value={{ role, setRole }}>{children}</RoleCtx.Provider>;
}

export const useRole = () => useContext(RoleCtx);
