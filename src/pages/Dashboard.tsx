import { BarChart, Bar, CartesianGrid, ResponsiveContainer, XAxis, YAxis, Tooltip } from 'recharts'
import Card from '../components/Card'
import StatCard from '../components/StatCard'
import { currentRole } from '../auth/auth'
import { getCategories, getTickets } from '../data/store'
import { calculateResolutionSeries } from '../utils/dashboard'
import Badge from '../components/Badge'

const Dashboard = () => {
  const role = currentRole()
  if (role !== 'admin') {
    return (
      <div className="p-6">
        <Card>Access denied.</Card>
      </div>
    )
  }

  const tickets = getTickets()
  const categories = getCategories()
  const statusCounts = tickets.reduce<Record<string, number>>((acc, ticket) => {
    acc[ticket.status] = (acc[ticket.status] || 0) + 1
    return acc
  }, {})

  const priorityCounts = tickets.reduce<Record<string, number>>((acc, ticket) => {
    acc[ticket.priority] = (acc[ticket.priority] || 0) + 1
    return acc
  }, {})

  const categoryCounts = categories.map((category) => ({
    name: category.name,
    count: tickets.filter((ticket) => ticket.categoryId === category.id).length,
  }))

  const resolutionSeries = calculateResolutionSeries(tickets)

  return (
    <div className="space-y-6 p-6">
      <div>
        <h1 className="text-2xl font-semibold text-slate-800">Admin Dashboard</h1>
        <p className="text-sm text-muted">Overview of ticket operations and resolution trends.</p>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        <StatCard label="Total Tickets" value={String(tickets.length)} tone="primary" />
        <StatCard label="Open Tickets" value={String(statusCounts['Open'] || 0)} tone="accent" />
        <StatCard label="Resolved Tickets" value={String(statusCounts['Resolved'] || 0)} tone="success" />
      </div>
      <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
        <Card>
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold text-slate-800">Avg. Resolution Time</h2>
              <p className="text-sm text-muted">Last 30 days (hours)</p>
            </div>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={resolutionSeries}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="avgHours" fill="#2563eb" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
        <Card className="space-y-4">
          <div>
            <h2 className="text-lg font-semibold text-slate-800">Status Breakdown</h2>
            <p className="text-sm text-muted">Live ticket distribution</p>
          </div>
          <div className="space-y-3">
            {Object.entries(statusCounts).map(([status, count]) => (
              <div key={status} className="flex items-center justify-between text-sm">
                <span className="text-slate-600">{status}</span>
                <Badge tone={status === 'Resolved' ? 'success' : status === 'Open' ? 'warning' : 'neutral'}>
                  {count}
                </Badge>
              </div>
            ))}
          </div>
          <div className="pt-4">
            <h3 className="text-sm font-semibold text-slate-700">Priority Highlights</h3>
            <div className="mt-2 space-y-2 text-sm text-slate-600">
              {Object.entries(priorityCounts).map(([priority, count]) => (
                <div key={priority} className="flex items-center justify-between">
                  <span>{priority}</span>
                  <span className="font-semibold text-slate-800">{count}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="pt-4">
            <h3 className="text-sm font-semibold text-slate-700">Category Snapshot</h3>
            <div className="mt-2 space-y-2 text-sm text-slate-600">
              {categoryCounts.map((item) => (
                <div key={item.name} className="flex items-center justify-between">
                  <span>{item.name}</span>
                  <span className="font-semibold text-slate-800">{item.count}</span>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}

export default Dashboard
