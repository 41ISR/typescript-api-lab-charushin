import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Header } from '../components/Header'
import { Loader } from '../components/Loader'
import { ErrorMessage } from '../components/ErrorMessage'
import { apiClient, ApiError } from '../api/ApiClient'
import type { Anime } from '../types'

export const Home: React.FC = () => {
  const [animeId, setAnimeId] = useState('')
  const [popularAnime, setPopularAnime] = useState<Anime[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [displayCount, setDisplayCount] = useState(20)
  const navigate = useNavigate()

  useEffect(() => {
    const fetchPopularAnime = async () => {
      try {
        setLoading(true)
        const response = await apiClient.getPopularAnime(1, 50)
        setPopularAnime(response.Page.media as unknown as Anime[])
      } catch (err) {
        if (err instanceof ApiError) {
          setError(err.message)
        } else {
          setError('Не удалось загрузить популярные аниме')
        }
      } finally {
        setLoading(false)
      }
    }

    fetchPopularAnime()
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (animeId.trim()) {
      navigate(`/anime/${animeId}`)
    }
  }

  const getTitle = (anime: Anime): string => {
    return anime.title.english || anime.title.romaji || anime.title.native || 'Без названия'
  }

  return (
    <>
      <Header />
      <div className="container">
        <div style={{
          textAlign: 'center',
          padding: '60px 20px'
        }}>
          <h1 style={{
            fontSize: '48px',
            fontWeight: '700',
            marginBottom: '16px',
            color: '#111827'
          }}>
            Добро пожаловать в AniList Browser
          </h1>
          <p style={{
            fontSize: '20px',
            color: '#6b7280',
            marginBottom: '40px'
          }}>
            Найдите информацию о любом аниме по его ID
          </p>

          <form onSubmit={handleSubmit} style={{
            maxWidth: '600px',
            margin: '0 auto 60px'
          }}>
            <div style={{
              display: 'flex',
              gap: '12px'
            }}>
              <input
                type="number"
                value={animeId}
                onChange={(e) => setAnimeId(e.target.value)}
                placeholder="Введите ID аниме (например, 1)"
                style={{
                  flex: 1,
                  padding: '16px',
                  fontSize: '16px',
                  border: '2px solid #e5e7eb',
                  borderRadius: '8px',
                  outline: 'none'
                }}
              />
              <button
                type="submit"
                style={{
                  padding: '16px 32px',
                  fontSize: '16px',
                  fontWeight: '600',
                  backgroundColor: '#4F46E5',
                  color: 'white',
                  border: 'none',
                  borderRadius: '8px',
                  cursor: 'pointer'
                }}
              >
                Найти
              </button>
            </div>
          </form>

          <div>
            <h2 style={{
              fontSize: '24px',
              fontWeight: '600',
              marginBottom: '24px',
              color: '#111827'
            }}>
              Топ-50 популярных аниме {!loading && `(показано ${Math.min(displayCount, popularAnime.length)} из ${popularAnime.length})`}
            </h2>

            {loading && <Loader />}
            {error && <ErrorMessage message={error} />}

            {!loading && !error && (
              <>
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
                  gap: '24px',
                  maxWidth: '1200px',
                  margin: '0 auto'
                }}>
                  {popularAnime.slice(0, displayCount).map((anime) => (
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

              {displayCount < popularAnime.length && (
                <div style={{
                  textAlign: 'center',
                  marginTop: '40px'
                }}>
                  <button
                    onClick={() => setDisplayCount(prev => Math.min(prev + 20, popularAnime.length))}
                    style={{
                      padding: '16px 48px',
                      fontSize: '16px',
                      fontWeight: '600',
                      backgroundColor: '#4F46E5',
                      color: 'white',
                      border: 'none',
                      borderRadius: '8px',
                      cursor: 'pointer',
                      transition: 'all 0.2s'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = '#4338CA'
                      e.currentTarget.style.transform = 'scale(1.05)'
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = '#4F46E5'
                      e.currentTarget.style.transform = 'scale(1)'
                    }}
                  >
                    Показать еще ({Math.min(20, popularAnime.length - displayCount)})
                  </button>
                </div>
              )}
            </>
            )}
          </div>
        </div>
      </div>
    </>
  )
}
