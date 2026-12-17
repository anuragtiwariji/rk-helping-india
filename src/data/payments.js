// Mock payment / transaction records (demo only — no real payments)

export const payments = [
  { id: 'TXN-10458', user: 'Amit Sharma', email: 'amit@example.com', plan: 'Gold Member', amount: 499, method: 'UPI', date: '2026-12-10', status: 'success' },
  { id: 'TXN-10457', user: 'Sneha Iyer', email: 'sneha@example.com', plan: 'Gold Yearly', amount: 4999, method: 'Card', date: '2026-12-09', status: 'success' },
  { id: 'TXN-10456', user: 'Priya Verma', email: 'priya@example.com', plan: 'Silver Member', amount: 199, method: 'UPI', date: '2026-12-08', status: 'success' },
  { id: 'TXN-10455', user: 'Mohit Gupta', email: 'mohit@example.com', plan: 'Silver Member', amount: 199, method: 'Netbanking', date: '2026-12-07', status: 'pending' },
  { id: 'TXN-10454', user: 'Vikash Patel', email: 'vikash@example.com', plan: 'Gold Member', amount: 499, method: 'UPI', date: '2026-12-05', status: 'failed' },
  { id: 'TXN-10453', user: 'Anjali Singh', email: 'anjali@example.com', plan: 'Gold Yearly', amount: 4999, method: 'Card', date: '2026-12-03', status: 'success' },
  { id: 'TXN-10452', user: 'Kavya Nair', email: 'kavya@example.com', plan: 'Silver Member', amount: 199, method: 'Wallet', date: '2026-12-01', status: 'refunded' },
  { id: 'TXN-10451', user: 'Rahul Kumar', email: 'rahul@example.com', plan: 'Gold Member', amount: 499, method: 'UPI', date: '2026-11-28', status: 'success' },
]

export const revenueStats = {
  month: 486500,
  lastMonth: 412300,
  year: 4860000,
  successRate: 94.2,
}

export default payments
