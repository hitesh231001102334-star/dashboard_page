import { Box, Chip } from '@mui/material'
import { STATUS_CONFIG } from '../data/ordersData'

function StatusBadge({ status }) {
  const palette = STATUS_CONFIG[status] || {
    color: '#4b5563',
    bg: '#f3f4f6',
    border: '#d1d5db',
  }

  return (
    <Chip
      size="small"
      variant="outlined"
      label={
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
          <Box
            sx={{
              width: 8,
              height: 8,
              borderRadius: '50%',
              backgroundColor: palette.color,
              flexShrink: 0,
            }}
          />
          <span>{status}</span>
        </Box>
      }
      sx={{
        backgroundColor: palette.bg,
        color: palette.color,
        borderColor: palette.border,
        fontWeight: 600,
        fontSize: '0.75rem',
        height: 26,
        '& .MuiChip-label': {
          px: 1.25,
        },
      }}
    />
  )
}

export default StatusBadge
