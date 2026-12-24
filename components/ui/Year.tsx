"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/** Empty in the exported HTML: the year it was built in may not be the year it is read in. */
export default function Year() {
  return <>{useSyncExternalStore(subscribe, () => String(new Date().getFullYear()), () => "")}</>;
}
