"use client"
import { useTheme } from "@/store/ThemeMode"
import ThemeSvg from "../svgs/ThemeSvg"

export default function ToggleThemeBtn() {
    const {currentTheme, toggleTheme} = useTheme()
    
    return(
        <button className={`top-0 right-0 p-2 cursor-pointer text-amber-50 buttonStyle2 rounded-2xl m-4 fixed ${currentTheme == "light" ? "!bg-amber-50 !text-[#3D74B6]" : ""}`} onClick={toggleTheme}>
            <ThemeSvg/>
        </button>
    )
}