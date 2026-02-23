import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Header } from '../components/Header'
import { Loader } from '../components/Loader'
import { apiClient } from '../api/ApiClient'
import type { Anime } from '../types'

export const Random: React.FC = () => {
  const navigate = useNavigate()
  const [isAnimating, setIsAnimating] = useState(false)
  const [popularAnime, setPopularAnime] = useState<Anime[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchPopular = async () => {
      try {
        const response = await apiClient.getPopularAnime(1, 50)
        setPopularAnime(response.Page.media as unknown as Anime[])
      } catch (err) {
        console.error('Failed to load popular anime:', err)
      } finally {
        setLoading(false)
      }
    }

    fetchPopular()
  }, [])

  const handleRandomClick = () => {
    if (popularAnime.length === 0) return

    setIsAnimating(true)
    
    setTimeout(() => {
      const randomAnime = popularAnime[Math.floor(Math.random() * popularAnime.length)]
      navigate(`/anime/${randomAnime.id}`)
    }, 500)
  }

  return (
    <>
      <Header />
      <div className="container">
        <div style={{
          textAlign: 'center',
          padding: '80px 20px',
          maxWidth: '800px',
          margin: '0 auto'
        }}>
          <div style={{
            fontSize: '80px',
            marginBottom: '24px',
            animation: isAnimating ? 'spin 0.5s linear' : 'none'
          }}>
            🎲
          </div>
          
          <h1 style={{
            fontSize: '48px',
            fontWeight: '700',
            marginBottom: '16px',
            color: '#111827'
          }}>
            Случайное аниме
          </h1>
          
          <p style={{
            fontSize: '20px',
            color: '#6b7280',
            marginBottom: '40px'
          }}>
            Нажмите на кнопку, чтобы открыть случайное популярное аниме
          </p>

          {loading ? (
            <Loader />
          ) : (
            <button
              onClick={handleRandomClick}
              disabled={isAnimating || popularAnime.length === 0}
              style={{
                padding: '20px 48px',
                fontSize: '20px',
                fontWeight: '600',
                backgroundColor: isAnimating ? '#9ca3af' : '#4F46E5',
                color: 'white',
                border: 'none',
                borderRadius: '12px',
                cursor: isAnimating || popularAnime.length === 0 ? 'not-allowed' : 'pointer',
                transition: 'all 0.2s',
                transform: isAnimating ? 'scale(0.95)' : 'scale(1)'
              }}
              onMouseEnter={(e) => {
                if (!isAnimating && popularAnime.length > 0) {
                  e.currentTarget.style.backgroundColor = '#4338CA'
                  e.currentTarget.style.transform = 'scale(1.05)'
                }
              }}
              onMouseLeave={(e) => {
                if (!isAnimating && popularAnime.length > 0) {
                  e.currentTarget.style.backgroundColor = '#4F46E5'
                  e.currentTarget.style.transform = 'scale(1)'
                }
              }}
            >
              {isAnimating ? 'Загрузка...' : 'Показать случайное аниме'}
            </button>
          )}

          <div style={{
            marginTop: '60px',
            padding: '24px',
            backgroundColor: '#f9fafb',
            borderRadius: '12px',
            border: '1px solid #e5e7eb'
          }}>
            <h3 style={{
              fontSize: '18px',
              fontWeight: '600',
              marginBottom: '12px',
              color: '#111827'
            }}>
              ℹ️ Информация
            </h3>
            <p style={{
              fontSize: '16px',
              color: '#6b7280',
              lineHeight: '1.6'
            }}>
              Эта функция выбирает случайное аниме из топ-50 самых популярных тайтлов на AniList. 
              Отличный способ открыть для себя что-то новое!
            </p>
          </div>
        </div>
      </div>
      
      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </>
  )
}
