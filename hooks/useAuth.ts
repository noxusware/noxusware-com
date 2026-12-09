"use client";

import { useSyncExternalStore } from "react";

const getSnapshot = () =>
  typeof window !== "undefined" && sessionStorage.getItem("noxusware_auth") === "1";

const subscribe = (callback: () => void) => {
  window.addEventListener("storage", callback);
  window.addEventListener("noxusware-auth-change", callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("noxusware-auth-change", callback);
  };
};

const getServerSnapshot = () => false;

export function useAuth() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
