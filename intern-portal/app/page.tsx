import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main>
      
      <p><Link href="/home">Home</Link></p>
      <Link href="/about">About</Link>
      <p><Link href="/contact">Contact</Link></p>
      <img src="https://3cix.com/wp-content/uploads/2024/07/3CIX-Vibrant-Color.svg"></img>
      </main>
    
  )
}
