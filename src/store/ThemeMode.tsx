import {create} from "zustand"
interface ThemeSlice {
    currentTheme : "light" | "dark"
    toggleTheme : ()=> void
}
export const useTheme = create<ThemeSlice>((set)=> {
    return {
        currentTheme: "light",
        toggleTheme: () => set((state)=> ({
            currentTheme: state.currentTheme == "light" ? "dark" : "light"
        }))
    }}
)