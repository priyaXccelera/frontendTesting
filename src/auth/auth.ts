import { demoUsers } from '../data/mockData'
import type { User } from '../types'

const isBrowser = typeof window !== 'undefined'

const getStoredUsers = (): User[] => {
  if (!isBrowser) return demoUsers
  const raw = localStorage.getItem('app_users')
  if (!raw) return demoUsers
  return [...demoUsers, ...JSON.parse(raw)]
}

export const getUsers = (): User[] => getStoredUsers()

export const login = (email: string, password: string): boolean => {
  const user = getStoredUsers().find((entry) => entry.email === email && entry.password === password)
  if (!user || user.status === 'inactive') return false
  if (isBrowser) {
    localStorage.setItem('auth_token', JSON.stringify({ email: user.email, role: user.role }))
  }
  return true
}

export const signup = (name: string, email: string, password: string): User | null => {
  const users = getStoredUsers()
  if (users.some((user) => user.email === email)) return null
  const newUser: User = {
    id: crypto.randomUUID(),
    name,
    email,
    role: 'customer',
    status: 'active',
    password,
  }
  if (isBrowser) {
    const existing = JSON.parse(localStorage.getItem('app_users') || '[]') as User[]
    localStorage.setItem('app_users', JSON.stringify([...existing, newUser]))
    const managedUsers = JSON.parse(localStorage.getItem('users') || '[]') as User[]
    if (!managedUsers.some((user) => user.email === newUser.email)) {
      localStorage.setItem('users', JSON.stringify([...managedUsers, newUser]))
    }
    localStorage.setItem('auth_token', JSON.stringify({ email: newUser.email, role: newUser.role }))
  }
  return newUser
}

export const logout = (): void => {
  if (!isBrowser) return
  localStorage.removeItem('auth_token')
}

export const isAuthenticated = (): boolean => {
  if (!isBrowser) return false
  return Boolean(localStorage.getItem('auth_token'))
}

export const currentUser = (): { email: string; role: User['role'] } | null => {
  if (!isBrowser) return null
  const raw = localStorage.getItem('auth_token')
  if (!raw) return null
  return JSON.parse(raw) as { email: string; role: User['role'] }
}

export const currentRole = (): User['role'] | null => currentUser()?.role ?? null
