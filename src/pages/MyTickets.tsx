import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Card from '../components/Card'
import Badge from '../components/Badge'
import Pagination from '../components/Pagination'
import { currentRole, currentUser } from '../auth/auth'
import { getCategories, getTicketsByCustomer, getUserByEmail } from '../data/store'
import { formatDate } from '../utils/ticketUtils'
import { paginate } from '../utils/pagination'

const MyTickets = () => {
  const role = currentRole()
  const user = currentUser()
  const profile = user ? getUserByEmail(user.email) : null
  const navigate = useNavigate()
  const categories = getCategories()

  useEffect(() => {
    if (role === 'customer') {
      document.body.classList.add('dark-theme')
      return () => document.body.classList.remove('dark-theme')
    }
    document.body.classList.remove('dark-theme')
  }, [role])

  if (role !== 'customer' || !profile) {
    return (
      <div className="p-6">
        <Card>Access denied.</Card>
      </div>
    )
  }

  const tickets = getTicketsByCustomer(profile.id)
  const [statusFilter, setStatusFilter] = useState('All')
  const [sort, setSort] = useState('Newest')
  const [page, setPage] = useState(1)

  const filtered = useMemo(() => {
    const base = statusFilter === 'All' ? tickets : tickets.filter((ticket) => ticket.status === statusFilter)
    return [...base].sort((a, b) => {
      const aDate = new Date(a.createdAt).getTime()
      const bDate = new Date(b.createdAt).getTime()
      return sort === 'Newest' ? bDate - aDate : aDate - bDate
    })
  }, [tickets, statusFilter, sort])

  const pageSize = 5
  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize))
  const paged = paginate(filtered, page, pageSize)

  const statusTone = (status: string) => {
    if (status === 'Resolved' || status === 'Closed') return 'success'
    if (status === 'In Progress') return 'primary'
    if (status === 'Reopened') return 'accent'
    return 'warning'
  }

  return (
    <div className="space-y-6 p-6">
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-semibold text-slate-800">My Tickets</h1>
        <p className="text-sm text-muted">Track progress on all of your submitted issues.</p>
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
            <label className="text-xs font-semibold uppercase text-muted">Sort</label>
            <select
              className="mt-1 w-40 rounded-lg border border-border px-3 py-2 text-sm"
              value={sort}
              onChange={(event) => setSort(event.target.value)}
            >
              {['Newest', 'Oldest'].map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>
        </div>
        {filtered.length === 0 ? (
          <div className="py-10 text-center text-sm text-muted">No tickets yet — create one.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="text-xs uppercase text-muted">
                <tr>
                  <th className="px-4 py-3">Ticket</th>
                  <th className="px-4 py-3">Category</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Created</th>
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
                      {categories.find((category) => category.id === ticket.categoryId)?.name ?? 'Uncategorized'}
                    </td>
                    <td className="px-4 py-3">
                      <Badge tone={statusTone(ticket.status)}>{ticket.status}</Badge>
                    </td>
                    <td className="px-4 py-3 text-slate-600">{formatDate(ticket.createdAt)}</td>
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

export default MyTickets
