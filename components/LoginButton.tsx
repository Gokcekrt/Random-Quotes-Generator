"use client";

import Link from "next/link";
import { Button } from "@/components/Button";

export default function LoginButton() {
  return (
    <Button
      asChild
      variant="secondary"
      className="w-full rounded-xl tracking-wider text-center uppercase font-bold"
    >
      <Link href="/auth/login" className="w-full">
        LOGIN
      </Link>
    </Button>
  );
}
