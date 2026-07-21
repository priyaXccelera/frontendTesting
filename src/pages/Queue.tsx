import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Card from '../components/Card'
import Badge from '../components/Badge'
import Button from '../components/Button'
import Pagination from '../components/Pagination'
import { currentRole, currentUser } from '../auth/auth'
import { assignTicketToAgent, getCategories, getQueueTickets, getUserByEmail, getUsers } from '../data/store'
import { paginate } from '../utils/pagination'

const Queue = () => {
  const role = currentRole()
  const user = currentUser()
  const profile = user ? getUserByEmail(user.email) : null
  const navigate = useNavigate()
  const categories = getCategories()
  const users = getUsers()

  if (role !== 'agent' && role !== 'admin') {
    return (
      <div className="p-6">
        <Card>Access denied.</Card>
      </div>
    )
  }

  const [tickets, setTickets] = useState(getQueueTickets())
  const [statusFilter, setStatusFilter] = useState('All')
  const [priorityFilter, setPriorityFilter] = useState('All')
  const [categoryFilter, setCategoryFilter] = useState('All')
  const [page, setPage] = useState(1)

  const filtered = useMemo(() => {
    return tickets.filter((ticket) => {
      const statusMatch = statusFilter === 'All' || ticket.status === statusFilter
      const priorityMatch = priorityFilter === 'All' || ticket.priority === priorityFilter
      const categoryMatch = categoryFilter === 'All' || ticket.categoryId === categoryFilter
      return statusMatch && priorityMatch && categoryMatch
    })
  }, [tickets, statusFilter, priorityFilter, categoryFilter])

  const pageSize = 6
  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize))
  const paged = paginate(filtered, page, pageSize)

  const handleAssign = (ticketId: string) => {
    if (!profile) return
    assignTicketToAgent(ticketId, profile.id)
    setTickets(getQueueTickets())
  }

  return (
    <div className="space-y-6 p-6">
      <div>
        <h1 className="text-2xl font-semibold text-slate-800">Queue</h1>
        <p className="text-sm text-muted">Monitor and manage active ticket assignments.</p>
      </div>
      <Card>
        <div className="flex flex-wrap items-center gap-4 border-b border-border pb-4">
          <div>
            <label className="text-xs font-semibold uppercase text-muted">Status</label>
            <select
              className="mt-1 w-40 rounded-lg border border-border px-3 py-2 text-sm"
              value={statusFilter}
              onChange={(event) => {
                setStatusFilter(event.target.value)
                setPage(1)
              }}
            >
              {['All', 'Open', 'In Progress', 'Resolved', 'Closed', 'Reopened'].map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-xs font-semibold uppercase text-muted">Priority</label>
            <select
              className="mt-1 w-40 rounded-lg border border-border px-3 py-2 text-sm"
              value={priorityFilter}
              onChange={(event) => {
                setPriorityFilter(event.target.value)
                setPage(1)
              }}
            >
              {['All', 'Low', 'Medium', 'High', 'Urgent'].map((priority) => (
                <option key={priority} value={priority}>
                  {priority}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-xs font-semibold uppercase text-muted">Category</label>
            <select
              className="mt-1 w-48 rounded-lg border border-border px-3 py-2 text-sm"
              value={categoryFilter}
              onChange={(event) => {
                setCategoryFilter(event.target.value)
                setPage(1)
              }}
            >
              <option value="All">All</option>
              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
          </div>
        </div>
        {filtered.length === 0 ? (
          <div className="py-10 text-center text-sm text-muted">No tickets match this filter.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="text-xs uppercase text-muted">
                <tr>
                  <th className="px-4 py-3">Ticket</th>
                  <th className="px-4 py-3">Customer</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Priority</th>
                  <th className="px-4 py-3">Assigned</th>
                  <th className="px-4 py-3"></th>
                </tr>
              </thead>
              <tbody>
                {paged.map((ticket) => (
                  <tr
                    key={ticket.id}
                    className="cursor-pointer border-t border-border hover:bg-surface"
                    onClick={() => navigate(`/tickets/${ticket.id}`)}
                  >
                    <td className="px-4 py-3">
                      <div className="font-semibold text-slate-800">{ticket.title}</div>
                      <div className="text-xs text-muted">#{ticket.id}</div>
                    </td>
                    <td className="px-4 py-3 text-slate-600">
                      {users.find((entry) => entry.id === ticket.customerId)?.name ?? 'Customer'}
                    </td>
                    <td className="px-4 py-3">
                      <Badge tone={ticket.status === 'Resolved' ? 'success' : ticket.status === 'Open' ? 'warning' : 'primary'}>
                        {ticket.status}
                      </Badge>
                    </td>
                    <td className="px-4 py-3 text-slate-600">{ticket.priority}</td>
                    <td className="px-4 py-3 text-slate-600">
                      {ticket.assignedAgentId
                        ? users.find((entry) => entry.id === ticket.assignedAgentId)?.name ?? 'Assigned'
                        : 'Unassigned'}
                    </td>
                    <td className="px-4 py-3" onClick={(event) => event.stopPropagation()}>
                      {!ticket.assignedAgentId && profile && (
                        <Button
                          type="button"
                          className="bg-primary text-white hover:bg-blue-700"
                          onClick={() => handleAssign(ticket.id)}
                        >
                          Assign to me
                        </Button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        <div className="mt-6">
          <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
        </div>
      </Card>
    </div>
  )
}

export default Queue
