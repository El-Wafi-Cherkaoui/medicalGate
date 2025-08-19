"use client"
import { useTheme } from "@/store/ThemeMode";
import { ReactNode } from "react";

export default function LandPage({children}: {children: ReactNode}) {
    const {currentTheme} = useTheme()
    return(
        <div className="landPage">
            <div className={`container ${currentTheme == "dark" ? "!bg-black border-none !shadow-none" : ""} `}>
              {children}
            </div>
        </div>
    )
}