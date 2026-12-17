import { Box, Card, CardContent, Typography } from '@mui/material'
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts'
import { ORDER_STATUSES, STATUS_CONFIG } from '../data/ordersData'

function CustomTooltip({ active, payload }) {
  if (!active || !payload || payload.length === 0) {
    return null
  }

  const item = payload[0].payload
  return (
    <Box
      sx={{
        backgroundColor: '#ffffff',
        border: '1px solid #e5e7eb',
        borderRadius: 2,
        px: 1.5,
        py: 1,
        boxShadow: '0 8px 20px rgba(15, 23, 42, 0.08)',
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
        <Box
          sx={{
            width: 8,
            height: 8,
            borderRadius: '50%',
            backgroundColor: item.color,
          }}
        />
        <Typography variant="caption" sx={{ fontWeight: 700, color: '#111827' }}>
          {item.name}
        </Typography>
      </Box>
      <Typography variant="caption" sx={{ color: '#4b5563', display: 'block', mt: 0.25 }}>
        {item.value} orders ({item.percent}%)
      </Typography>
    </Box>
  )
}

function OrderStatusChart({ statusCounts, totalOrders }) {
  const chartData = ORDER_STATUSES.map((status) => {
    const count = statusCounts[status] || 0
    const percent = totalOrders > 0 ? Math.round((count / totalOrders) * 100) : 0
    return {
      name: status,
      value: count,
      percent,
      color: STATUS_CONFIG[status].color,
    }
  })

  const nonZeroData = chartData.filter((item) => item.value > 0)

  return (
    <Card
      elevation={0}
      sx={{
        borderRadius: 3,
        border: '1px solid #e5e7eb',
        backgroundColor: '#ffffff',
        height: '100%',
      }}
    >
      <CardContent sx={{ p: 2.5, height: '100%', display: 'flex', flexDirection: 'column' }}>
        <Box sx={{ mb: 1.5 }}>
          <Typography variant="h6" sx={{ fontWeight: 600, color: '#111827', fontSize: '1.05rem' }}>
            Order Status Breakdown
          </Typography>
          <Typography variant="body2" sx={{ color: '#6b7280', fontSize: '0.82rem' }}>
            Distribution across fulfillment states
          </Typography>
        </Box>

        {totalOrders === 0 ? (
          <Box
            sx={{
              flex: 1,
              minHeight: 240,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#9ca3af',
            }}
          >
            <Typography variant="body2">No orders match the selected filters.</Typography>
          </Box>
        ) : (
          <Box sx={{ width: '100%', height: 230 }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={nonZeroData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={56}
                  outerRadius={88}
                  paddingAngle={3}
                >
                  {nonZeroData.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} stroke="#ffffff" strokeWidth={2} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
          </Box>
        )}

        <Box
          sx={{
            mt: 'auto',
            pt: 1.5,
            borderTop: '1px solid #f3f4f6',
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: 1.25,
          }}
        >
          {chartData.map((item) => (
            <Box
              key={item.name}
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                px: 1.25,
                py: 0.75,
                borderRadius: 2,
                backgroundColor: '#f9fafb',
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Box
                  sx={{
                    width: 10,
                    height: 10,
                    borderRadius: '50%',
                    backgroundColor: item.color,
                    flexShrink: 0,
                  }}
                />
                <Typography variant="caption" sx={{ fontWeight: 600, color: '#374151' }}>
                  {item.name}
                </Typography>
              </Box>
              <Typography variant="caption" sx={{ fontWeight: 700, color: '#111827' }}>
                {item.value}
              </Typography>
            </Box>
          ))}
        </Box>
      </CardContent>
    </Card>
  )
}

export default OrderStatusChart
