import './PromoCard.css'

type PromoCardProps = {
  number: string
  label: string
}

function PromoCard({ number, label }: PromoCardProps) {
  return (
    <div className="promo-card">
      <span className="promo-card__number">{number}</span>
      <span className="promo-card__label">{label}</span>
    </div>
  )
}

export default PromoCard
