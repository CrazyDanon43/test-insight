import { useEffect, useRef, useState } from 'react'
import { NAVIGATION_ITEMS, type SectionId } from '../../data/navigation'
import './Header.css'

type HeaderProps = {
  activeSection: SectionId
}

function Header({ activeSection }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const headerRef = useRef<HTMLElement>(null)
  const menuButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!isMenuOpen) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return

      setIsMenuOpen(false)
      menuButtonRef.current?.focus()
    }

    const handlePointerDown = (event: PointerEvent) => {
      if (!(event.target instanceof Node)) return
      if (!headerRef.current?.contains(event.target)) setIsMenuOpen(false)
    }

    document.addEventListener('keydown', handleKeyDown)
    document.addEventListener('pointerdown', handlePointerDown)

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.removeEventListener('pointerdown', handlePointerDown)
    }
  }, [isMenuOpen])

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 1180px)')
    const closeMenu = () => {
      if (desktop.matches) setIsMenuOpen(false)
    }

    desktop.addEventListener('change', closeMenu)
    return () => desktop.removeEventListener('change', closeMenu)
  }, [])

  const closeMenu = () => setIsMenuOpen(false)

  return (
    <header className="header" ref={headerRef}>
      <div className="header__inner">
        <a
          className="header__logo"
          href="#overview"
          aria-label="INSIGHT — на главную"
          onClick={closeMenu}
        >
          INSIGHT
        </a>

        <nav className="header__nav" aria-label="Основная навигация">
          <ul className="header__nav-list">
            {NAVIGATION_ITEMS.map((item) => {
              const isActive = item.id === activeSection

              return (
                <li key={item.id}>
                  <a
                    className={
                      isActive
                        ? 'header__nav-link header__nav-link--active'
                        : 'header__nav-link'
                    }
                    href={`#${item.id}`}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    {item.label}
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="header__actions">
          <a className="header__cta" href="#contact" onClick={closeMenu}>
            Выбрать
          </a>

          <button
            className="header__menu-button"
            type="button"
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={isMenuOpen ? 'Закрыть меню' : 'Открыть меню'}
            onClick={() => setIsMenuOpen((open) => !open)}
            ref={menuButtonRef}
          >
            <span className="header__menu-icon" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
          </button>
        </div>
      </div>

      <nav
        id="mobile-navigation"
        className="header__mobile-nav"
        aria-label="Мобильная навигация"
        hidden={!isMenuOpen}
      >
        <ul className="header__mobile-list">
          {NAVIGATION_ITEMS.map((item) => {
            const isActive = item.id === activeSection

            return (
              <li key={item.id}>
                <a
                  className={
                    isActive
                      ? 'header__mobile-link header__mobile-link--active'
                      : 'header__mobile-link'
                  }
                  href={`#${item.id}`}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={closeMenu}
                >
                  {item.label}
                </a>
              </li>
            )
          })}
        </ul>

        <a className="header__mobile-cta" href="#contact" onClick={closeMenu}>
          Выбрать
        </a>
      </nav>
    </header>
  )
}

export default Header
