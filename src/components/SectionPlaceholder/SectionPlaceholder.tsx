import type { NavigationItem } from '../../data/navigation'
import './SectionPlaceholder.css'

type SectionPlaceholderProps = {
  section: NavigationItem
}

function SectionPlaceholder({ section }: SectionPlaceholderProps) {
  return (
    <section
      className="section-placeholder"
      id={section.id}
      aria-labelledby={`${section.id}-title`}
    >
      <div className="section-placeholder__panel">
        <div className="section-placeholder__content">
          <span className="section-placeholder__label">Раздел сайта</span>
          <h1
            className="section-placeholder__title"
            id={`${section.id}-title`}
          >
            {section.label}
          </h1>
          <p className="section-placeholder__text">{section.description}</p>
        </div>
      </div>
    </section>
  )
}

export default SectionPlaceholder
