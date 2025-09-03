import { Alert, Button, Paper, Stack, TextField, Typography } from '@mui/material'
import { useState } from 'react'

export default function CreateEventPage() {
  const [name, setName] = useState('')
  const [date, setDate] = useState('')
  const [time, setTime] = useState('')
  const [venue, setVenue] = useState('')
  const [description, setDescription] = useState('')
  const [success, setSuccess] = useState(false)

  const handleSubmit = async () => {
    // TODO: POST to backend
    await new Promise(r => setTimeout(r, 500))
    setSuccess(true)
  }

  return (
    <Stack spacing={3}>
      <Typography variant="h5">Create Event</Typography>
      {success && <Alert severity="success">Event created successfully.</Alert>}
      <Paper sx={{ p: 2 }}>
        <Stack spacing={2}>
          <TextField label="Event Name" value={name} onChange={(e) => setName(e.target.value)} />
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
            <TextField label="Date" type="date" InputLabelProps={{ shrink: true }} value={date} onChange={(e) => setDate(e.target.value)} />
            <TextField label="Time" type="time" InputLabelProps={{ shrink: true }} value={time} onChange={(e) => setTime(e.target.value)} />
          </Stack>
          <TextField label="Venue" value={venue} onChange={(e) => setVenue(e.target.value)} />
          <TextField label="Description" value={description} multiline minRows={3} onChange={(e) => setDescription(e.target.value)} />
          <Button variant="contained" onClick={handleSubmit} disabled={!name || !date || !time || !venue}>Publish Event</Button>
        </Stack>
      </Paper>
    </Stack>
  )
}

