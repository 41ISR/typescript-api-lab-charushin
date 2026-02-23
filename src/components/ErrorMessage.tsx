import React from 'react'

interface ErrorMessageProps {
  message: string
}

export const ErrorMessage: React.FC<ErrorMessageProps> = ({ message }) => {
  return (
    <div style={{
      backgroundColor: '#fee2e2',
      border: '1px solid #ef4444',
      borderRadius: '8px',
      padding: '16px',
      margin: '20px 0',
      color: '#991b1b'
    }}>
      <strong>Ошибка:</strong> {message}
    </div>
  )
}
