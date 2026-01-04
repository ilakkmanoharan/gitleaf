import Card from "./Card"
import { Card as CardType } from "@/types/content"

export default function CardGrid({ cards }: { cards: CardType[] }) {
  return (
    <div className="card-grid">
      {cards.map(card => (
        <Card key={card.slug} {...card} />
      ))}
    </div>
  )
}

