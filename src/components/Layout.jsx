import { Link as RouterLink, Outlet } from 'react-router'
import AppBar from '@mui/material/AppBar'
import Toolbar from '@mui/material/Toolbar'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import Container from '@mui/material/Container'
import Box from '@mui/material/Box'

export default function Layout() {
  return (
    <>
      <AppBar position="static">
        <Toolbar>
          <Typography
            variant="h6"
            component={RouterLink}
            to="/"
            sx={{ flexGrow: 1, color: 'inherit', textDecoration: 'none' }}
          >
            Book Discovery
          </Typography>

          <Box component="nav" aria-label="Main navigation">
            <Button color="inherit" component={RouterLink} to="/">
              Search
            </Button>
            <Button color="inherit" component={RouterLink} to="/reading-list">
              Reading List
            </Button>
          </Box>
        </Toolbar>
      </AppBar>

      <Container component="main" sx={{ py: 4 }}>
        <Outlet />
      </Container>
    </>
  )
}