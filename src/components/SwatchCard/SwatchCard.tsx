import './SwatchCard.css'

type SwatchCardProps = {
  color: 'accent' | 'primary'
}

function SwatchCard({ color }: SwatchCardProps) {
  return (
    <div className="swatch-card" aria-hidden="true">
      <span
        className={`swatch-card__dot swatch-card__dot--${color}`}
        aria-hidden="true"
      />
    </div>
  )
}

export default SwatchCard
