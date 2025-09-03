import { Box, Button, Card, CardContent, Stack, Typography } from '@mui/material'
import { Link } from 'react-router-dom'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

const data = [
  { day: 'Mon', sales: 12 },
  { day: 'Tue', sales: 28 },
  { day: 'Wed', sales: 22 },
  { day: 'Thu', sales: 40 },
  { day: 'Fri', sales: 35 },
  { day: 'Sat', sales: 50 },
  { day: 'Sun', sales: 18 },
]

export default function OrganizerDashboardPage() {
  return (
    <Stack spacing={3}>
      <Stack direction="row" justifyContent="space-between" alignItems="center">
        <Typography variant="h4">Organizer Dashboard</Typography>
        <Button variant="contained" component={Link} to="/organizer/create">Create Event</Button>
      </Stack>
      <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' } }}>
        <Card><CardContent>
          <Typography variant="subtitle2" color="text.secondary">Revenue</Typography>
          <Typography variant="h5">$12,480</Typography>
        </CardContent></Card>
        <Card><CardContent>
          <Typography variant="subtitle2" color="text.secondary">Tickets Sold</Typography>
          <Typography variant="h5">842</Typography>
        </CardContent></Card>
        <Card><CardContent>
          <Typography variant="subtitle2" color="text.secondary">Active Events</Typography>
          <Typography variant="h5">3</Typography>
        </CardContent></Card>
      </Box>
      <Card>
        <CardContent>
          <Typography variant="subtitle1" gutterBottom>Last 7 Days Sales</Typography>
          <Box sx={{ height: 280 }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data} margin={{ left: 12, right: 12 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="sales" stroke="#1976d2" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </Box>
        </CardContent>
      </Card>
    </Stack>
  )
}

