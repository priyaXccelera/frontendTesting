import { useState } from 'react'
import Card from '../components/Card'
import Button from '../components/Button'
import Badge from '../components/Badge'
import Pagination from '../components/Pagination'
import { currentRole } from '../auth/auth'
import { createUser, getUsers, updateUserStatus } from '../data/store'
import { isValidEmail } from '../utils/validation'
import { paginate } from '../utils/pagination'

const Users = () => {
  const role = currentRole()
  const [users, setUsers] = useState(getUsers())
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [userRole, setUserRole] = useState('agent')
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')
  const [page, setPage] = useState(1)

  if (role !== 'admin') {
    return (
      <div className="p-6">
        <Card>Access denied.</Card>
      </div>
    )
  }

  const isValid = name.trim().length > 0 && isValidEmail(email) && password.trim().length >= 6

  const handleCreate = (event: React.FormEvent) => {
    event.preventDefault()
    setSubmitted(true)
    if (!isValid) return
    if (users.some((entry) => entry.email === email.trim())) {
      setError('User already exists')
      return
    }
    createUser({ name: name.trim(), email: email.trim(), role: userRole as 'agent' | 'admin', password })
    setUsers(getUsers())
    setName('')
    setEmail('')
    setPassword('')
    setUserRole('agent')
    setError('')
    setSubmitted(false)
  }

  const toggleStatus = (id: string, status: 'active' | 'inactive') => {
    updateUserStatus(id, status)
    setUsers(getUsers())
  }

  return (
    <div className="space-y-6 p-6">
      <div>
        <h1 className="text-2xl font-semibold text-slate-800">Users</h1>
        <p className="text-sm text-muted">Create agent accounts and manage access.</p>
      </div>
      <Card>
        <form className="grid gap-4 border-b border-border pb-4 md:grid-cols-2" onSubmit={handleCreate}>
          <div>
            <label className="text-sm font-semibold text-slate-700">Full name</label>
            <input
              className="mt-2 w-full rounded-lg border border-border px-3 py-2 text-sm"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Jordan Agent"
            />
            {submitted && !name.trim() && <span className="text-xs text-danger">Name is required</span>}
          </div>
          <div>
            <label className="text-sm font-semibold text-slate-700">Email</label>
            <input
              className="mt-2 w-full rounded-lg border border-border px-3 py-2 text-sm"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="agent@deskflow.com"
            />
            {submitted && !isValidEmail(email) && <span className="text-xs text-danger">Enter a valid email</span>}
          </div>
          <div>
            <label className="text-sm font-semibold text-slate-700">Role</label>
            <select
              className="mt-2 w-full rounded-lg border border-border px-3 py-2 text-sm"
              value={userRole}
              onChange={(event) => setUserRole(event.target.value)}
            >
              <option value="agent">Agent</option>
              <option value="admin">Admin</option>
            </select>
          </div>
          <div>
            <label className="text-sm font-semibold text-slate-700">Temporary password</label>
            <input
              className="mt-2 w-full rounded-lg border border-border px-3 py-2 text-sm"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="At least 6 characters"
            />
            {submitted && password.trim().length < 6 && (
              <span className="text-xs text-danger">Password must be at least 6 characters</span>
            )}
          </div>
          {error && <div className="text-sm text-danger md:col-span-2">{error}</div>}
          <div className="md:col-span-2">
            <Button type="submit" disabled={!isValid} className="bg-primary text-white hover:bg-blue-700">
              Create agent
            </Button>
          </div>
        </form>
        <div className="mt-6 space-y-3">
          {users.length === 0 ? (
            <div className="text-sm text-muted">No users found.</div>
          ) : (
            paginate(users, page, 6).map((user) => (
              <div key={user.id} className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-border px-4 py-3">
                <div>
                  <div className="font-semibold text-slate-700">{user.name}</div>
                  <div className="text-xs text-muted">{user.email}</div>
                </div>
                <div className="flex items-center gap-3">
                  <Badge tone={user.status === 'active' ? 'success' : 'danger'}>{user.status}</Badge>
                  <span className="text-xs uppercase text-muted">{user.role}</span>
                  {user.status === 'active' ? (
                    <Button type="button" className="bg-danger text-white" onClick={() => toggleStatus(user.id, 'inactive')}>
                      Deactivate
                    </Button>
                  ) : (
                    <Button type="button" className="border border-border bg-white text-slate-600" onClick={() => toggleStatus(user.id, 'active')}>
                      Reactivate
                    </Button>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
        <div className="mt-6">
          <Pagination page={page} totalPages={Math.max(1, Math.ceil(users.length / 6))} onPageChange={setPage} />
        </div>
      </Card>
    </div>
  )
}

export default Users
