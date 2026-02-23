import React from 'react'
import { Link } from 'react-router-dom'

export const Header: React.FC = () => {
  return (
    <header className="header">
      <div className="header-content">
        <Link to="/" className="logo">
          AniList Browser
        </Link>
        <nav className="header-nav">
          <Link to="/" className="nav-link">
            Главная
          </Link>
          <Link to="/search" className="nav-link">
            Поиск
          </Link>
          <Link to="/random" className="nav-link">
            Случайное аниме
          </Link>
        </nav>
      </div>
    </header>
  )
}
