"use client"
import { useTheme } from "@/store/ThemeMode"
import ThemeSvg from "../svgs/ThemeSvg"

export default function ToggleThemeBtn() {
    const {currentTheme, toggleTheme} = useTheme()
    
    return(
        <button className="absolute top-0 right-0 p-2 cursor-pointer text-amber-50 buttonStyle2 rounded-2xl m-4" onClick={toggleTheme}>
            <ThemeSvg/>
        </button>
    )
}