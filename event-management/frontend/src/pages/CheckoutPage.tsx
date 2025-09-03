import { useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { Alert, Box, Button, Paper, Stack, TextField, Typography } from '@mui/material'
import { useState } from 'react'

export default function CheckoutPage() {
  const { eventId } = useParams()
  const [params] = useSearchParams()
  const ticketType = params.get('type') ?? 'ga'
  const [quantity, setQuantity] = useState(1)
  const [email, setEmail] = useState('')
  const [processing, setProcessing] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const navigate = useNavigate()

  const handlePay = async () => {
    setProcessing(true)
    setError(null)
    try {
      // TODO: call backend to create order and mock payment
      await new Promise(r => setTimeout(r, 700))
      navigate('/my-tickets', { state: { success: true } })
    } catch (e: any) {
      setError('Payment failed. Please try again.')
    } finally {
      setProcessing(false)
    }
  }

  return (
    <Stack spacing={3}>
      <Typography variant="h5">Checkout</Typography>
      <Paper sx={{ p: 2 }}>
        <Stack spacing={2}>
          <Typography>Event ID: {eventId}</Typography>
          <Typography>Ticket Type: {ticketType}</Typography>
          <TextField type="number" label="Quantity" value={quantity} onChange={(e) => setQuantity(Math.max(1, Number(e.target.value)))} inputProps={{ min: 1 }} />
          <TextField type="email" label="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
          {error && <Alert severity="error">{error}</Alert>}
          <Box>
            <Button variant="contained" disabled={processing || !email} onClick={handlePay}>Pay Now</Button>
          </Box>
        </Stack>
      </Paper>
    </Stack>
  )
}

