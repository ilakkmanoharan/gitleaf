import Link from "next/link"

export default function Header() {
  return (
    <header>
      <h1><Link href="/">GitLeaf 🌿</Link></h1>
      <nav>
        <Link href="/about">About</Link>
      </nav>
    </header>
  )
}
