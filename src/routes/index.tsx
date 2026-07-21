import { createBrowserRouter, Navigate } from 'react-router-dom'
import App from '../App'
import Login from '../pages/Login'
import Signup from '../pages/Signup'
import Dashboard from '../pages/Dashboard'
import Queue from '../pages/Queue'
import MyTickets from '../pages/MyTickets'
import TicketDetail from '../pages/TicketDetail'
import CreateTicket from '../pages/CreateTicket'
import Categories from '../pages/Categories'
import Users from '../pages/Users'
import NotFound from '../pages/NotFound'
import HomeRedirect from '../pages/HomeRedirect'
import { RequireAuth } from '../auth/RequireAuth'

const router = createBrowserRouter([
  {
    path: '/',
    element: (
      <RequireAuth>
        <App />
      </RequireAuth>
    ),
    children: [
      { index: true, element: <Navigate to="/home" replace /> },
      { path: 'home', element: <HomeRedirect /> },
      { path: 'dashboard', element: <Dashboard /> },
      { path: 'queue', element: <Queue /> },
      { path: 'my-tickets', element: <MyTickets /> },
      { path: 'create-ticket', element: <CreateTicket /> },
      { path: 'tickets/:id', element: <TicketDetail /> },
      { path: 'categories', element: <Categories /> },
      { path: 'users', element: <Users /> },
    ],
  },
  { path: '/login', element: <Login /> },
  { path: '/signup', element: <Signup /> },
  { path: '*', element: <NotFound /> },
])

export default router
