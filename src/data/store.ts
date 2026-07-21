import { mockCategories, mockTickets, demoUsers } from './mockData'
import type { Category, Ticket, TicketComment, TicketPriority, TicketStatus, User, UserRole } from '../types'

const isBrowser = typeof window !== 'undefined'

const seedOnce = <T,>(key: string, data: T): T => {
  if (!isBrowser) return data
  const existing = localStorage.getItem(key)
  if (existing) return JSON.parse(existing) as T
  localStorage.setItem(key, JSON.stringify(data))
  return data
}

const loadTickets = (): Ticket[] => seedOnce('tickets', mockTickets)
const loadCategories = (): Category[] => seedOnce('categories', mockCategories)
const loadUsers = (): User[] => seedOnce('users', demoUsers)

export const getTickets = (): Ticket[] => loadTickets()

export const getTicket = (id: string): Ticket | undefined => loadTickets().find((ticket) => ticket.id === id)

export const createTicket = (input: Omit<Ticket, 'id' | 'createdAt' | 'updatedAt' | 'comments' | 'attachments'> & {
  description: string
  comments?: TicketComment[]
  attachments?: Ticket['attachments']
}): Ticket => {
  const tickets = loadTickets()
  const ticket: Ticket = {
    id: crypto.randomUUID(),
    title: input.title,
    description: input.description,
    categoryId: input.categoryId,
    priority: input.priority,
    status: input.status,
    customerId: input.customerId,
    assignedAgentId: input.assignedAgentId,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    comments: input.comments ?? [],
    attachments: input.attachments ?? [],
  }
  tickets.unshift(ticket)
  if (isBrowser) localStorage.setItem('tickets', JSON.stringify(tickets))
  return ticket
}

export const updateTicket = (id: string, updates: Partial<Ticket>): Ticket | undefined => {
  const tickets = loadTickets()
  const index = tickets.findIndex((ticket) => ticket.id === id)
  if (index === -1) return undefined
  const updated: Ticket = { ...tickets[index], ...updates, updatedAt: new Date().toISOString() }
  tickets[index] = updated
  if (isBrowser) localStorage.setItem('tickets', JSON.stringify(tickets))
  return updated
}

export const addTicketComment = (ticketId: string, comment: TicketComment): Ticket | undefined => {
  const ticket = getTicket(ticketId)
  if (!ticket) return undefined
  const updated = updateTicket(ticketId, {
    comments: [...ticket.comments, comment],
  })
  return updated
}

export const addTicketAttachment = (ticketId: string, filename: string): Ticket | undefined => {
  const ticket = getTicket(ticketId)
  if (!ticket) return undefined
  const attachments = [
    ...ticket.attachments,
    {
      id: crypto.randomUUID(),
      filename,
      uploadedAt: new Date().toISOString(),
    },
  ]
  return updateTicket(ticketId, { attachments })
}

export const getCategories = (): Category[] => loadCategories()

export const createCategory = (name: string): Category => {
  const categories = loadCategories()
  const category: Category = {
    id: crypto.randomUUID(),
    name,
    createdAt: new Date().toISOString(),
  }
  categories.unshift(category)
  if (isBrowser) localStorage.setItem('categories', JSON.stringify(categories))
  return category
}

export const updateCategory = (id: string, name: string): Category | undefined => {
  const categories = loadCategories()
  const index = categories.findIndex((category) => category.id === id)
  if (index === -1) return undefined
  categories[index] = { ...categories[index], name }
  if (isBrowser) localStorage.setItem('categories', JSON.stringify(categories))
  return categories[index]
}

export const deleteCategory = (id: string): void => {
  const categories = loadCategories().filter((category) => category.id !== id)
  if (isBrowser) localStorage.setItem('categories', JSON.stringify(categories))
}

export const getUsers = (): User[] => loadUsers()

export const getUserByEmail = (email: string): User | undefined => loadUsers().find((user) => user.email === email)

export const createUser = (input: {
  name: string
  email: string
  role: UserRole
  password: string
}): User => {
  const users = loadUsers()
  const user: User = {
    id: crypto.randomUUID(),
    name: input.name,
    email: input.email,
    role: input.role,
    password: input.password,
    status: 'active',
  }
  users.unshift(user)
  if (isBrowser) {
    localStorage.setItem('users', JSON.stringify(users))
    const existingAuthUsers = JSON.parse(localStorage.getItem('app_users') || '[]') as User[]
    localStorage.setItem('app_users', JSON.stringify([...existingAuthUsers, user]))
  }
  return user
}

export const updateUserStatus = (id: string, status: User['status']): User | undefined => {
  const users = loadUsers()
  const index = users.findIndex((user) => user.id === id)
  if (index === -1) return undefined
  users[index] = { ...users[index], status }
  if (isBrowser) {
    localStorage.setItem('users', JSON.stringify(users))
    const existingAuthUsers = JSON.parse(localStorage.getItem('app_users') || '[]') as User[]
    const authUpdated = existingAuthUsers.map((user) => (user.id === id ? { ...user, status } : user))
    localStorage.setItem('app_users', JSON.stringify(authUpdated))
  }
  return users[index]
}

export const getTicketsByCustomer = (customerId: string): Ticket[] =>
  loadTickets().filter((ticket) => ticket.customerId === customerId)

export const getQueueTickets = (): Ticket[] => loadTickets()

export const setTicketStatus = (ticketId: string, status: TicketStatus): Ticket | undefined =>
  updateTicket(ticketId, { status })

export const assignTicketToAgent = (ticketId: string, agentId: string): Ticket | undefined =>
  updateTicket(ticketId, { assignedAgentId: agentId, status: 'In Progress' })

export const updateTicketPriority = (ticketId: string, priority: TicketPriority): Ticket | undefined =>
  updateTicket(ticketId, { priority })
