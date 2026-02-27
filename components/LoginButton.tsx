"use client";

import Link from "next/link";
import { Button } from "./Button";

export default function LoginButton() {
  return (
    <Button
      asChild
      variant="secondary"
      className="w-full rounded-xl tracking-wider"
    >
      <Link href="/api/auth/login" className="w-full">
        LOGIN
      </Link>
    </Button>
  );
}
