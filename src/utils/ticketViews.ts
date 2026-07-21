import type { Ticket } from '../types'

export const statusOptions = ['Open', 'In Progress', 'Resolved', 'Closed', 'Reopened'] as const

export const priorityOptions = ['Low', 'Medium', 'High', 'Urgent'] as const

export const isTicketResolved = (ticket: Ticket): boolean => ticket.status === 'Resolved'
