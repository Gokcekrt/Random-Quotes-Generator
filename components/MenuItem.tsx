import Link from "next/link";
import { JSX } from "react";

export interface MenuItemsProps {
  className?: string;
  href: string;
  children: React.ReactNode;
}

export function MenuItem({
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
