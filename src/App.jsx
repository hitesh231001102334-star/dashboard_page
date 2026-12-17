import { useMemo, useState } from 'react'
import {
  Box,
  Chip,
  Container,
  CssBaseline,
  ThemeProvider,
  Typography,
  createTheme,
} from '@mui/material'
import AssessmentOutlinedIcon from '@mui/icons-material/AssessmentOutlined'
import FilterBar from './components/FilterBar'
import OrderStatusChart from './components/OrderStatusChart'
import RecentOrdersTable from './components/RecentOrdersTable'
import RevenueSalesChart from './components/RevenueSalesChart'
import SummaryCards from './components/SummaryCards'
import {
  INITIAL_ORDERS,
  ORDER_STATUSES,
  STATUS_CONFIG,
  formatShortDate,
} from './data/ordersData'

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#2563eb',
    },
    background: {
      default: '#f4f6f9',
      paper: '#ffffff',
    },
  },
  typography: {
    fontFamily: "'Inter', 'Roboto', system-ui, -apple-system, sans-serif",
  },
  shape: {
    borderRadius: 10,
  },
})

const toIsoDate = (date) => {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

const getPresetDates = (preset) => {
  if (preset === 'all' || preset === 'custom') {
    return { start: '', end: '' }
  }

  const end = new Date()
  end.setHours(0, 0, 0, 0)
  const start = new Date(end)
  const offsetMap = {
    '7d': 6,
    '30d': 29,
    '90d': 89,
  }
  start.setDate(start.getDate() - (offsetMap[preset] ?? 0))

  return {
    start: toIsoDate(start),
    end: toIsoDate(end),
  }
}

function App() {
  const [datePreset, setDatePreset] = useState('all')
  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate] = useState('')
  const [category, setCategory] = useState('All')
  const [status, setStatus] = useState('All')

  const handleDatePresetChange = (preset) => {
    setDatePreset(preset)
    if (preset === 'custom') {
      return
    }
    const { start, end } = getPresetDates(preset)
    setStartDate(start)
    setEndDate(end)
  }

  const handleStartDateChange = (value) => {
    setStartDate(value)
    setDatePreset(value || endDate ? 'custom' : 'all')
  }

  const handleEndDateChange = (value) => {
    setEndDate(value)
    setDatePreset(startDate || value ? 'custom' : 'all')
  }

  const handleResetFilters = () => {
    setDatePreset('all')
    setStartDate('')
    setEndDate('')
    setCategory('All')
    setStatus('All')
  }

  const filteredOrders = useMemo(() => {
    return INITIAL_ORDERS.filter((order) => {
      if (startDate && order.date < startDate) return false
      if (endDate && order.date > endDate) return false
      if (category !== 'All' && order.category !== category) return false
      if (status !== 'All' && order.status !== status) return false
      return true
    }).sort((a, b) => b.date.localeCompare(a.date))
  }, [startDate, endDate, category, status])

  const metrics = useMemo(() => {
    const activeOrders = filteredOrders.filter((order) => order.status !== 'Cancelled')
    const totalRevenue = activeOrders.reduce((sum, order) => sum + order.amount, 0)
    const totalUnitsSold = activeOrders.reduce((sum, order) => sum + order.items, 0)
    const totalOrders = filteredOrders.length
    const completedOrders = filteredOrders.filter(
      (order) => order.status === 'Completed'
    ).length
    const avgOrderValue = activeOrders.length > 0 ? totalRevenue / activeOrders.length : 0
    const completionRate =
      totalOrders > 0 ? Math.round((completedOrders / totalOrders) * 100) : 0

    const customerOrderCounts = new Map()
    filteredOrders.forEach((order) => {
      customerOrderCounts.set(
        order.customerId,
        (customerOrderCounts.get(order.customerId) || 0) + 1
      )
    })

    const uniqueCustomers = customerOrderCounts.size
    let repeatCustomers = 0
    customerOrderCounts.forEach((count) => {
      if (count > 1) repeatCustomers += 1
    })

    return {
      totalRevenue,
      totalUnitsSold,
      totalOrders,
      completedOrders,
      avgOrderValue,
      completionRate,
      uniqueCustomers,
      repeatCustomers,
    }
  }, [filteredOrders])

  const trendData = useMemo(() => {
    const byDate = new Map()

    filteredOrders.forEach((order) => {
      if (order.status === 'Cancelled') return
      const existing = byDate.get(order.date) || { date: order.date, revenue: 0, sales: 0 }
      existing.revenue = Number((existing.revenue + order.amount).toFixed(2))
      existing.sales += order.items
      byDate.set(order.date, existing)
    })

    return Array.from(byDate.values())
      .sort((a, b) => a.date.localeCompare(b.date))
      .map((entry) => ({
        ...entry,
        label: formatShortDate(entry.date),
      }))
  }, [filteredOrders])

  const statusCounts = useMemo(() => {
    const counts = ORDER_STATUSES.reduce((acc, item) => {
      acc[item] = 0
      return acc
    }, {})

    filteredOrders.forEach((order) => {
      if (counts[order.status] !== undefined) {
        counts[order.status] += 1
      }
    })

    return counts
  }, [filteredOrders])

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ minHeight: '100vh', backgroundColor: '#f4f6f9', py: { xs: 2.5, md: 4 } }}>
        <Container maxWidth="xl">
          <Box
            sx={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 2,
              mb: 3,
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <Box
                sx={{
                  width: 44,
                  height: 44,
                  borderRadius: 2.5,
                  backgroundColor: '#2563eb',
                  color: '#ffffff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 6px 16px rgba(37, 99, 235, 0.25)',
                }}
              >
                <AssessmentOutlinedIcon />
              </Box>
              <Box>
                <Typography
                  variant="h5"
                  sx={{ fontWeight: 700, color: '#111827', letterSpacing: '-0.02em' }}
                >
                  Order Management Dashboard
                </Typography>
                <Typography variant="body2" sx={{ color: '#6b7280' }}>
                  Track revenue, sales volume, customer activity, and order fulfillment
                </Typography>
              </Box>
            </Box>

            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
              {ORDER_STATUSES.map((item) => (
                <Chip
                  key={item}
                  size="small"
                  label={
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
                      <Box
                        sx={{
                          width: 8,
                          height: 8,
                          borderRadius: '50%',
                          backgroundColor: STATUS_CONFIG[item].color,
                        }}
                      />
                      <span>
                        {item}: {statusCounts[item]}
                      </span>
                    </Box>
                  }
                  sx={{
                    backgroundColor: '#ffffff',
                    border: '1px solid #e5e7eb',
                    color: '#374151',
                    fontWeight: 500,
                  }}
                />
              ))}
            </Box>
          </Box>

          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
            <FilterBar
              datePreset={datePreset}
              startDate={startDate}
              endDate={endDate}
              category={category}
              status={status}
              onDatePresetChange={handleDatePresetChange}
              onStartDateChange={handleStartDateChange}
              onEndDateChange={handleEndDateChange}
              onCategoryChange={setCategory}
              onStatusChange={setStatus}
              onReset={handleResetFilters}
            />

            <SummaryCards metrics={metrics} />

            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: { xs: '1fr', lg: '2fr 1fr' },
                gap: 2.5,
              }}
            >
              <RevenueSalesChart data={trendData} />
              <OrderStatusChart
                statusCounts={statusCounts}
                totalOrders={filteredOrders.length}
              />
            </Box>

            <RecentOrdersTable orders={filteredOrders} />
          </Box>
        </Container>
      </Box>
    </ThemeProvider>
  )
}

export default App
