export type UserRole = 'customer' | 'agent' | 'admin'

export type TicketStatus = 'Open' | 'In Progress' | 'Resolved' | 'Closed' | 'Reopened'

export type TicketPriority = 'Low' | 'Medium' | 'High' | 'Urgent'

export type UserStatus = 'active' | 'inactive'

export interface User {
  id: string
  name: string
  email: string
  role: UserRole
  status: UserStatus
  password: string
}

export interface Category {
  id: string
  name: string
  createdAt: string
}

export interface TicketAttachment {
  id: string
  filename: string
  uploadedAt: string
}

export interface TicketComment {
  id: string
  authorId: string
  authorRole: UserRole
  message: string
  createdAt: string
}

export interface Ticket {
  id: string
  title: string
  description: string
  categoryId: string
  priority: TicketPriority
  status: TicketStatus
  customerId: string
  assignedAgentId?: string
  createdAt: string
  updatedAt: string
  resolvedAt?: string
  closedAt?: string
  comments: TicketComment[]
  attachments: TicketAttachment[]
}

export interface ResolutionMetric {
  day: string
  avgHours: number
}
