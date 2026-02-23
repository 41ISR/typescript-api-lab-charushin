import React, { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { apiClient, ApiError } from '../api/ApiClient'
import { Header } from '../components/Header'
import { Loader } from '../components/Loader'
import { ErrorMessage } from '../components/ErrorMessage'
import type { Anime } from '../types'

export const AnimeDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>()
  const [anime, setAnime] = useState<Anime | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchAnime = async () => {
      if (!id) return
      
      setLoading(true)
      setError(null)
      
      try {
        const response = await apiClient.getAnime(Number(id))
        setAnime(response.Media as unknown as Anime)
      } catch (err) {
        if (err instanceof ApiError) {
          setError(err.message)
        } else {
          setError('Произошла неизвестная ошибка')
        }
      } finally {
        setLoading(false)
      }
    }

    fetchAnime()
  }, [id])

  const getTitle = (anime: Anime): string => {
    return anime.title.english || anime.title.romaji || anime.title.native || 'Без названия'
  }

  const stripHtml = (html: string): string => {
    const tmp = document.createElement('DIV')
    tmp.innerHTML = html
    return tmp.textContent || tmp.innerText || ''
  }

  const formatDate = (date?: { year?: number; month?: number; day?: number }): string => {
    if (!date || !date.year) return 'N/A'
    const parts = [date.day, date.month, date.year].filter(Boolean)
    return parts.join('.')
  }

  return (
    <>
      <Header />
      <div className="container">
        <Link to="/" className="back-button">
          <span className="back-icon">←</span>
          Назад к главной
        </Link>

        {loading && <Loader />}
        {error && <ErrorMessage message={error} />}
        
        {!loading && !error && anime && (
          <div className="detail-page">
            {anime.bannerImage && (
              <div style={{
                width: '100%',
                height: '400px',
                marginBottom: '32px',
                borderRadius: '12px',
                overflow: 'hidden',
                position: 'relative'
              }}>
                <img
                  src={anime.bannerImage}
                  alt={getTitle(anime)}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover'
                  }}
                />
                <div style={{
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  right: 0,
                  background: 'linear-gradient(to top, rgba(0,0,0,0.8), transparent)',
                  padding: '40px 32px 24px'
                }}>
                  <h1 style={{
                    fontSize: '36px',
                    fontWeight: '700',
                    color: '#fff',
                    margin: 0
                  }}>
                    {getTitle(anime)}
                  </h1>
                </div>
              </div>
            )}

            <div className="detail-container">
              <div style={{
                display: 'grid',
                gridTemplateColumns: '300px 1fr',
                gap: '32px',
                marginBottom: '32px'
              }}>
                <div>
                  <img
                    src={anime.coverImage.extraLarge || anime.coverImage.large}
                    alt={getTitle(anime)}
                    style={{
                      width: '100%',
                      borderRadius: '12px',
                      boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                    }}
                  />
                </div>

                <div className="detail-content-section">
                  {!anime.bannerImage && (
                    <div className="detail-header">
                      <h1 className="detail-title">
                        {getTitle(anime)}
                      </h1>
                    </div>
                  )}

                  <div className="detail-meta">
                    <div className="detail-stats">
                      {anime.averageScore && (
                        <span className="stat-item">
                          <span>⭐</span>
                          <span>Рейтинг: {anime.averageScore}%</span>
                        </span>
                      )}
                      {anime.popularity && (
                        <span className="stat-item">
                          <span>👥</span>
                          <span>Популярность: {anime.popularity.toLocaleString()}</span>
                        </span>
                      )}
                      {anime.favourites && (
                        <span className="stat-item">
                          <span>❤️</span>
                          <span>В избранном: {anime.favourites.toLocaleString()}</span>
                        </span>
                      )}
                    </div>
                  </div>

                  {anime.description && (
                    <div className="detail-section">
                      <h2 className="section-title">Описание</h2>
                      <div className="detail-description">
                        <p>{stripHtml(anime.description)}</p>
                      </div>
                    </div>
                  )}

                  {anime.genres && anime.genres.length > 0 && (
                    <div className="detail-section">
                      <h2 className="section-title">Жанры</h2>
                      <div className="detail-tags">
                        {anime.genres.map((genre, index) => (
                          <span key={index} className="tag">
                            {genre}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="detail-section">
                    <h2 className="section-title">Информация</h2>
                    <table className="info-table">
                      <tbody>
                        <tr>
                          <th>ID</th>
                          <td>{anime.id}</td>
                        </tr>
                        <tr>
                          <th>Формат</th>
                          <td>{anime.format || 'N/A'}</td>
                        </tr>
                        <tr>
                          <th>Эпизодов</th>
                          <td>{anime.episodes || 'N/A'}</td>
                        </tr>
                        {anime.duration && (
                          <tr>
                            <th>Длительность эпизода</th>
                            <td>{anime.duration} мин</td>
                          </tr>
                        )}
                        <tr>
                          <th>Статус</th>
                          <td>{anime.status || 'N/A'}</td>
                        </tr>
                        <tr>
                          <th>Сезон</th>
                          <td>{anime.season && anime.seasonYear ? `${anime.season} ${anime.seasonYear}` : 'N/A'}</td>
                        </tr>
                        <tr>
                          <th>Дата начала</th>
                          <td>{formatDate(anime.startDate)}</td>
                        </tr>
                        <tr>
                          <th>Дата окончания</th>
                          <td>{formatDate(anime.endDate)}</td>
                        </tr>
                        {anime.source && (
                          <tr>
                            <th>Источник</th>
                            <td>{anime.source}</td>
                          </tr>
                        )}
                        {anime.studios?.nodes && anime.studios.nodes.length > 0 && (
                          <tr>
                            <th>Студия</th>
                            <td>{anime.studios.nodes.map(s => s.name).join(', ')}</td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>

                  {anime.tags && anime.tags.length > 0 && (
                    <div className="detail-section">
                      <h2 className="section-title">Теги</h2>
                      <div className="detail-tags">
                        {anime.tags.slice(0, 15).map((tag) => (
                          <span key={tag.id} className="tag secondary">
                            {tag.name} {tag.rank && `(${tag.rank}%)`}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  )
}
