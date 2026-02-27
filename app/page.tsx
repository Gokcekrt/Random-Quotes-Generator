import { JSX } from "react/jsx-dev-runtime";
import HomeClient from "./HomeClient";
import { auth0 } from "../lib/auth0";
import LoginButton from "../components/LoginButton";

export default async function Home(): Promise<JSX.Element> {
  const session = await auth0.getSession();
  const user = session?.user;
  return (
    // JSX
    <main className="min-h-dvh flex flex-col items-center mt-12">
      <div className="">
        {user ? (
          <HomeClient />
        ) : (
          <>
            <div className=" gap-4 text-center rounded-xl flex flex-col  bg-transparent p-4 mb-4 tracking-widest text-black dark:text-[#f6f8fa]  uppercase font-bold">
              <h1 className="text-6xl font-black tracking-tighter text-indigo-600 dark:text-indigo-400">
                Welcome!
              </h1>
              <p className="text-xl font-medium text-gray-500 dark:text-gray-400 tracking-wide uppercase">
                Get Started ✨ to see your quotes!
              </p>
            </div>

            <LoginButton />
          </>
        )}
      </div>
    </main>
  );
}
