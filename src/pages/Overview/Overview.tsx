import Footer from '../../components/Footer/Footer'
import PromoCard from '../../components/PromoCard/PromoCard'
import StepCard from '../../components/StepCard/StepCard'
import SwatchCard from '../../components/SwatchCard/SwatchCard'
import { OVERVIEW_STEPS } from '../../data/overview'
import './Overview.css'

function Overview() {
  return (
    <>
      <section
        className="overview__hero"
        id="overview"
        aria-labelledby="overview-title"
      >
        <p className="overview__eyebrow">Создано с вниманием</p>

        <div className="overview__promo">
          <PromoCard number="01" label="Исследуйте" />
        </div>

        <div className="overview__content">
          <h1 className="overview__title" id="overview-title">
            Ваш проект начинается здесь
          </h1>

          <p className="overview__lead">
            Мы соединяем функциональность, выразительный визуальный язык и
            внимание к деталям.
          </p>

          <div className="overview__actions">
            <a className="overview__cta" href="#programs">
              Подробнее
            </a>

            <div className="overview__swatches">
              <SwatchCard color="accent" />
              <SwatchCard color="primary" />
            </div>
          </div>
        </div>
      </section>

      <ul className="overview__steps" aria-label="Этапы проекта">
        {OVERVIEW_STEPS.map((step) => (
          <StepCard
            key={step.number}
            number={step.number}
            title={step.title}
          />
        ))}
      </ul>

      <Footer />
    </>
  )
}

export default Overview
