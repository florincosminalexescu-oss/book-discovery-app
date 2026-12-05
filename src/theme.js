import { createTheme } from '@mui/material/styles'

const theme = createTheme({
  palette: {
    primary: { main: '#5d4037' },
    secondary: { main: '#00897b' },
  },
  typography: {
    button: { textTransform: 'none' },
  },
  shape: { borderRadius: 8 },
})

export default theme