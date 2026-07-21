import { NavLink, useNavigate } from 'react-router-dom'
import { LayoutDashboard, Inbox, TicketPlus, Tags, Users, LogOut } from 'lucide-react'
import { currentRole, logout } from '../auth/auth'

const navItems = [
  { label: 'Dashboard', to: '/dashboard', icon: LayoutDashboard, roles: ['admin'] },
  { label: 'Queue', to: '/queue', icon: Inbox, roles: ['agent', 'admin'] },
  { label: 'My Tickets', to: '/my-tickets', icon: Inbox, roles: ['customer'] },
  { label: 'Create Ticket', to: '/create-ticket', icon: TicketPlus, roles: ['customer'] },
  { label: 'Categories', to: '/categories', icon: Tags, roles: ['admin'] },
  { label: 'Users', to: '/users', icon: Users, roles: ['admin'] },
]

const Sidebar = () => {
  const role = currentRole()
  const navigate = useNavigate()

  return (
    <aside className="flex h-screen w-64 flex-col border-r border-border bg-white px-4 py-6">
      <div className="mb-8">
        <div className="text-lg font-semibold text-slate-800">DeskFlow</div>
        <div className="text-xs uppercase tracking-[0.2em] text-muted">Helpdesk</div>
      </div>
      <nav className="flex flex-1 flex-col gap-2">
        {navItems
          .filter((item) => !item.roles || item.roles.includes(role ?? 'customer'))
          .map((item) => {
            const Icon = item.icon
            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition ${
                    isActive ? 'bg-primary text-white' : 'text-slate-600 hover:bg-surface'
                  }`
                }
              >
                <Icon size={18} />
                {item.label}
              </NavLink>
            )
          })}
      </nav>
      <button
        onClick={() => {
          logout()
          navigate('/login')
        }}
        className="mt-6 flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-semibold text-slate-600 hover:bg-surface"
      >
        <LogOut size={18} />
        Logout
      </button>
    </aside>
  )
}

export default Sidebar
