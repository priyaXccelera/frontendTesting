import type { Ticket } from '../types'

export const calculateResolutionSeries = (tickets: Ticket[]) => {
  const now = new Date()
  const days = Array.from({ length: 30 }, (_, index) => {
    const date = new Date(now)
    date.setDate(now.getDate() - (29 - index))
    return date
  })

  return days.map((date) => {
    const dayKey = date.toISOString().slice(0, 10)
    const resolvedTickets = tickets.filter((ticket) => ticket.resolvedAt?.startsWith(dayKey))
    const avgHours = resolvedTickets.length
      ? resolvedTickets.reduce((sum, ticket) => {
          const start = new Date(ticket.createdAt).getTime()
          const end = new Date(ticket.resolvedAt as string).getTime()
          return sum + (end - start) / 36e5
        }, 0) / resolvedTickets.length
      : 0
    return {
      day: `${date.getMonth() + 1}/${date.getDate()}`,
      avgHours: Number(avgHours.toFixed(1)),
    }
  })
}
