import { Bell, Search } from 'lucide-react'
import { currentUser } from '../auth/auth'
import { getUserByEmail } from '../data/store'

const TopBar = () => {
  const user = currentUser()
  const profile = user ? getUserByEmail(user.email) : null

  return (
    <header className="flex h-16 items-center justify-between border-b border-border bg-white px-6">
      <div className="flex items-center gap-3 rounded-lg border border-border bg-surface px-3 py-2 text-sm text-slate-500">
        <Search size={16} />
        <span>Search tickets, users, categories</span>
      </div>
      <div className="flex items-center gap-4">
        <button className="rounded-full border border-border bg-white p-2 text-slate-500">
          <Bell size={16} />
        </button>
        <div className="text-right">
          <div className="text-sm font-semibold text-slate-800">{profile?.name ?? 'DeskFlow User'}</div>
          <div className="text-xs uppercase text-muted">{user?.role ?? 'guest'}</div>
        </div>
      </div>
    </header>
  )
}

export default TopBar
