import {
  Box,
  Button,
  FormControl,
  InputLabel,
  MenuItem,
  Paper,
  Select,
  TextField,
  Typography,
} from '@mui/material'
import FilterListIcon from '@mui/icons-material/FilterList'
import RestartAltIcon from '@mui/icons-material/RestartAlt'
import {
  ORDER_CATEGORIES,
  ORDER_STATUSES,
  STATUS_CONFIG,
} from '../data/ordersData'

function FilterBar({
  datePreset,
  startDate,
  endDate,
  category,
  status,
  onDatePresetChange,
  onStartDateChange,
  onEndDateChange,
  onCategoryChange,
  onStatusChange,
  onReset,
}) {
  const hasActiveFilters =
    datePreset !== 'all' ||
    startDate !== '' ||
    endDate !== '' ||
    category !== 'All' ||
    status !== 'All'

  return (
    <Paper
      elevation={0}
      sx={{
        p: 2.5,
        borderRadius: 3,
        border: '1px solid #e5e7eb',
        backgroundColor: '#ffffff',
      }}
    >
      <Box
        sx={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 2,
          mb: 2,
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <FilterListIcon sx={{ color: '#4b5563', fontSize: 20 }} />
          <Typography variant="subtitle2" sx={{ fontWeight: 600, color: '#111827' }}>
            Filter Orders
          </Typography>
        </Box>
        {hasActiveFilters && (
          <Button
            size="small"
            startIcon={<RestartAltIcon />}
            onClick={onReset}
            sx={{ textTransform: 'none', fontWeight: 600 }}
          >
            Reset Filters
          </Button>
        )}
      </Box>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: '1fr',
            sm: 'repeat(2, 1fr)',
            md: 'repeat(5, 1fr)',
          },
          gap: 2,
        }}
      >
        <FormControl size="small" fullWidth>
          <InputLabel id="date-range-label">Date Range</InputLabel>
          <Select
            labelId="date-range-label"
            label="Date Range"
            value={datePreset}
            onChange={(event) => onDatePresetChange(event.target.value)}
          >
            <MenuItem value="all">All Time</MenuItem>
            <MenuItem value="7d">Last 7 Days</MenuItem>
            <MenuItem value="30d">Last 30 Days</MenuItem>
            <MenuItem value="90d">Last 90 Days</MenuItem>
            <MenuItem value="custom">Custom Range</MenuItem>
          </Select>
        </FormControl>

        <TextField
          label="From Date"
          type="date"
          size="small"
          value={startDate}
          onChange={(event) => onStartDateChange(event.target.value)}
          slotProps={{ inputLabel: { shrink: true } }}
          fullWidth
        />

        <TextField
          label="To Date"
          type="date"
          size="small"
          value={endDate}
          onChange={(event) => onEndDateChange(event.target.value)}
          slotProps={{ inputLabel: { shrink: true } }}
          fullWidth
        />

        <FormControl size="small" fullWidth>
          <InputLabel id="category-filter-label">Category</InputLabel>
          <Select
            labelId="category-filter-label"
            label="Category"
            value={category}
            onChange={(event) => onCategoryChange(event.target.value)}
          >
            <MenuItem value="All">All Categories</MenuItem>
            {ORDER_CATEGORIES.map((item) => (
              <MenuItem key={item} value={item}>
                {item}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        <FormControl size="small" fullWidth>
          <InputLabel id="status-filter-label">Status</InputLabel>
          <Select
            labelId="status-filter-label"
            label="Status"
            value={status}
            onChange={(event) => onStatusChange(event.target.value)}
          >
            <MenuItem value="All">All Statuses</MenuItem>
            {ORDER_STATUSES.map((item) => (
              <MenuItem key={item} value={item}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Box
                    sx={{
                      width: 8,
                      height: 8,
                      borderRadius: '50%',
                      backgroundColor: STATUS_CONFIG[item].color,
                    }}
                  />
                  <span>{item}</span>
                </Box>
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Box>
    </Paper>
  )
}

export default FilterBar
