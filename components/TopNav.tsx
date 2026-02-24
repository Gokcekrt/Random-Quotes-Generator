"use client";

import { JSX } from "react";
import { useInfo } from "../app/UserProvider";
import Link from "next/link";

interface MenuItemsProps {
  className?: string;
  href: string;
  children: React.ReactNode;
}

function MenuItem({
  className = "",
  href = "#",
  children,
}: MenuItemsProps): JSX.Element {
  return (
    <Link
      className={`uppercase flex flex-col justify-center items-center rounded-2xl hover:bg-[#1D283A] hover:shadow-[0_0_40px_0px_rgba(35,40,88,0.7)] transition-all duration-300 active:scale-95 bg-[#1D283A] text-gray-100 p-4 border-2 border-gray-200 ${className}`}
      href={href}
    >
      {children}
    </Link>
  );
}

export function MenuBar(): JSX.Element {
  const { info, theme, toggleTheme } = useInfo();
  return (
    <div className="w-full max-w-2xl mx-auto flex flex-col ">
      <div className=" ">
        <nav className="mt-12 grid grid-cols-4 gap-2 text-sm text-gray-700 dark:text-gray-200">
          <MenuItem href="/">
            <span>🏠</span>
            <span>Home</span>
          </MenuItem>

          <MenuItem href="/user/likedQuotes">
            <span>♥</span> <span>Favorite Quotes</span>
          </MenuItem>

          <MenuItem href="/user">
            <span>👤</span>
            <span>Profile</span>
          </MenuItem>

          <MenuItem href="/signup">
            <span>🔍</span>
            <span>Sign up</span>
          </MenuItem>
        </nav>
      </div>
    </div>
  );
}
