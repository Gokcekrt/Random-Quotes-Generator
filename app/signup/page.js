"use client";
import { Button } from "@/components/Button";

import { Card } from "@/components/Card";

export default function Signup() {
  return (
    <main className=" m-4 flex justify-center items-center">
      <div>
        <Card className=" relative min-h-[420px]">
          <div className="relative z-30">
            <form className="flex flex-col p-4 ">
              <label htmlFor="email" className="mb-2">
                Email:
              </label>
              <input
                id="email"
                className="p-2 border border-gray-200 "
                placeholder="john@example.com"
              ></input>
              <label htmlFor="password" className="mb-2">
                Password:
              </label>
              <input
                id="password"
                className="p-2 border border-gray-200 "
                placeholder="*******"
              ></input>
              <Button variant="secondary" type="submit" className="mt-2">
                Log in
              </Button>
            </form>
          </div>
        </Card>
      </div>
    </main>
  );
}
