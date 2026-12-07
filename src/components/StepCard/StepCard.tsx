import './StepCard.css'

type StepCardProps = {
  number: string
  title: string
}

function StepCard({ number, title }: StepCardProps) {
  return (
    <li className="step-card">
      <span className="step-card__number">{number}</span>
      <h2 className="step-card__title">{title}</h2>
    </li>
  )
}

export default StepCard
