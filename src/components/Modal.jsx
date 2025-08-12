import React from 'react'
import { X } from 'lucide-react'

const Modal = ({ isOpen, onClose, title, children, variant = 'default' }) => {
  if (!isOpen) return null

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose()
    }
  }

  return (
    <div className="modal-overlay" onClick={handleOverlayClick}>
      <div className={`modal-content ${
        variant === 'confirmation' ? 'max-w-sm' : 
        variant === 'settings' ? 'max-w-2xl' : 'max-w-md'
      }`}>
        <div className="flex items-center justify-between mb-md">
          <h2 className="text-lg font-semibold text-text-primary">{title}</h2>
          <button
            onClick={onClose}
            className="p-1 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X size={20} className="text-text-secondary" />
          </button>
        </div>
        
        <div className="space-y-md">
          {children}
        </div>
      </div>
    </div>
  )
}

export default Modal