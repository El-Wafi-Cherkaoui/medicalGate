"use client"
import { useTheme } from "@/store/ThemeMode"

export default function ToggleThemeBtn() {
    const {currentTheme, toggleTheme} = useTheme()
    
    return(
        <button className="absolute top-0 right-0 p-2 cursor-pointer border rounded" onClick={toggleTheme}>Toggle</button>
    )
}