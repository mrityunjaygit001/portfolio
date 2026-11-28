"use client";
import { useEffect, useState } from "react";

const format = () => new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Kolkata" }).format(new Date());

/** Current time in India. Renders a placeholder on the server to avoid hydration mismatch. */
export default function LocalTime() {
  const [time, setTime] = useState("--:--");
  useEffect(() => {
    const update = () => setTime(format());
    update();
    const id = setInterval(update, 15000);
    return () => clearInterval(id);
  }, []);
  return <time suppressHydrationWarning>{time}</time>;
}
