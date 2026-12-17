export const ORDER_STATUSES = ['Completed', 'Processing', 'Pending', 'Cancelled']

export const ORDER_CATEGORIES = [
  'Electronics',
  'Apparel',
  'Home & Kitchen',
  'Sports & Fitness',
  'Books & Media',
]

export const STATUS_CONFIG = {
  Completed: {
    color: '#16a34a',
    bg: '#dcfce7',
    border: '#86efac',
  },
  Processing: {
    color: '#2563eb',
    bg: '#dbeafe',
    border: '#93c5fd',
  },
  Pending: {
    color: '#d97706',
    bg: '#fef3c7',
    border: '#fcd34d',
  },
  Cancelled: {
    color: '#dc2626',
    bg: '#fee2e2',
    border: '#fca5a5',
  },
}

const daysAgo = (days) => {
  const date = new Date()
  date.setHours(0, 0, 0, 0)
  date.setDate(date.getDate() - days)
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export const INITIAL_ORDERS = [
  { id: 'ORD-1042', customerId: 'C-201', customer: 'Aarav Mehta', email: 'aarav.mehta@example.com', category: 'Electronics', product: 'Noise-Canceling Headphones', items: 2, amount: 349.98, status: 'Completed', date: daysAgo(0) },
  { id: 'ORD-1041', customerId: 'C-202', customer: 'Priya Nair', email: 'priya.nair@example.com', category: 'Apparel', product: 'Linen Blazer', items: 1, amount: 129.50, status: 'Processing', date: daysAgo(0) },
  { id: 'ORD-1040', customerId: 'C-203', customer: 'Liam OConnor', email: 'liam.oc@example.com', category: 'Home & Kitchen', product: 'Espresso Grinder', items: 1, amount: 215.00, status: 'Pending', date: daysAgo(1) },
  { id: 'ORD-1039', customerId: 'C-204', customer: 'Sneha Kulkarni', email: 'sneha.k@example.com', category: 'Sports & Fitness', product: 'Carbon Yoga Mat', items: 3, amount: 174.00, status: 'Completed', date: daysAgo(1) },
  { id: 'ORD-1038', customerId: 'C-205', customer: 'Daniel Brooks', email: 'd.brooks@example.com', category: 'Books & Media', product: 'Design Systems Handbook', items: 4, amount: 156.00, status: 'Completed', date: daysAgo(2) },
  { id: 'ORD-1037', customerId: 'C-206', customer: 'Maya Lin', email: 'maya.lin@example.com', category: 'Electronics', product: 'Mechanical Keyboard', items: 1, amount: 168.00, status: 'Cancelled', date: daysAgo(2) },
  { id: 'ORD-1036', customerId: 'C-201', customer: 'Aarav Mehta', email: 'aarav.mehta@example.com', category: 'Home & Kitchen', product: 'Ceramic Pour-Over Set', items: 2, amount: 94.00, status: 'Completed', date: daysAgo(3) },
  { id: 'ORD-1035', customerId: 'C-207', customer: 'Noah Patel', email: 'noah.patel@example.com', category: 'Electronics', product: '4K USB-C Monitor', items: 1, amount: 489.00, status: 'Processing', date: daysAgo(3) },
  { id: 'ORD-1034', customerId: 'C-208', customer: 'Elena Rostova', email: 'elena.r@example.com', category: 'Apparel', product: 'Merino Wool Sweater', items: 2, amount: 198.00, status: 'Completed', date: daysAgo(4) },
  { id: 'ORD-1033', customerId: 'C-209', customer: 'Rohan Verma', email: 'rohan.v@example.com', category: 'Sports & Fitness', product: 'Adjustable Dumbbells', items: 2, amount: 310.00, status: 'Pending', date: daysAgo(5) },
  { id: 'ORD-1032', customerId: 'C-210', customer: 'Chloe Bennett', email: 'chloe.b@example.com', category: 'Books & Media', product: 'TypeScript Deep Dive', items: 2, amount: 78.00, status: 'Completed', date: daysAgo(5) },
  { id: 'ORD-1031', customerId: 'C-211', customer: 'Vikram Singh', email: 'vikram.s@example.com', category: 'Electronics', product: 'Smart Desk Lamp', items: 3, amount: 237.00, status: 'Completed', date: daysAgo(6) },
  { id: 'ORD-1030', customerId: 'C-212', customer: 'Hannah Kim', email: 'hannah.kim@example.com', category: 'Home & Kitchen', product: 'Cast Iron Dutch Oven', items: 1, amount: 145.00, status: 'Processing', date: daysAgo(8) },
  { id: 'ORD-1029', customerId: 'C-213', customer: 'Ethan Wright', email: 'ethan.w@example.com', category: 'Apparel', product: 'Waterproof Shell Jacket', items: 1, amount: 210.00, status: 'Cancelled', date: daysAgo(9) },
  { id: 'ORD-1028', customerId: 'C-202', customer: 'Priya Nair', email: 'priya.nair@example.com', category: 'Electronics', product: 'Wireless Trackpad', items: 1, amount: 129.00, status: 'Completed', date: daysAgo(10) },
  { id: 'ORD-1027', customerId: 'C-214', customer: 'Lucas Silva', email: 'lucas.s@example.com', category: 'Sports & Fitness', product: 'Running Hydration Vest', items: 2, amount: 164.00, status: 'Completed', date: daysAgo(12) },
  { id: 'ORD-1026', customerId: 'C-215', customer: 'Ananya Rao', email: 'ananya.rao@example.com', category: 'Home & Kitchen', product: 'Air Fryer Pro', items: 1, amount: 189.99, status: 'Pending', date: daysAgo(14) },
  { id: 'ORD-1025', customerId: 'C-216', customer: 'Oliver Grant', email: 'oliver.g@example.com', category: 'Books & Media', product: 'Clean Architecture', items: 3, amount: 114.00, status: 'Completed', date: daysAgo(15) },
  { id: 'ORD-1024', customerId: 'C-204', customer: 'Sneha Kulkarni', email: 'sneha.k@example.com', category: 'Apparel', product: 'Running Shorts Pack', items: 3, amount: 117.00, status: 'Completed', date: daysAgo(17) },
  { id: 'ORD-1023', customerId: 'C-217', customer: 'Sofia Martinez', email: 'sofia.m@example.com', category: 'Electronics', product: 'Portable SSD 2TB', items: 2, amount: 358.00, status: 'Processing', date: daysAgo(19) },
  { id: 'ORD-1022', customerId: 'C-218', customer: 'Kabir Joshi', email: 'kabir.j@example.com', category: 'Sports & Fitness', product: 'Resistance Band Kit', items: 4, amount: 136.00, status: 'Completed', date: daysAgo(21) },
  { id: 'ORD-1021', customerId: 'C-219', customer: 'Grace Foster', email: 'grace.f@example.com', category: 'Home & Kitchen', product: 'Bamboo Knife Block', items: 1, amount: 112.00, status: 'Cancelled', date: daysAgo(23) },
  { id: 'ORD-1020', customerId: 'C-220', customer: 'Arjun Desai', email: 'arjun.d@example.com', category: 'Electronics', product: 'USB-C Docking Station', items: 1, amount: 229.00, status: 'Completed', date: daysAgo(25) },
  { id: 'ORD-1019', customerId: 'C-208', customer: 'Elena Rostova', email: 'elena.r@example.com', category: 'Books & Media', product: 'Refactoring Guide', items: 2, amount: 96.00, status: 'Completed', date: daysAgo(27) },
  { id: 'ORD-1018', customerId: 'C-221', customer: 'Marcus Reed', email: 'marcus.r@example.com', category: 'Apparel', product: 'Canvas Sneakers', items: 2, amount: 176.00, status: 'Pending', date: daysAgo(29) },
  { id: 'ORD-1017', customerId: 'C-222', customer: 'Diya Kapoor', email: 'diya.k@example.com', category: 'Electronics', product: 'Bluetooth Speaker', items: 2, amount: 198.00, status: 'Completed', date: daysAgo(34) },
  { id: 'ORD-1016', customerId: 'C-207', customer: 'Noah Patel', email: 'noah.patel@example.com', category: 'Home & Kitchen', product: 'Electric Kettle', items: 1, amount: 79.00, status: 'Completed', date: daysAgo(38) },
  { id: 'ORD-1015', customerId: 'C-223', customer: 'Clara Nguyen', email: 'clara.n@example.com', category: 'Sports & Fitness', product: 'Smart Jump Rope', items: 2, amount: 88.00, status: 'Processing', date: daysAgo(42) },
  { id: 'ORD-1014', customerId: 'C-224', customer: 'Samuel Park', email: 'samuel.p@example.com', category: 'Apparel', product: 'Denim Overshirt', items: 1, amount: 108.00, status: 'Completed', date: daysAgo(47) },
  { id: 'ORD-1013', customerId: 'C-211', customer: 'Vikram Singh', email: 'vikram.s@example.com', category: 'Books & Media', product: 'Data-Intensive Apps', items: 2, amount: 104.00, status: 'Completed', date: daysAgo(52) },
  { id: 'ORD-1012', customerId: 'C-225', customer: 'Nisha Gupta', email: 'nisha.g@example.com', category: 'Electronics', product: 'Webcam 1080p Pro', items: 1, amount: 142.00, status: 'Cancelled', date: daysAgo(56) },
  { id: 'ORD-1011', customerId: 'C-214', customer: 'Lucas Silva', email: 'lucas.s@example.com', category: 'Home & Kitchen', product: 'Stainless Blender', items: 1, amount: 165.00, status: 'Completed', date: daysAgo(61) },
  { id: 'ORD-1010', customerId: 'C-226', customer: 'Zoe Mercer', email: 'zoe.m@example.com', category: 'Sports & Fitness', product: 'Kettlebell 16kg', items: 1, amount: 95.00, status: 'Pending', date: daysAgo(67) },
  { id: 'ORD-1009', customerId: 'C-217', customer: 'Sofia Martinez', email: 'sofia.m@example.com', category: 'Apparel', product: 'Cotton Chino Pants', items: 2, amount: 158.00, status: 'Completed', date: daysAgo(73) },
  { id: 'ORD-1008', customerId: 'C-227', customer: 'Dev Sharma', email: 'dev.sharma@example.com', category: 'Electronics', product: 'Ergonomic Mouse', items: 3, amount: 267.00, status: 'Completed', date: daysAgo(79) },
  { id: 'ORD-1007', customerId: 'C-228', customer: 'Rachel Green', email: 'rachel.g@example.com', category: 'Home & Kitchen', product: 'Smart Thermostat', items: 1, amount: 249.00, status: 'Processing', date: daysAgo(84) },
  { id: 'ORD-1006', customerId: 'C-220', customer: 'Arjun Desai', email: 'arjun.d@example.com', category: 'Books & Media', product: 'Pragmatic Programmer', items: 2, amount: 92.00, status: 'Completed', date: daysAgo(94) },
  { id: 'ORD-1005', customerId: 'C-229', customer: 'Amara Okafor', email: 'amara.o@example.com', category: 'Electronics', product: 'Tablet Stand Aluminum', items: 2, amount: 118.00, status: 'Completed', date: daysAgo(102) },
]

export const formatCurrency = (value) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 2,
  }).format(value)

export const formatShortDate = (isoDate) => {
  const [year, month, day] = isoDate.split('-').map(Number)
  const date = new Date(year, month - 1, day)
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  })
}
