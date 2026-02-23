import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Home } from './pages/Home'
import { AnimeDetail } from './pages/AnimeDetail'
import { Search } from './pages/Search'
import { Random } from './pages/Random'
import './styles.css'

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/anime/:id" element={<AnimeDetail />} />
        <Route path="/search" element={<Search />} />
        <Route path="/random" element={<Random />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
