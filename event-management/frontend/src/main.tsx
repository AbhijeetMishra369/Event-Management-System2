import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './index.css'
import App from './App.tsx'

import DiscoverPage from './pages/DiscoverPage.tsx'
import EventDetailPage from './pages/EventDetailPage.tsx'
import CheckoutPage from './pages/CheckoutPage.tsx'
import MyTicketsPage from './pages/MyTicketsPage.tsx'
import OrganizerDashboardPage from './pages/organizer/OrganizerDashboardPage.tsx'
import CreateEventPage from './pages/organizer/CreateEventPage.tsx'
import SalesPage from './pages/organizer/SalesPage.tsx'
import ValidateTicketPage from './pages/organizer/ValidateTicketPage.tsx'

const router = createBrowserRouter([
  {
    element: <App />,
    children: [
      { path: '/', element: <DiscoverPage /> },
      { path: '/events/:eventId', element: <EventDetailPage /> },
      { path: '/checkout/:eventId', element: <CheckoutPage /> },
      { path: '/my-tickets', element: <MyTicketsPage /> },
      {
        path: '/organizer',
        children: [
          { path: 'dashboard', element: <OrganizerDashboardPage /> },
          { path: 'create', element: <CreateEventPage /> },
          { path: 'sales/:eventId', element: <SalesPage /> },
          { path: 'validate', element: <ValidateTicketPage /> },
        ],
      },
    ],
  },
])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
)
