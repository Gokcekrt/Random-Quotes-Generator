"use client";

import { useContext, createContext, useState } from "react";

const UserContext = createContext(null);

export function UserProvider({ children }) {
  const [info, setInfo] = useState({
    username: "johndoe",
    email: "johndoe@gmail.com",
    bio: "Motivational quotes enthusiast 🌟",
    joinDate: "February 2026"

    
  });

  const [theme,setTheme]=useState("light");
  const toggleTheme=()=>{
    setTheme((prevTheme)=>(prevTheme==="light" ? "dark" : "light"));
    console.log(theme);
  }//baştan bu ayarlamayı yaptık 

  return (


    <UserContext.Provider value={{ info, setInfo, theme,toggleTheme }}>
      <div className={theme==="dark"? "dark" : ""}> 
        <div className='min-h-screen bg-[#c5c6d6] text-black dark:bg-black dark:text-white'>
                {children}
        </div>
   
      </div>
     
    </UserContext.Provider>
  );
}

export const useInfo = () => useContext(UserContext); //bu hookla istediğim yerde kullanırım
