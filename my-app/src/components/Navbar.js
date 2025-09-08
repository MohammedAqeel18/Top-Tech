import Link from "next/link";

export default function Navbar(){
  return(
    <nav className="bg-green-300 p-4 shadow-md space-x-6 flex items-center justify-between">
    
    <h1 className="font-bold text-xl"> Logo </h1>
    <div className="space-x-6"> 
    <Link href="/"> Home</Link> 
    <Link href="/about"> About us</Link>
    <Link href="/contact"> Contact us</Link> 
    </div>
    </nav>
  )
}