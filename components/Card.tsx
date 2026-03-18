import React from "react";

interface CardProps {
  children: React.ReactNode; //içine herhangi bir React öğesi alabilir title, text, button gibi
  className?: string;
}

export function Card({ children, className = "" }: CardProps) {
  return (
    <div
      className={`
        w-full max-w-2xl rounded-2xl p-10  flex flex-col
        bg-white text-slate-900
        shadow-[0_0_40px_rgba(99,102,241,0.35)]
        dark:bg-white/5 dark:text-slate-100 dark:border dark:border-white/10
        
        ${className}
      `}
    >
      {children}
    </div>
  );
}
