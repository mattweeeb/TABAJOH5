const USERS_STORAGE_KEY = 'newstill.users.v1'
const CURRENT_USER_STORAGE_KEY = 'newstill.current-user-id.v1'
const USER_ID_MIN = 1_000_000
const USER_ID_RANGE = 9_000_000

function readUsers() {
  const storedUsers = window.localStorage.getItem(USERS_STORAGE_KEY)
  if (storedUsers === null) return []

  let users
  try {
    users = JSON.parse(storedUsers)
  } catch {
    throw new Error('No se pudieron leer las cuentas guardadas en este navegador.')
  }

  const ids = new Set()
  const emails = new Set()
  const hasInvalidUser =
    !Array.isArray(users) ||
    users.some((user) => {
      if (
        !user ||
        typeof user.id !== 'string' ||
        !/^\d{7}$/.test(user.id) ||
        typeof user.name !== 'string' ||
        typeof user.email !== 'string' ||
        ids.has(user.id) ||
        emails.has(user.email.toLowerCase())
      ) {
        return true
      }

      ids.add(user.id)
      emails.add(user.email.toLowerCase())
      return false
    })

  if (hasInvalidUser) {
    throw new Error('Las cuentas guardadas en este navegador tienen un formato inválido.')
  }

  return users
}

function createUniqueId(users) {
  if (typeof window.crypto?.getRandomValues !== 'function') {
    throw new Error('Este navegador no permite generar un ID seguro.')
  }

  const usedIds = new Set(users.map((user) => user.id))
  const values = new Uint32Array(1)
  const maxUnbiasedValue = Math.floor(2 ** 32 / USER_ID_RANGE) * USER_ID_RANGE

  for (let attempt = 0; attempt < 128; attempt += 1) {
    window.crypto.getRandomValues(values)
    if (values[0] >= maxUnbiasedValue) continue

    const id = String(USER_ID_MIN + (values[0] % USER_ID_RANGE))
    if (!usedIds.has(id)) return id
  }

  throw new Error('No se pudo generar un ID disponible. Inténtalo de nuevo.')
}

export function getCurrentUser() {
  const currentUserId = window.localStorage.getItem(CURRENT_USER_STORAGE_KEY)
  if (currentUserId === null) return null

  const user = readUsers().find((storedUser) => storedUser.id === currentUserId)
  if (!user) {
    throw new Error('La cuenta activa ya no existe en este navegador. Regístrala de nuevo.')
  }

  return user
}

export function registerUser({ name, email }) {
  const users = readUsers()
  const normalizedName = name.trim()
  const normalizedEmail = email.trim().toLowerCase()

  if (!normalizedName || !normalizedEmail) {
    throw new Error('Ingresa un nombre y un correo electrónico válidos.')
  }

  if (users.some((user) => user.email.toLowerCase() === normalizedEmail)) {
    throw new Error('Ya existe una cuenta guardada con ese correo en este navegador.')
  }

  const user = {
    id: createUniqueId(users),
    name: normalizedName,
    email: normalizedEmail,
    createdAt: new Date().toISOString(),
  }

  window.localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify([...users, user]))
  window.localStorage.setItem(CURRENT_USER_STORAGE_KEY, user.id)
  return user
}
