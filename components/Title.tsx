import React from "react";
import { JSX } from "react/jsx-dev-runtime";

interface TitleProps {
  children: React.ReactNode;
}

export function Title({ children }: TitleProps): JSX.Element {
  return <h1 className="text-xl font-semibold">{children}</h1>;
}
