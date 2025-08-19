"use client"
import { useTheme } from "@/store/ThemeMode";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar(){
    const pathname = usePathname()
    const {currentTheme} = useTheme()
    return(
        <header className={`navbar ${currentTheme == "light" ? "bg-amber-50" : ""}`}>
            <Link className={pathname == "/" ? "active" : ""} href={"/"}>Home</Link>
            <Link className={pathname == "/rendez-vous" ? "active" : ""} href={"/rendez-vous"}>rendez-vous</Link>
            <Link className={pathname == "/dossier" ? "active" : ""} href={"/dossier"}>Dossier</Link>
            <Link className={pathname == "/recommandations" ? "active" : ""} href={"/recommandations"}>Recomndations</Link>
        </header>
    )
}