import { useLayoutEffect, useRef, useState } from 'react'
import { registerUser } from '../user-store.js'

function UserRegistrationModal({ isOpen, onClose, currentUser, onRegister }) {
  const dialogRef = useRef(null)
  const closeButtonRef = useRef(null)
  const nameInputRef = useRef(null)
  const submitButtonRef = useRef(null)
  const [formError, setFormError] = useState('')

  useLayoutEffect(() => {
    if (!isOpen) return undefined

    const previousFocus = document.activeElement
    const initialFocus = nameInputRef.current || closeButtonRef.current
    initialFocus?.focus()

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        onClose()
        return
      }

      if (event.key !== 'Tab') return

      const focusableElements = [
        ...dialogRef.current.querySelectorAll('button:not(:disabled), input:not(:disabled)'),
      ]
      const firstElement = focusableElements[0]
      const lastElement = focusableElements[focusableElements.length - 1]

      if (!dialogRef.current?.contains(document.activeElement)) {
        event.preventDefault()
        firstElement?.focus()
      } else if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault()
        lastElement?.focus()
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault()
        firstElement?.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      if (previousFocus instanceof HTMLElement) previousFocus.focus()
    }
  }, [isOpen, onClose])

  function handleSubmit(event) {
    event.preventDefault()
    setFormError('')

    const formData = new FormData(event.currentTarget)
    try {
      const user = registerUser({
        name: formData.get('nombre'),
        email: formData.get('gmail'),
      })
      onRegister(user)
      closeButtonRef.current?.focus()
      event.currentTarget.reset()
    } catch (error) {
      setFormError(error.message)
    }
  }

  return (
    <div
      className={`modal-overlay${isOpen ? ' active' : ''}`}
      aria-hidden={!isOpen}
      inert={!isOpen}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div
        className="user-modal"
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="userModalTitle"
      >
        <button
          className="close-modal"
          type="button"
          aria-label="Cerrar ventana"
          ref={closeButtonRef}
          onClick={onClose}
        >
          ×
        </button>
        <h3 id="userModalTitle">Mi cuenta NewStill</h3>
        {currentUser ? (
          <div className="user-account">
            <p>Hola, <strong>{currentUser.name}</strong>.</p>
            <p aria-live="polite">Tu ID único de usuario es:</p>
            <p className="user-id" aria-live="polite"><strong>{currentUser.id}</strong></p>
            <p className="user-data-notice">
              Guárdalo para identificar tu cuenta. En esta versión, el ID solo es único
              entre las cuentas guardadas en este navegador.
            </p>
          </div>
        ) : (
          <form className="user-form" onSubmit={handleSubmit}>
            <label>
              <span>Nombre</span>
              <input
                ref={nameInputRef}
                id="nombre"
                type="text"
                name="nombre"
                placeholder="Nombre completo"
                autoComplete="name"
                required
              />
            </label>
            <label>
              <span>Correo electrónico</span>
              <input
                id="gmail"
                type="email"
                name="gmail"
                placeholder="ejemplo@gmail.com"
                autoComplete="email"
                required
              />
            </label>
            <p className="user-data-notice">
              Al registrarte recibirás un ID único de 7 dígitos. Esta demostración guarda
              los datos solo en este navegador; no es un sistema de autenticación seguro.
            </p>
            <p className="user-error" role="alert">{formError}</p>
            <button className="btn btn-form" type="submit" ref={submitButtonRef}>
              Crear cuenta
            </button>
          </form>
        )}
      </div>
    </div>
  )
}

export default UserRegistrationModal
