import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Header } from '../components/Header'
import { Loader } from '../components/Loader'
import { ErrorMessage } from '../components/ErrorMessage'
import { apiClient, ApiError } from '../api/ApiClient'
import type { Anime } from '../types'

export const Search: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('')
  const [searchResults, setSearchResults] = useState<Anime[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [hasSearched, setHasSearched] = useState(false)
  const navigate = useNavigate()

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!searchQuery.trim()) return

    setLoading(true)
    setError(null)
    setHasSearched(true)

    try {
      const response = await apiClient.searchAnime(searchQuery, 1, 20)
      setSearchResults(response.Page.media as unknown as Anime[])
    } catch (err) {
      if (err instanceof ApiError) {
        setError(err.message)
      } else {
        setError('Ошибка при поиске')
      }
    } finally {
      setLoading(false)
    }
  }

  const getTitle = (anime: Anime): string => {
    return anime.title.english || anime.title.romaji || anime.title.native || 'Без названия'
  }

  return (
    <>
      <Header />
      <div className="container">
        <section className="search-filter-section">
          <h1 style={{
            fontSize: '32px',
            fontWeight: '700',
            marginBottom: '24px',
            color: '#111827'
          }}>
            Поиск аниме
          </h1>
          
          <form onSubmit={handleSearch}>
            <div className="search-bar">
              <input
                type="text"
                className="search-input"
                placeholder="Введите название аниме..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <button type="submit" className="search-button">
                Найти
              </button>
            </div>
          </form>
        </section>

        {loading && <Loader />}
        {error && <ErrorMessage message={error} />}

        {!loading && hasSearched && searchResults.length === 0 && (
          <div style={{
            textAlign: 'center',
            padding: '40px',
            color: '#6b7280'
          }}>
            Ничего не найдено. Попробуйте другой запрос.
          </div>
        )}

        {!loading && searchResults.length > 0 && (
          <div style={{ marginTop: '40px' }}>
            <h2 style={{
              fontSize: '24px',
              fontWeight: '600',
              marginBottom: '20px',
              color: '#111827'
            }}>
              Результаты поиска ({searchResults.length})
            </h2>
            
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
              gap: '24px'
            }}>
              {searchResults.map((anime) => (
                <div
                  key={anime.id}
                  onClick={() => navigate(`/anime/${anime.id}`)}
                  style={{
                    backgroundColor: '#fff',
                    borderRadius: '12px',
                    overflow: 'hidden',
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-8px)'
                    e.currentTarget.style.boxShadow = '0 8px 16px rgba(0,0,0,0.2)'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)'
                    e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.1)'
                  }}
                >
                  <div style={{
                    width: '100%',
                    height: '280px',
                    overflow: 'hidden',
                    backgroundColor: anime.coverImage.color || '#f3f4f6'
                  }}>
                    <img
                      src={anime.coverImage.large}
                      alt={getTitle(anime)}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover'
                      }}
                    />
                  </div>
                  <div style={{ padding: '16px' }}>
                    <div style={{
                      fontSize: '16px',
                      fontWeight: '600',
                      color: '#111827',
                      marginBottom: '8px',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      display: '-webkit-box',
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: 'vertical',
                      minHeight: '48px'
                    }}>
                      {getTitle(anime)}
                    </div>
                    <div style={{
                      fontSize: '14px',
                      color: '#6b7280',
                      marginBottom: '8px'
                    }}>
                      {anime.seasonYear || 'N/A'} • {anime.episodes ? `${anime.episodes} эп.` : 'N/A'}
                    </div>
                    {anime.averageScore && (
                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '4px',
                        fontSize: '14px',
                        color: '#10b981',
                        fontWeight: '600'
                      }}>
                        ★ {anime.averageScore}%
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  )
}
