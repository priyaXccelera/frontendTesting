import type { Category, Ticket, TicketComment, TicketPriority, TicketStatus, User } from '../types'

export const demoUsers: User[] = [
  {
    id: 'u-admin',
    name: 'Avery Admin',
    email: 'admin@deskflow.com',
    role: 'admin',
    status: 'active',
    password: 'password123',
  },
  {
    id: 'u-agent',
    name: 'Jordan Agent',
    email: 'agent@deskflow.com',
    role: 'agent',
    status: 'active',
    password: 'password123',
  },
  {
    id: 'u-customer',
    name: 'Casey Customer',
    email: 'customer@deskflow.com',
    role: 'customer',
    status: 'active',
    password: 'password123',
  },
]

export const mockCategories: Category[] = [
  { id: 'c-1', name: 'Billing', createdAt: '2026-07-01T08:15:00Z' },
  { id: 'c-2', name: 'Login Issues', createdAt: '2026-07-02T10:30:00Z' },
  { id: 'c-3', name: 'Bug Report', createdAt: '2026-07-03T09:20:00Z' },
  { id: 'c-4', name: 'Feature Request', createdAt: '2026-07-05T11:10:00Z' },
]

const baseComments: TicketComment[] = [
  {
    id: 'cm-1',
    authorId: 'u-customer',
    authorRole: 'customer',
    message: 'I am seeing an error when trying to reset my password.',
    createdAt: '2026-07-10T10:00:00Z',
  },
  {
    id: 'cm-2',
    authorId: 'u-agent',
    authorRole: 'agent',
    message: 'Thanks for reporting this. Can you confirm the email address used?',
    createdAt: '2026-07-10T10:30:00Z',
  },
]

const ticketSamples: Array<{
  id: string
  title: string
  description: string
  categoryId: string
  priority: TicketPriority
  status: TicketStatus
  customerId: string
  assignedAgentId?: string
  createdAt: string
  updatedAt: string
  resolvedAt?: string
  closedAt?: string
  comments: TicketComment[]
}> = [
  {
    id: 't-1001',
    title: 'Unable to access account after password reset',
    description: 'After resetting my password, the login page loops back to the same screen.',
    categoryId: 'c-2',
    priority: 'High',
    status: 'In Progress',
    customerId: 'u-customer',
    assignedAgentId: 'u-agent',
    createdAt: '2026-07-10T09:50:00Z',
    updatedAt: '2026-07-10T10:30:00Z',
    comments: baseComments,
  },
  {
    id: 't-1002',
    title: 'Invoice shows duplicate charge',
    description: 'My July invoice appears to show a duplicate subscription charge.',
    categoryId: 'c-1',
    priority: 'Medium',
    status: 'Resolved',
    customerId: 'u-customer',
    assignedAgentId: 'u-agent',
    createdAt: '2026-07-08T14:20:00Z',
    updatedAt: '2026-07-09T16:00:00Z',
    resolvedAt: '2026-07-09T16:00:00Z',
    comments: [
      {
        id: 'cm-3',
        authorId: 'u-customer',
        authorRole: 'customer',
        message: 'Sharing invoice PDF for review.',
        createdAt: '2026-07-08T14:21:00Z',
      },
      {
        id: 'cm-4',
        authorId: 'u-agent',
        authorRole: 'agent',
        message: 'We located the duplicate charge and issued a refund.',
        createdAt: '2026-07-09T16:00:00Z',
      },
    ],
  },
  {
    id: 't-1003',
    title: 'Feature request: dark mode',
    description: 'Our team would love a dark mode option for the dashboard.',
    categoryId: 'c-4',
    priority: 'Low',
    status: 'Open',
    customerId: 'u-customer',
    createdAt: '2026-07-11T08:10:00Z',
    updatedAt: '2026-07-11T08:10:00Z',
    comments: [
      {
        id: 'cm-5',
        authorId: 'u-customer',
        authorRole: 'customer',
        message: 'Sharing this request on behalf of our team.',
        createdAt: '2026-07-11T08:12:00Z',
      },
    ],
  },
]

export const mockTickets: Ticket[] = ticketSamples.map((ticket) => ({
  ...ticket,
  attachments: [
    {
      id: `${ticket.id}-att-1`,
      filename: 'screenshot.png',
      uploadedAt: ticket.createdAt,
    },
  ],
}))
