"use client";
import { Button } from "@/components/Button";
import Image from "next/image";

import { Card } from "@/components/Card";

export default function Signup() {
  return (
    <main className=" m-4 flex justify-center items-center">
      <div>
        <Card className="overflow-hidden relative min-h-[420px]">
          <Image
            src="/signup-image.jpg"
            alt="signup background"
            className="object-cover opacity-25"
            fill
          />
          <div className="relative z-30">
            <h2 className="font-extrabold text-xl">QUOTE GENERATOR</h2>
            <form className="flex flex-col p-4 ">
              <label for="username" className="mb-2">
                Username:
              </label>
              <input
                id="username"
                className="p-4 border border-gray-200 rounded-2xl"
                placeholder="username"
              ></input>
              <label for="password" className="mb-2">
                Password:
              </label>
              <input
                id="password"
                className="p-4 border border-gray-200 rounded-2xl"
                placeholder="*******"
              ></input>
              <Button variant="secondary" type="submit" className="mt-2">
                Log in
              </Button>
            </form>

            <p className="p-4">Don't have an account?</p>
          </div>
        </Card>
      </div>
    </main>
  );
}
