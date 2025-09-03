import { Box, Card, CardActionArea, CardContent, Chip, Skeleton, Stack, TextField, Typography } from '@mui/material'
import { Link } from 'react-router-dom'
import { useEffect, useState } from 'react'

type EventSummary = {
  id: string
  name: string
  date: string
  venue: string
  description: string
}

export default function DiscoverPage() {
  const [query, setQuery] = useState('')
  const [events, setEvents] = useState<EventSummary[] | null>(null)

  useEffect(() => {
    // TODO: fetch from backend when available
    const timer = setTimeout(() => {
      setEvents([
        { id: '1', name: 'Tech Conference 2025', date: '2025-10-15T10:00:00Z', venue: 'Grand Hall', description: 'Cutting-edge talks and networking.' },
        { id: '2', name: 'Summer Music Fest', date: '2025-07-20T18:00:00Z', venue: 'Open Air Arena', description: 'Live bands and DJs all night.' },
      ])
    }, 400)
    return () => clearTimeout(timer)
  }, [])

  const filtered = (events ?? []).filter(e => e.name.toLowerCase().includes(query.toLowerCase()))

  return (
    <Stack spacing={3}>
      <Typography variant="h4">Discover Events</Typography>
      <TextField label="Search events" value={query} onChange={(e) => setQuery(e.target.value)} fullWidth />
      <Box sx={{
        display: 'grid',
        gap: 2,
        gridTemplateColumns: {
          xs: '1fr',
          sm: 'repeat(2, 1fr)',
          md: 'repeat(3, 1fr)'
        }
      }}>
        {(events ? filtered : Array.from({ length: 6 })).map((e, idx) => (
          <Box key={(e as any)?.id ?? idx}>
            {events ? (
              <Card>
                <CardActionArea component={Link} to={`/events/${(e as EventSummary).id}`}>
                  <CardContent>
                    <Stack spacing={1}>
                      <Typography variant="h6">{(e as EventSummary).name}</Typography>
                      <Typography variant="body2" color="text.secondary">{new Date((e as EventSummary).date).toLocaleString()}</Typography>
                      <Typography variant="body2">{(e as EventSummary).venue}</Typography>
                      <Typography variant="body2" color="text.secondary" noWrap>{(e as EventSummary).description}</Typography>
                      <Box>
                        <Chip size="small" label="On sale" color="success" />
                      </Box>
                    </Stack>
                  </CardContent>
                </CardActionArea>
              </Card>
            ) : (
              <Card>
                <CardContent>
                  <Skeleton variant="text" width="80%" />
                  <Skeleton variant="text" width="60%" />
                  <Skeleton variant="rounded" height={60} />
                </CardContent>
              </Card>
            )}
          </Box>
        ))}
      </Box>
    </Stack>
  )
}

