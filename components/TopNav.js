"use client";

import { useInfo } from "@/app/UserProvider";
import Link from "next/link";

export function MenuBar() {
  const { info, theme, toggleTheme } = useInfo();
  return (
    <div className="w-full max-w-2xl mx-auto flex flex-col ">
      <div className=" ">
        <nav className="mt-12 grid grid-cols-4 gap-2 text-sm text-gray-700 dark:text-gray-200">
          <Link
            className="uppercase flex flex-col justify-center items-center rounded-2xl hover:bg-[#1D283A] hover:shadow-[0_0_40px_0px_rgba(35,40,88,0.7)] transition-all duration-300 active:scale-95 bg-[#1D283A] text-gray-100 p-4 border-2 border-gray-200"
            href="/"
          >
            <span>🏠</span>
            <span>Home</span>
          </Link>

          <Link
            className="uppercase flex flex-col text-center justify-center items-center rounded-2xl hover:bg-[#1D283A] hover:shadow-[0_0_40px_0px_rgba(35,40,88,0.7)] transition-all duration-300 active:scale-95 bg-[#1D283A] text-gray-100 p-4 border-2 border-gray-200"
            href="/user/likedQuotes"
          >
            <span>♥</span> <span>Favorite Quotes</span>
          </Link>

          <Link
            className="uppercase flex flex-col justify-center items-center rounded-2xl hover:bg-[#1D283A] hover:shadow-[0_0_40px_0px_rgba(35,40,88,0.7)] transition-all duration-300 active:scale-95 bg-[#1D283A] text-gray-100 p-4 border-2 border-gray-200"
            href="/user"
          >
            <span>👤</span>
            <span>Profile</span>
          </Link>

          <Link
            className="uppercase flex flex-col justify-center items-center rounded-2xl hover:bg-[#1D283A] hover:shadow-[0_0_40px_0px_rgba(35,40,88,0.7)] transition-all duration-300 active:scale-95 bg-[#1D283A] text-gray-100 p-4 border-2 border-gray-200"
            href="/signup"
          >
            <span>🔍</span>
            <span>Sign up</span>
          </Link>
        </nav>
      </div>
    </div>
  );
}
