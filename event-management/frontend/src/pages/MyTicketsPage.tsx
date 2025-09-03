import { Paper, Stack, Typography } from '@mui/material'
import { QRCodeSVG } from 'qrcode.react'

export default function MyTicketsPage() {
  const tickets = [
    { id: 'TKT-1001', eventName: 'Tech Conference 2025', date: '2025-10-15T10:00:00Z' },
    { id: 'TKT-1002', eventName: 'Summer Music Fest', date: '2025-07-20T18:00:00Z' },
  ]
  return (
    <Stack spacing={3}>
      <Typography variant="h5">My Tickets</Typography>
      <Stack spacing={2}>
        {tickets.map(t => (
          <Paper key={t.id} sx={{ p: 2, display: 'flex', alignItems: 'center', gap: 2 }}>
            <QRCodeSVG value={t.id} size={96} />
            <Stack>
              <Typography variant="subtitle1">{t.eventName}</Typography>
              <Typography variant="body2" color="text.secondary">{new Date(t.date).toLocaleString()}</Typography>
              <Typography variant="body2">Ticket: {t.id}</Typography>
            </Stack>
          </Paper>
        ))}
      </Stack>
    </Stack>
  )
}

