"use client";

import { useInfo } from "../UserProvider";
import { Card } from "../../components/Card";
import { JSX } from "react/jsx-dev-runtime";

export default function User(): JSX.Element {
  const { info } = useInfo();
  return (
    <main className="min-h-dvh flex items-center justify-center p-4 ">
      <Card className="items-center w-full text-center">
        <div className=" p-4 inline-block m-2 ">
          <h2 className="font-black text-2xl tracking-tight">
            User Information
          </h2>
        </div>
        <div className="space-y-2 flex flex-col align-items ">
          <span className="text-gray-400 font-medium text-md">Username : </span>
          {info.username}
          <p className="text-xs text-gray-400 uppercase tracking-widest mt-1">
            Active Member
          </p>
          <span className="text-gray-400 font-medium text-md">
            User Email:{" "}
          </span>
          {info.email}
          <span className="text-gray-400 font-medium text-md">User Bio : </span>
          {info.bio}
          <span className="text-gray-400 font-medium text-md">
            Join Date :{" "}
          </span>
          {info.joinDate}
        </div>
      </Card>
    </main>
  );
}
