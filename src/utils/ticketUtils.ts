import type { Ticket, TicketStatus, UserRole } from '../types'

export const statusOrder: TicketStatus[] = ['Open', 'In Progress', 'Resolved', 'Closed', 'Reopened']

export const formatDate = (value: string): string => new Date(value).toLocaleString()

export const canCustomerClose = (ticket: Ticket, role: UserRole): boolean =>
  (role === 'customer' || role === 'admin') && ticket.status === 'Resolved'

export const canCustomerReopen = (ticket: Ticket, role: UserRole): boolean =>
  (role === 'customer' || role === 'admin') && (ticket.status === 'Resolved' || ticket.status === 'Closed')

export const getNextAgentStatus = (status: TicketStatus): TicketStatus | null => {
  if (status === 'Open') return 'In Progress'
  if (status === 'In Progress') return 'Resolved'
  if (status === 'Reopened') return 'In Progress'
  return null
}
