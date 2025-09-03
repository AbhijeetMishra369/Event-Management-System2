import { Alert, Box, Button, Paper, Stack, TextField, Typography } from '@mui/material'
import { useState } from 'react'
import { Scanner, type IDetectedBarcode } from '@yudiel/react-qr-scanner'

export default function ValidateTicketPage() {
  const [manualCode, setManualCode] = useState('')
  const [status, setStatus] = useState<'valid' | 'invalid' | 'used' | null>(null)

  const validate = async (code: string) => {
    // TODO: call backend validation endpoint
    await new Promise(r => setTimeout(r, 300))
    if (code.endsWith('1')) setStatus('valid')
    else if (code.endsWith('2')) setStatus('used')
    else setStatus('invalid')
  }

  return (
    <Stack spacing={3}>
      <Typography variant="h5">Validate Tickets</Typography>
      <Paper sx={{ p: 2 }}>
        <Stack spacing={2}>
          <Typography>Scan QR Code</Typography>
          <Box sx={{ maxWidth: 420 }}>
            <Scanner onScan={(codes: IDetectedBarcode[]) => { if (codes[0]?.rawValue) { void validate(codes[0].rawValue) } }} onError={() => {}} constraints={{ facingMode: 'environment' }} />
          </Box>
        </Stack>
      </Paper>
      <Paper sx={{ p: 2 }}>
        <Stack spacing={2}>
          <Typography>Manual Entry</Typography>
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
            <TextField label="Ticket Code" value={manualCode} onChange={(e) => setManualCode(e.target.value)} />
            <Button variant="contained" onClick={() => validate(manualCode)} disabled={!manualCode}>Validate</Button>
          </Stack>
        </Stack>
      </Paper>
      {status && (
        <Alert severity={status === 'valid' ? 'success' : status === 'used' ? 'warning' : 'error'}>
          {status === 'valid' ? 'Ticket valid. Welcome!' : status === 'used' ? 'Ticket already used.' : 'Invalid ticket.'}
        </Alert>
      )}
    </Stack>
  )
}

