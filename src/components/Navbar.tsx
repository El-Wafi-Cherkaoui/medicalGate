import Link from "next/link";

export default function Navbar(){
    return(
        <header className="navbar">
            <Link href={"/"}>Home</Link>
            <Link href={"/rendez-vous"}>rendez-vous</Link>
            <Link href={"/dossier"}>Dossier</Link>
            <Link href={"/recommandations"}>Recomndations</Link>
        </header>
    )
}