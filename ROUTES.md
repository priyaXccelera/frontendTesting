# fronticket — Routes & Navigation

## How to run
cd /home/ryzen/frontend_generator_backend/frontend_runs/run_54f695ba_20260721_070020/project
npm install && npm run dev
Then open http://localhost:40493

## Routes

| Route | Page file | Description |
|-------|-----------|-------------|
| / | redirects | Redirects to the main screen |
| /home | src/pages/HomeRedirect.tsx | Role-based redirect to the correct landing page |
| /dashboard | src/pages/Dashboard.tsx | Admin dashboard with metrics and resolution chart |
| /queue | src/pages/Queue.tsx | Agent/Admin ticket queue with filters and assignment |
| /my-tickets | src/pages/MyTickets.tsx | Customer ticket list with filters, sort, pagination |
| /create-ticket | src/pages/CreateTicket.tsx | Customer ticket submission form |
| /tickets/:id | src/pages/TicketDetail.tsx | Ticket detail view with comments and actions |
| /categories | src/pages/Categories.tsx | Admin category management |
| /users | src/pages/Users.tsx | Admin user management |
| /login | src/pages/Login.tsx | Login screen |
| /signup | src/pages/Signup.tsx | Signup screen |
| * | src/pages/NotFound.tsx | Not found screen |

## Navigation map
- Login -> HomeRedirect (submit form)
- Signup -> HomeRedirect (submit form)
- Sidebar: Dashboard -> Dashboard
- Sidebar: Queue -> Queue
- Sidebar: My Tickets -> MyTickets
- Sidebar: Create Ticket -> CreateTicket
- Sidebar: Categories -> Categories
- Sidebar: Users -> Users
- MyTickets -> TicketDetail (click ticket row)
- Queue -> TicketDetail (click ticket row)
- CreateTicket -> TicketDetail (submit form)
- TicketDetail -> previous page (Back button)
- Any page -> NotFound (unknown URL)

## Shared components
- src/components/Sidebar.tsx — Role-based navigation sidebar with logout action.
- src/components/TopBar.tsx — Search placeholder, notification icon, user summary.
- src/components/Card.tsx — Base container for panels.
- src/components/Button.tsx — Primary button styles with disabled state.
- src/components/Badge.tsx — Status/priority labels.
- src/components/Pagination.tsx — Paginated list controls.
- src/components/StatCard.tsx — Dashboard KPI cards.

## Design tokens
- primary: #2563eb
- surface: #f8fafc
- muted: #64748b
- accent: #f59e0b
- danger: #ef4444
- success: #16a34a
- border: #e2e8f0
- card: #ffffff
- background: #f1f5f9
