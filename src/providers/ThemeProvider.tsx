"use client";

import { useTheme } from "@/store/ThemeMode";
import { createContext, ReactNode, useContext, useEffect } from "react";


interface ThemeContextType {
    currentTheme : "light" | "dark"
}
const ThemeContext = createContext<ThemeContextType>({currentTheme: "light"})

export default function ThemeProvider({children}: {children: ReactNode}){
    const {currentTheme} = useTheme()
    useEffect(()=>{
        document.documentElement.className = currentTheme
    })
    return(
        <ThemeContext.Provider value={{currentTheme}}>
            {children}
        </ThemeContext.Provider>
    )
}

export const useThemeContext = () => useContext(ThemeContext)