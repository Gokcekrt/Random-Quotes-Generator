"use client";

import { useContext, createContext, useState } from "react";

const UserContext = createContext(null);

interface UserProviderProps {
  children: React.ReactNode;
}

interface UserContextType {
  theme: string;
  toggleTheme: () => void;
}

export function UserProvider({ children }: UserProviderProps) {
  const [theme, setTheme] = useState<string>("light");
  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === "light" ? "dark" : "light"));
  }; //baştan bu ayarlamayı yaptık

  return (
    <UserContext.Provider value={{ theme, toggleTheme } as UserContextType}>
      {" "}
      <div className={theme === "dark" ? "dark" : ""}>
        <div className="min-h-screen bg-[#c5c6d6] text-black dark:bg-black dark:text-white">
          {children}
        </div>
      </div>
    </UserContext.Provider>
  );
}

export const useInfo = () => useContext(UserContext); //bu hookla istediğim yerde kullanırım
