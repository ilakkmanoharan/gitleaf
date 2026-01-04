import Link from "next/link"
import { Card as CardType } from "@/types/content"

export default function Card({ title, summary, date, slug }: CardType) {
  return (
    <div className="card">
      <h3>{title}</h3>
      <small>{date}</small>
      <p>{summary}</p>
      <Link href={`/blog/${slug}`}>Read →</Link>
    </div>
  )
}
