import Alert from '@mui/material/Alert'
import Box from '@mui/material/Box'
import CircularProgress from '@mui/material/CircularProgress'
import Typography from '@mui/material/Typography'

export default function StatusMessage({ type, message }) {
  if (type === 'loading') {
    return (
      <Box
        role="status"
        sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 2, py: 4 }}
      >
        <CircularProgress size={28} />
        <Typography>{message ?? 'Loading...'}</Typography>
      </Box>
    )
  }

  if (type === 'error') {
    return <Alert severity="error">{message}</Alert>
  }

  return <Alert severity="info">{message}</Alert>
}