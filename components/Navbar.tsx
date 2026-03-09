"use client";

import { JSX } from "react/jsx-dev-runtime";
import { useInfo } from "@/app/UserProvider";
import { Button } from "@/components/Button";
import { useUser } from "@auth0/nextjs-auth0";

export function Navbar(): JSX.Element {
  const { info, theme, toggleTheme } = useInfo();
  const { user } = useUser();

  const displayUserName = user?.name || user?.email || "User";

  return (
    <div className="flex justify-between items-center p-4 bg-transparent w-full max-w-4xl mx-auto dark:bg-[#0F172A] ">
      <div className="flex  flex-col   ">
        <div className="font-extrabold tracking-tight text-lg text-[#6366F1] ">
          QG
        </div>
        <div>
          <p className="tracking-widest text-black dark:text-[#ABB1B9] text-xs uppercase font-bold">
            {" "}
            Motivational Quotes
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3 text-right">
        <div className="flex gap-2  items-center">
          <p className="text-sm hidden md:block font-black dark:text-[#ABB1B9] leading-none">
            {displayUserName}
          </p>

          <span className="bg-[#6366F1] w-10 h-10 rounded-full flex items-center justify-center text-white shadow-lg">
            👤
          </span>
        </div>
        <div className="">
          <Button
            onClick={toggleTheme}
            variant="themeBtn"
            className="w-full  p-0 h-10 "
          >
            {theme === "dark" ? "☀️ " : "🌙 "}{" "}
          </Button>
        </div>
      </div>
    </div>
  );
}
