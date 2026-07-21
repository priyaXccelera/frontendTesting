import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import Card from '../components/Card'
import Button from '../components/Button'
import { signup } from '../auth/auth'
import { isValidEmail } from '../utils/validation'

const Signup = () => {
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const isValid = name.trim().length > 0 && isValidEmail(email) && password.trim().length >= 6

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault()
    setSubmitted(true)
    if (!isValid) return
    const result = signup(name.trim(), email.trim(), password)
    if (!result) {
      setError('An account with this email already exists')
      return
    }
    navigate('/home')
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <Card className="w-full max-w-md">
        <div className="mb-6 text-center">
          <h1 className="text-2xl font-semibold text-slate-800">Create your DeskFlow account</h1>
          <p className="text-sm text-muted">Start tracking tickets in minutes</p>
        </div>
        <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-slate-700">Full name</label>
            <input
              className="rounded-lg border border-border px-3 py-2 text-sm"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Jamie Rivera"
            />
            {submitted && name.trim().length === 0 && <span className="text-xs text-danger">Name is required</span>}
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-slate-700">Email</label>
            <input
              className="rounded-lg border border-border px-3 py-2 text-sm"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="you@company.com"
            />
            {submitted && !isValidEmail(email) && <span className="text-xs text-danger">Enter a valid email</span>}
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-slate-700">Password</label>
            <input
              className="rounded-lg border border-border px-3 py-2 text-sm"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="At least 6 characters"
            />
            {submitted && password.trim().length < 6 && (
              <span className="text-xs text-danger">Password must be at least 6 characters</span>
            )}
          </div>
          {error && <div className="rounded-lg bg-danger/10 px-3 py-2 text-sm text-danger">{error}</div>}
          <Button type="submit" disabled={!isValid} className="bg-primary text-white hover:bg-blue-700">
            Create account
          </Button>
        </form>
        <div className="mt-6 text-center text-sm text-muted">
          Already have an account?{' '}
          <Link className="font-semibold text-primary" to="/login">
            Sign in
          </Link>
        </div>
      </Card>
    </div>
  )
}

export default Signup
