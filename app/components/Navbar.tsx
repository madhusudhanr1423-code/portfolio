import Link from "next/link"

export default function Navbar(){
    return(
        <nav className="sticky top-0 bg-black flex justify-between items-center px-10 py-6 shadow">
            <h1 className="text-2xl font-bold">
                Madhu dev
            </h1>

            <ul className="flex gap-6">
                <li>
                    <Link href={"#about"}>About</Link>
                </li>
                 <li>
                    <Link href={"#skills"}>Skills</Link>
                </li>
                 <li>
                    <Link href={"#projects"}>Projects</Link>
                </li>
                 <li>
                    <Link href={"#contact"}>Contact</Link>
                </li>
                
            </ul>
        </nav>
    )
}