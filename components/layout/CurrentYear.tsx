"use client";

import { useEffect, useState } from "react";

/** Copyright year that stays current even if the static page was built in an earlier year. */
export default function CurrentYear() {
  const [year, setYear] = useState(() => new Date().getFullYear());
  useEffect(() => setYear(new Date().getFullYear()), []);
  return <span suppressHydrationWarning>{year}</span>;
}
