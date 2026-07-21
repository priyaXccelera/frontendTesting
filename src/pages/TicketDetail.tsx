import { useEffect, useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import Card from '../components/Card'
import Badge from '../components/Badge'
import Button from '../components/Button'
import { currentRole, currentUser } from '../auth/auth'
import {
  addTicketAttachment,
  addTicketComment,
  assignTicketToAgent,
  getCategories,
  getTicket,
  getUserByEmail,
  getUsers,
  updateTicket,
} from '../data/store'
import { formatDate, getNextAgentStatus } from '../utils/ticketUtils'
import type { TicketStatus } from '../types'

const TicketDetail = () => {
  const navigate = useNavigate()
  const { id } = useParams()
  const role = currentRole()
  const user = currentUser()
  const profile = user ? getUserByEmail(user.email) : null
  const initialTicket = id ? getTicket(id) : undefined
  const [ticket, setTicket] = useState(initialTicket)
  const categories = getCategories()
  const users = getUsers()

  useEffect(() => {
    if (role === 'customer') {
      document.body.classList.add('dark-theme')
      return () => document.body.classList.remove('dark-theme')
    }
    document.body.classList.remove('dark-theme')
  }, [role])

  const [message, setMessage] = useState('')
  const [attachment, setAttachment] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const canViewTicket = useMemo(() => {
    if (!ticket || !role) return false
    if (role === 'customer') return profile?.id === ticket.customerId
    return true
  }, [ticket, role, profile])

  if (!ticket || !canViewTicket) {
    return (
      <div className="p-6">
        <Card>Ticket not found or access denied.</Card>
      </div>
    )
  }

  const assignedAgent = ticket.assignedAgentId
    ? users.find((entry) => entry.id === ticket.assignedAgentId)
    : undefined

  const handleCommentSubmit = (event: React.FormEvent) => {
    event.preventDefault()
    setSubmitted(true)
    if (!message.trim() || !profile) return
    addTicketComment(ticket.id, {
      id: crypto.randomUUID(),
      authorId: profile.id,
      authorRole: role ?? 'customer',
      message: message.trim(),
      createdAt: new Date().toISOString(),
    })
    if (attachment.trim()) {
      addTicketAttachment(ticket.id, attachment.trim())
    }
    if (role === 'customer' && (ticket.status === 'Resolved' || ticket.status === 'Closed')) {
      updateTicket(ticket.id, { status: 'Reopened' })
    }
    setMessage('')
    setAttachment('')
    setSubmitted(false)
    setTicket(getTicket(ticket.id))
  }

  const handleAssignSelf = () => {
    if (!profile) return
    assignTicketToAgent(ticket.id, profile.id)
    setTicket(getTicket(ticket.id))
  }

  const handleStatusChange = (status: TicketStatus) => {
    if (status === 'Resolved') {
      updateTicket(ticket.id, { status: 'Resolved', resolvedAt: new Date().toISOString() })
    } else if (status === 'Closed') {
      updateTicket(ticket.id, { status: 'Closed', closedAt: new Date().toISOString() })
    } else {
      updateTicket(ticket.id, { status })
    }
    setTicket(getTicket(ticket.id))
  }

  const nextAgentStatus = getNextAgentStatus(ticket.status)
  const canAdvanceAgentStatus =
    nextAgentStatus && (ticket.status !== 'Open' || Boolean(ticket.assignedAgentId))

  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-slate-800">Ticket Details</h1>
          <p className="text-sm text-muted">#{ticket.id}</p>
        </div>
        <Button type="button" onClick={() => navigate(-1)} className="border border-border bg-white text-slate-600">
          Back
        </Button>
      </div>
      <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
        <Card>
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <h2 className="text-lg font-semibold text-slate-800">{ticket.title}</h2>
              <p className="mt-2 whitespace-pre-wrap text-sm text-slate-600">{ticket.description}</p>
            </div>
            <Badge tone={ticket.status === 'Resolved' ? 'success' : ticket.status === 'Open' ? 'warning' : 'primary'}>
              {ticket.status}
            </Badge>
          </div>
          <div className="mt-6 grid gap-4 text-sm text-slate-600 md:grid-cols-2">
            <div>
              <div className="text-xs uppercase text-muted">Category</div>
              <div className="font-semibold text-slate-700">
                {categories.find((category) => category.id === ticket.categoryId)?.name ?? 'Uncategorized'}
              </div>
            </div>
            <div>
              <div className="text-xs uppercase text-muted">Priority</div>
              <div className="font-semibold text-slate-700">{ticket.priority}</div>
            </div>
            <div>
              <div className="text-xs uppercase text-muted">Assigned Agent</div>
              <div className="font-semibold text-slate-700">{assignedAgent?.name ?? 'Unassigned'}</div>
            </div>
            <div>
              <div className="text-xs uppercase text-muted">Created</div>
              <div className="font-semibold text-slate-700">{formatDate(ticket.createdAt)}</div>
            </div>
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            {role && (role === 'agent' || role === 'admin') && canAdvanceAgentStatus && nextAgentStatus && (
              <Button
                type="button"
                className="bg-primary text-white hover:bg-blue-700"
                onClick={() => handleStatusChange(nextAgentStatus)}
              >
                Mark {nextAgentStatus}
              </Button>
            )}
            {(role === 'customer' || role === 'admin') && ticket.status === 'Resolved' && (
              <>
                <Button
                  type="button"
                  className="bg-success text-white hover:bg-green-700"
                  onClick={() => handleStatusChange('Closed')}
                >
                  Confirm Close
                </Button>
                <Button
                  type="button"
                  className="border border-border bg-white text-slate-600"
                  onClick={() => handleStatusChange('Reopened')}
                >
                  Reopen
                </Button>
              </>
            )}
            {(role === 'customer' || role === 'admin') && ticket.status === 'Closed' && (
              <Button
                type="button"
                className="border border-border bg-white text-slate-600"
                onClick={() => handleStatusChange('Reopened')}
              >
                Reopen Ticket
              </Button>
            )}
            {(role === 'agent' || role === 'admin') && !ticket.assignedAgentId && profile && (
              <Button
                type="button"
                className="border border-border bg-white text-slate-600"
                onClick={handleAssignSelf}
              >
                Assign to me
              </Button>
            )}
          </div>
        </Card>
        <Card>
          <div className="text-sm font-semibold text-slate-800">Attachments</div>
          <div className="mt-3 space-y-2 text-sm text-slate-600">
            {ticket.attachments.length === 0 ? (
              <div className="text-muted">No attachments yet.</div>
            ) : (
              ticket.attachments.map((file) => (
                <div key={file.id} className="flex items-center justify-between rounded-lg border border-border px-3 py-2">
                  <span>{file.filename}</span>
                  <span className="text-xs text-muted">{formatDate(file.uploadedAt)}</span>
                </div>
              ))
            )}
          </div>
        </Card>
      </div>
      <Card>
        <div className="mb-4">
          <h2 className="text-lg font-semibold text-slate-800">Comment Thread</h2>
          <p className="text-sm text-muted">Latest updates from customers and agents.</p>
        </div>
        <div className="space-y-4">
          {ticket.comments.map((comment) => (
            <div key={comment.id} className="rounded-lg border border-border bg-surface px-4 py-3">
              <div className="flex items-center justify-between text-xs text-muted">
                <span className="font-semibold text-slate-700">{comment.authorRole}</span>
                <span>{formatDate(comment.createdAt)}</span>
              </div>
              <p className="mt-2 whitespace-pre-wrap text-sm text-slate-700">{comment.message}</p>
            </div>
          ))}
        </div>
        <form className="mt-6 space-y-4" onSubmit={handleCommentSubmit}>
          <div>
            <label className="text-sm font-semibold text-slate-700">Add a reply</label>
            <textarea
              className="mt-2 min-h-[120px] w-full rounded-lg border border-border px-3 py-2 text-sm"
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              placeholder="Write your update or question"
            />
            {submitted && !message.trim() && <span className="text-xs text-danger">Message is required</span>}
          </div>
          <div>
            <label className="text-sm font-semibold text-slate-700">Attachment filename (optional)</label>
            <input
              className="mt-2 w-full rounded-lg border border-border px-3 py-2 text-sm"
              value={attachment}
              onChange={(event) => setAttachment(event.target.value)}
              placeholder="error_screenshot.png"
            />
          </div>
          <div className="flex items-center gap-3">
            <Button type="submit" disabled={!message.trim()} className="bg-primary text-white hover:bg-blue-700">
              Send reply
            </Button>
            <span className="text-xs text-muted">
              Replies from customers on resolved tickets will reopen the ticket.
            </span>
          </div>
        </form>
      </Card>
    </div>
  )
}

export default TicketDetail
