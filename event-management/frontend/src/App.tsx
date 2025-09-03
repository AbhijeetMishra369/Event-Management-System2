import { Outlet, Link } from 'react-router-dom'
import { AppBar, Box, Button, Container, CssBaseline, Toolbar, Typography } from '@mui/material'

function App() {
  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', flexDirection: 'column' }}>
      <CssBaseline />
      <AppBar position="static" color="primary" enableColorOnDark>
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            EventX
          </Typography>
          <Button color="inherit" component={Link} to="/">Discover</Button>
          <Button color="inherit" component={Link} to="/my-tickets">My Tickets</Button>
          <Button color="inherit" component={Link} to="/organizer/dashboard">Organizer</Button>
        </Toolbar>
      </AppBar>

      <Container sx={{ py: 4, flexGrow: 1 }}>
        <Outlet />
      </Container>

      <Box component="footer" sx={{ py: 3, textAlign: 'center', borderTop: '1px solid', borderColor: 'divider' }}>
        <Typography variant="body2">© {new Date().getFullYear()} EventX. All rights reserved.</Typography>
      </Box>
    </Box>
  )
}

export default App
