import { Link } from 'react-router-dom'

const NotFound = () => (
  <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-background px-4 text-center">
    <h1 className="text-3xl font-semibold text-slate-800">Page not found</h1>
    <p className="text-sm text-muted">The page you are looking for does not exist.</p>
    <Link className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white" to="/">
      Go Home
    </Link>
  </div>
)

export default NotFound
