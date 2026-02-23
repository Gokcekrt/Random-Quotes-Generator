"use client";
import { useInfo } from "@/app/UserProvider";

export function Footer() {
  const { info, theme, toggleTheme } = useInfo();
  return (
    <div className="bg-black text-white p-12 flex flex-col text-center justify-center gap-4 border-t-0 dark:border-t dark:border-white ">
      <p>Built with ✨ and React for your daily inspiration.</p>
      <span>© 2026 QG- Motivational Quotes</span>
    </div>
  );
}
