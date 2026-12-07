import { useEffect, useState } from 'react'
import Header from './components/Header/Header'
import SectionPlaceholder from './components/SectionPlaceholder/SectionPlaceholder'
import {
  NAVIGATION_ITEMS,
  isSectionId,
  type SectionId,
} from './data/navigation'
import Overview from './pages/Overview/Overview'
import './App.css'

function getSectionFromHash(): SectionId {
  const id = window.location.hash.slice(1)
  return isSectionId(id) ? id : 'overview'
}

function App() {
  const [activeSection, setActiveSection] = useState<SectionId>(
    getSectionFromHash,
  )

  useEffect(() => {
    const handleHashChange = () => setActiveSection(getSectionFromHash())

    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  const activeItem =
    NAVIGATION_ITEMS.find((item) => item.id === activeSection) ??
    NAVIGATION_ITEMS[0]

  return (
    <div className="app">
      <a className="skip-link" href="#main-content">
        Перейти к содержимому
      </a>

      <div className="header-shell">
        <Header activeSection={activeSection} />
      </div>

      <main
        className="container app__main"
        id="main-content"
        tabIndex={-1}
      >
        <p className="visually-hidden" aria-live="polite">
          Открыт раздел «{activeItem.label}»
        </p>
        {activeItem.id === 'overview' ? (
          <Overview />
        ) : (
          <SectionPlaceholder key={activeItem.id} section={activeItem} />
        )}
      </main>
    </div>
  )
}

export default App
