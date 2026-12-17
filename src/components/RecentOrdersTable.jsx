import { useState } from 'react'
import {
  Box,
  Card,
  CardContent,
  InputAdornment,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  TextField,
  Typography,
} from '@mui/material'
import SearchIcon from '@mui/icons-material/Search'
import StatusBadge from './StatusBadge'
import { formatCurrency, formatShortDate } from '../data/ordersData'

function RecentOrdersTable({ orders }) {
  const [searchQuery, setSearchQuery] = useState('')
  const [page, setPage] = useState(0)
  const [rowsPerPage, setRowsPerPage] = useState(8)

  const normalizedQuery = searchQuery.trim().toLowerCase()
  const visibleOrders = normalizedQuery
    ? orders.filter(
        (order) =>
          order.id.toLowerCase().includes(normalizedQuery) ||
          order.customer.toLowerCase().includes(normalizedQuery) ||
          order.product.toLowerCase().includes(normalizedQuery) ||
          order.category.toLowerCase().includes(normalizedQuery)
      )
    : orders

  const safePage =
    page * rowsPerPage >= visibleOrders.length ? 0 : page

  const paginatedOrders = visibleOrders.slice(
    safePage * rowsPerPage,
    safePage * rowsPerPage + rowsPerPage
  )

  return (
    <Card
      elevation={0}
      sx={{
        borderRadius: 3,
        border: '1px solid #e5e7eb',
        backgroundColor: '#ffffff',
      }}
    >
      <CardContent sx={{ p: 2.5, '&:last-child': { pb: 1.5 } }}>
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
          <Box>
            <Typography variant="h6" sx={{ fontWeight: 600, color: '#111827', fontSize: '1.05rem' }}>
              Recent Orders
            </Typography>
            <Typography variant="body2" sx={{ color: '#6b7280', fontSize: '0.82rem' }}>
              Showing {visibleOrders.length} matching {visibleOrders.length === 1 ? 'order' : 'orders'}
            </Typography>
          </Box>

          <TextField
            size="small"
            placeholder="Search ID, customer, product..."
            value={searchQuery}
            onChange={(event) => {
              setSearchQuery(event.target.value)
              setPage(0)
            }}
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon sx={{ fontSize: 18, color: '#9ca3af' }} />
                  </InputAdornment>
                ),
              },
            }}
            sx={{ minWidth: { xs: '100%', sm: 260 } }}
          />
        </Box>

        <TableContainer>
          <Table size="small" sx={{ minWidth: 720 }}>
            <TableHead>
              <TableRow sx={{ backgroundColor: '#f9fafb' }}>
                <TableCell sx={{ fontWeight: 600, color: '#4b5563', py: 1.5 }}>Order ID</TableCell>
                <TableCell sx={{ fontWeight: 600, color: '#4b5563', py: 1.5 }}>Customer</TableCell>
                <TableCell sx={{ fontWeight: 600, color: '#4b5563', py: 1.5 }}>Product</TableCell>
                <TableCell sx={{ fontWeight: 600, color: '#4b5563', py: 1.5 }}>Category</TableCell>
                <TableCell sx={{ fontWeight: 600, color: '#4b5563', py: 1.5 }}>Date</TableCell>
                <TableCell align="right" sx={{ fontWeight: 600, color: '#4b5563', py: 1.5 }}>
                  Items
                </TableCell>
                <TableCell align="right" sx={{ fontWeight: 600, color: '#4b5563', py: 1.5 }}>
                  Amount
                </TableCell>
                <TableCell sx={{ fontWeight: 600, color: '#4b5563', py: 1.5 }}>Status</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {paginatedOrders.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={8} align="center" sx={{ py: 5, color: '#9ca3af' }}>
                    No orders found for the current filters.
                  </TableCell>
                </TableRow>
              ) : (
                paginatedOrders.map((order) => (
                  <TableRow
                    key={order.id}
                    hover
                    sx={{
                      '&:last-child td': { borderBottom: 0 },
                    }}
                  >
                    <TableCell sx={{ fontWeight: 600, color: '#111827', py: 1.5 }}>
                      {order.id}
                    </TableCell>
                    <TableCell sx={{ py: 1.5 }}>
                      <Typography variant="body2" sx={{ fontWeight: 500, color: '#111827' }}>
                        {order.customer}
                      </Typography>
                      <Typography variant="caption" sx={{ color: '#6b7280' }}>
                        {order.email}
                      </Typography>
                    </TableCell>
                    <TableCell sx={{ color: '#374151', py: 1.5 }}>{order.product}</TableCell>
                    <TableCell sx={{ color: '#4b5563', py: 1.5 }}>{order.category}</TableCell>
                    <TableCell sx={{ color: '#4b5563', py: 1.5, whiteSpace: 'nowrap' }}>
                      {formatShortDate(order.date)}
                    </TableCell>
                    <TableCell align="right" sx={{ color: '#374151', py: 1.5 }}>
                      {order.items}
                    </TableCell>
                    <TableCell align="right" sx={{ fontWeight: 600, color: '#111827', py: 1.5 }}>
                      {formatCurrency(order.amount)}
                    </TableCell>
                    <TableCell sx={{ py: 1.5 }}>
                      <StatusBadge status={order.status} />
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </TableContainer>

        <TablePagination
          component="div"
          count={visibleOrders.length}
          page={safePage}
          onPageChange={(_, newPage) => setPage(newPage)}
          rowsPerPage={rowsPerPage}
          onRowsPerPageChange={(event) => {
            setRowsPerPage(parseInt(event.target.value, 10))
            setPage(0)
          }}
          rowsPerPageOptions={[5, 8, 15]}
        />
      </CardContent>
    </Card>
  )
}

export default RecentOrdersTable
