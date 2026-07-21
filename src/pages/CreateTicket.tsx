import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Card from '../components/Card'
import Button from '../components/Button'
import { currentRole, currentUser } from '../auth/auth'
import { createTicket, getCategories, getUserByEmail } from '../data/store'

const CreateTicket = () => {
  const navigate = useNavigate()
  const role = currentRole()
  const user = currentUser()
  const profile = user ? getUserByEmail(user.email) : null
  const categories = getCategories()

  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [categoryId, setCategoryId] = useState(categories[0]?.id ?? '')
  const [priority, setPriority] = useState('Medium')
  const [submitted, setSubmitted] = useState(false)

  if (role !== 'customer' || !profile) {
    return (
      <div className="p-6">
        <Card>Access denied.</Card>
      </div>
    )
  }

  const isValid = title.trim().length > 0 && description.trim().length > 0 && categoryId !== ''

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault()
    setSubmitted(true)
    if (!isValid) return
    const ticket = createTicket({
      title: title.trim(),
      description: description.trim(),
      categoryId,
      priority: priority as 'Low' | 'Medium' | 'High' | 'Urgent',
      status: 'Open',
      customerId: profile.id,
    })
    navigate(`/tickets/${ticket.id}`)
  }

  return (
    <div className="space-y-6 p-6">
      <div>
        <h1 className="text-2xl font-semibold text-slate-800">Create Ticket</h1>
        <p className="text-sm text-muted">Share details so our team can help quickly.</p>
      </div>
      <Card>
        <form className="space-y-4" onSubmit={handleSubmit}>
          <div>
            <label className="text-sm font-semibold text-slate-700">Title</label>
            <input
              className="mt-2 w-full rounded-lg border border-border px-3 py-2 text-sm"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="Short summary"
            />
            {submitted && title.trim().length === 0 && <span className="text-xs text-danger">Title is required</span>}
          </div>
          <div>
            <label className="text-sm font-semibold text-slate-700">Description</label>
            <textarea
              className="mt-2 min-h-[160px] w-full rounded-lg border border-border px-3 py-2 text-sm"
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              placeholder="Describe the issue"
            />
            {submitted && description.trim().length === 0 && (
              <span className="text-xs text-danger">Description is required</span>
            )}
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="text-sm font-semibold text-slate-700">Category</label>
              <select
                className="mt-2 w-full rounded-lg border border-border px-3 py-2 text-sm"
                value={categoryId}
                onChange={(event) => setCategoryId(event.target.value)}
              >
                {categories.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </select>
              {submitted && categoryId === '' && <span className="text-xs text-danger">Select a category</span>}
            </div>
            <div>
              <label className="text-sm font-semibold text-slate-700">Priority</label>
              <select
                className="mt-2 w-full rounded-lg border border-border px-3 py-2 text-sm"
                value={priority}
                onChange={(event) => setPriority(event.target.value)}
              >
                {['Low', 'Medium', 'High', 'Urgent'].map((level) => (
                  <option key={level} value={level}>
                    {level}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <Button type="submit" disabled={!isValid} className="bg-primary text-white hover:bg-blue-700">
            Submit ticket
          </Button>
        </form>
      </Card>
    </div>
  )
}

export default CreateTicket
