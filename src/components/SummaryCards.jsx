import { Box, Card, CardContent, Typography } from '@mui/material'
import AttachMoneyIcon from '@mui/icons-material/AttachMoney'
import TrendingUpIcon from '@mui/icons-material/TrendingUp'
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined'
import PeopleOutlineIcon from '@mui/icons-material/PeopleOutline'
import { formatCurrency } from '../data/ordersData'

function SummaryCards({ metrics }) {
  const cards = [
    {
      title: 'Revenue',
      value: formatCurrency(metrics.totalRevenue),
      subtitle: `Avg ${formatCurrency(metrics.avgOrderValue)} per active order`,
      icon: <AttachMoneyIcon sx={{ color: '#2563eb' }} />,
      iconBg: '#eff6ff',
      accent: '#2563eb',
    },
    {
      title: 'Sales',
      value: metrics.totalUnitsSold.toLocaleString(),
      subtitle: `${metrics.completedOrders} completed orders fulfilled`,
      icon: <TrendingUpIcon sx={{ color: '#0d9488' }} />,
      iconBg: '#f0fdfa',
      accent: '#0d9488',
    },
    {
      title: 'Orders',
      value: metrics.totalOrders.toLocaleString(),
      subtitle: `${metrics.completionRate}% completion rate`,
      icon: <ShoppingBagOutlinedIcon sx={{ color: '#7c3aed' }} />,
      iconBg: '#f5f3ff',
      accent: '#7c3aed',
    },
    {
      title: 'Customers',
      value: metrics.uniqueCustomers.toLocaleString(),
      subtitle: `${metrics.repeatCustomers} repeat buyers in selection`,
      icon: <PeopleOutlineIcon sx={{ color: '#d97706' }} />,
      iconBg: '#fffbeb',
      accent: '#d97706',
    },
  ]

  return (
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: {
          xs: '1fr',
          sm: 'repeat(2, 1fr)',
          lg: 'repeat(4, 1fr)',
        },
        gap: 2.5,
      }}
    >
      {cards.map((card) => (
        <Card
          key={card.title}
          elevation={0}
          sx={{
            borderRadius: 3,
            border: '1px solid #e5e7eb',
            backgroundColor: '#ffffff',
            transition: 'box-shadow 0.2s ease, transform 0.2s ease',
            '&:hover': {
              boxShadow: '0 8px 24px rgba(15, 23, 42, 0.06)',
              transform: 'translateY(-1px)',
            },
          }}
        >
          <CardContent sx={{ p: 2.5, '&:last-child': { pb: 2.5 } }}>
            <Box
              sx={{
                display: 'flex',
                alignItems: 'flex-start',
                justifyContent: 'space-between',
                gap: 2,
              }}
            >
              <Box>
                <Typography
                  variant="body2"
                  sx={{ color: '#6b7280', fontWeight: 500, mb: 0.75 }}
                >
                  {card.title}
                </Typography>
                <Typography
                  variant="h4"
                  sx={{
                    fontWeight: 700,
                    color: '#111827',
                    letterSpacing: '-0.02em',
                    fontSize: { xs: '1.65rem', md: '1.85rem' },
                  }}
                >
                  {card.value}
                </Typography>
              </Box>
              <Box
                sx={{
                  width: 44,
                  height: 44,
                  borderRadius: 2.5,
                  backgroundColor: card.iconBg,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                {card.icon}
              </Box>
            </Box>
            <Typography
              variant="caption"
              sx={{
                display: 'block',
                mt: 1.5,
                color: '#6b7280',
                fontSize: '0.78rem',
              }}
            >
              {card.subtitle}
            </Typography>
          </CardContent>
        </Card>
      ))}
    </Box>
  )
}

export default SummaryCards
