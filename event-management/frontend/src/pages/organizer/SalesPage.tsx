import { useParams } from 'react-router-dom'
import { Button, Stack, Typography } from '@mui/material'

export default function SalesPage() {
  const { eventId } = useParams()
  const handleExport = () => {
    // TODO: fetch CSV from backend
    const csv = 'name,email,ticket\nAlice,alice@example.com,TKT-1001\nBob,bob@example.com,TKT-1002\n'
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `attendees-${eventId}.csv`
    a.click()
    URL.revokeObjectURL(url)
  }
  return (
    <Stack spacing={2}>
      <Typography variant="h5">Sales & Attendees</Typography>
      <Typography>Event ID: {eventId}</Typography>
      <Button variant="outlined" onClick={handleExport}>Export Attendees CSV</Button>
    </Stack>
  )
}

