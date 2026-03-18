"use client";

import { useUser } from "@auth0/nextjs-auth0/client"; // v4 kütüphanesi
import { JSX } from "react";
import { useInfo } from "../app/UserProvider";
import Link from "next/link";
import { MenuItem } from "@/components/MenuItem";

export function MenuBar(): JSX.Element {
  const { user } = useUser();
  if (!user) return null;

  return (
    <div className="w-full max-w-2xl mx-auto flex flex-col ">
      <div className=" ">
        <nav className="mt-12 grid grid-cols-5 gap-2 text-sm text-gray-700 dark:text-gray-200">
          <MenuItem href="/">
            <span role="img" aria-label="home" aria-hidden="true">
              🏠
            </span>
            <span>Home</span>
          </MenuItem>

          <MenuItem href="/user/likedQuotes">
            <span role="img" aria-label="favorite" aria-hidden="true">
              ♥
            </span>
            <span>Favorite Quotes</span>
          </MenuItem>

          <MenuItem href="/user/profile">
            <span role="img" aria-label="profile" aria-hidden="true">
              👤
            </span>
            <span>Profile</span>
          </MenuItem>
          <MenuItem href="/user/createQuotes">
            <span role="img" aria-label="create quote" aria-hidden="true">
              ✍️
            </span>
            <span>Create Quote</span>
          </MenuItem>

          <MenuItem href="/auth/logout">
            <span role="img" aria-label="logout" aria-hidden="true">
              🚪
            </span>
            <span>Logout</span>
          </MenuItem>
        </nav>
      </div>
    </div>
  );
}
