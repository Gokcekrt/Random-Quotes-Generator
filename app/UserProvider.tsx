"use client";

import { useContext, createContext, useState } from "react";

interface UserInfo {
  username: string;
  email: string;
  bio: string;
  joinDate: string;
}

const UserContext = createContext(null);

interface UserProviderProps {
  children: React.ReactNode;
}

interface UserContextType {
  info: UserInfo;
  setInfo: React.Dispatch<React.SetStateAction<UserInfo>>; //setınfoya hover yaparsan bu tanım çıkıyor
  theme: string;
  toggleTheme: () => void;
}

export function UserProvider({ children }: UserProviderProps) {
  const [info, setInfo] = useState<UserInfo>({
    username: "johndoe",
    email: "johndoe@gmail.com",
    bio: "Motivational quotes enthusiast 🌟",
    joinDate: "February 2026",
  });

  const [theme, setTheme] = useState<string>("light");
  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === "light" ? "dark" : "light"));
  }; //baştan bu ayarlamayı yaptık

  return (
    <UserContext.Provider
      value={{ info, setInfo, theme, toggleTheme } as UserContextType}
    >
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
