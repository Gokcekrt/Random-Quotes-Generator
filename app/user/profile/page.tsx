import { auth0 } from "../../../lib/auth0";

import Image from "next/image";

export default async function Profile() {
  const session = await auth0.getSession();
  const user = session?.user;

  if (!user) {
    return null;
  }

  const displayUserName = user.name === user.email ? "User" : user.name;

  return (
    <main className="flex justify-center items-start pt-12">
      <div className="bg-white my-5  max-w-md dark:bg-slate-900 rounded-[3rem] p-10 shadow-2xl  overflow-hidden">
        <div className=" gap-4 flex flex-col mx-10 items-center text-center">
          <div className="">
            <Image
              src={
                user.picture ||
                `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100' viewBox='0 0 100 100'%3E%3Ccircle cx='50' cy='50' r='50' fill='%2363b3ed'/%3E%3Cpath d='M50 45c7.5 0 13.64-6.14 13.64-13.64S57.5 17.72 50 17.72s-13.64 6.14-13.64 13.64S42.5 45 50 45zm0 6.82c-9.09 0-27.28 4.56-27.28 13.64v3.41c0 1.88 1.53 3.41 3.41 3.41h47.74c1.88 0 3.41-1.53 3.41-3.41v-3.41c0-9.08-18.19-13.64-27.28-13.64z' fill='%23fff'/%3E%3C/svg%3E`
              }
              alt={displayUserName || "User profile"}
              className="  w-28 h-28 rounded-full border-2  border-slate-900 dark:border-white object-cover shadow-md "
              width={120}
              height={120}
            />
          </div>
          <h2 className="text-2xl font-black tracking-tight text-slate-900 dark:text-white uppercase">
            {displayUserName}
          </h2>
          <div className="mt-2 inline-block px-4 py-1 rounded-full bg-indigo-50 dark:bg-indigo-900/30 border border-indigo-100 dark:border-indigo-800">
            <p className="text-xs font-bold text-indigo-600 dark:text-indigo-400">
              {user.email}
            </p>
          </div>
        </div>
        <div className="border-t-2 border-slate-100 dark:border-slate-800 mt-4 p-2 flex  justify-between gap-2 ">
          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">
            Status
          </span>
          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-green-500 flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
            Active Now
          </span>
        </div>
      </div>
    </main>
  );
}
