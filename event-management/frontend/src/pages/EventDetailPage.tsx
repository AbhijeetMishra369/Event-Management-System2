import { useParams, Link } from 'react-router-dom'
import { Box, Button, Chip, Divider, Paper, Stack, Typography } from '@mui/material'
import dayjs from 'dayjs'

export default function EventDetailPage() {
  const { eventId } = useParams()
  const event = {
    id: eventId!,
    name: 'Tech Conference 2025',
    date: '2025-10-15T10:00:00Z',
    venue: 'Grand Hall',
    description: 'A day of inspiring talks and hands-on workshops covering AI, cloud and more.',
    ticketTypes: [
      { id: 'ga', name: 'General Admission', price: 49, remaining: 120 },
      { id: 'vip', name: 'VIP', price: 149, remaining: 20 },
      { id: 'early', name: 'Early Bird', price: 29, remaining: 0 },
    ],
  }

  return (
    <Stack spacing={3}>
      <Typography variant="h4">{event.name}</Typography>
      <Typography variant="body1" color="text.secondary">
        {dayjs(event.date).format('dddd, MMM D, YYYY h:mm A')} • {event.venue}
      </Typography>
      <Typography>{event.description}</Typography>
      <Divider />
      <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' } }}>
        {event.ticketTypes.map(tt => (
          <Box key={tt.id}>
            <Paper sx={{ p: 2 }}>
              <Stack direction="row" justifyContent="space-between" alignItems="center">
                <Box>
                  <Typography variant="h6">{tt.name}</Typography>
                  <Typography variant="body2" color="text.secondary">${tt.price.toFixed(2)}</Typography>
                </Box>
                <Stack direction="row" spacing={1} alignItems="center">
                  <Chip label={`${tt.remaining} left`} color={tt.remaining > 0 ? 'default' : 'warning'} />
                  <Button variant="contained" disabled={tt.remaining === 0} component={Link} to={`/checkout/${event.id}?type=${tt.id}`}>Buy</Button>
                </Stack>
              </Stack>
            </Paper>
          </Box>
        ))}
      </Box>
    </Stack>
  )
}

