export function formatPKR(value) {
  const num = Number(value) || 0
  return `PKR ${num.toLocaleString('en-PK', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`
}

export const POS_CATALOG = [
  { id: 1, sku: 'POS-1001', name: 'Wireless Barcode Scanner', category: 'Hardware', price: 14500, stock: 24, unit: 'pcs' },
  { id: 2, sku: 'POS-1002', name: 'Thermal Receipt Paper (80mm)', category: 'Supplies', price: 1850, stock: 86, unit: 'pack' },
  { id: 3, sku: 'BEV-2001', name: 'Organic Green Tea (25 Bags)', category: 'Beverages', price: 675, stock: 42, unit: 'box' },
  { id: 4, sku: 'BEV-2002', name: 'Cold Brew Coffee Bottle', category: 'Beverages', price: 450, stock: 8, unit: 'bottle' },
  { id: 5, sku: 'SNK-3001', name: 'Roasted Almonds (250g)', category: 'Snacks', price: 925, stock: 31, unit: 'pack' },
  { id: 6, sku: 'SNK-3002', name: 'Dark Chocolate Bar (70%)', category: 'Snacks', price: 540, stock: 5, unit: 'pcs' },
  { id: 7, sku: 'GRC-4001', name: 'Extra Virgin Olive Oil (500ml)', category: 'Grocery', price: 2490, stock: 19, unit: 'bottle' },
  { id: 8, sku: 'GRC-4002', name: 'Basmati Rice (5kg)', category: 'Grocery', price: 2650, stock: 14, unit: 'bag' },
  { id: 9, sku: 'HHD-5001', name: 'Liquid Dish Soap (750ml)', category: 'Household', price: 599, stock: 54, unit: 'bottle' },
  { id: 10, sku: 'HHD-5002', name: 'Kitchen Paper Towels (6 Rolls)', category: 'Household', price: 1280, stock: 6, unit: 'pack' },
]

export const INVOICES = [
  { id: 'INV-1048', date: '2026-12-20', customer: 'Walk-in Customer', cashier: 'Ali Raza', items: 4, total: 5480, paid: 5480, method: 'Cash', status: 'Paid' },
  { id: 'INV-1047', date: '2026-12-20', customer: 'Ayesha Khan', cashier: 'Sana Tariq', items: 6, total: 12850, paid: 8000, method: 'Card', status: 'Partial' },
  { id: 'INV-1046', date: '2026-12-20', customer: 'Usman Traders', cashier: 'Ali Raza', items: 12, total: 34200, paid: 0, method: 'Credit', status: 'Pending' },
  { id: 'INV-1045', date: '2026-12-19', customer: 'Bilal Ahmed', cashier: 'Hamza Malik', items: 2, total: 3170, paid: 3170, method: 'Cash', status: 'Paid' },
  { id: 'INV-1044', date: '2026-12-19', customer: 'Walk-in Customer', cashier: 'Sana Tariq', items: 3, total: 2640, paid: 2640, method: 'EasyPaisa', status: 'Paid' },
  { id: 'INV-1043', date: '2026-12-18', customer: 'Fatima Noor', cashier: 'Ali Raza', items: 5, total: 7890, paid: 0, method: 'Credit', status: 'Overdue' },
  { id: 'INV-1042', date: '2026-12-18', customer: 'Zainab Mart', cashier: 'Hamza Malik', items: 9, total: 19400, paid: 10000, method: 'Bank', status: 'Partial' },
  { id: 'INV-1041', date: '2026-12-17', customer: 'Walk-in Customer', cashier: 'Sana Tariq', items: 1, total: 1850, paid: 1850, method: 'Cash', status: 'Refunded' },
]

export const RETURNS = [
  { id: 'RET-301', invoice: 'INV-1041', date: '2026-12-19', customer: 'Walk-in Customer', item: 'Thermal Receipt Paper (80mm)', qty: 1, amount: 1850, reason: 'Wrong size', status: 'Refunded' },
  { id: 'RET-302', invoice: 'INV-1038', date: '2026-12-18', customer: 'Bilal Ahmed', item: 'Cold Brew Coffee Bottle', qty: 2, amount: 900, reason: 'Damaged seal', status: 'Pending' },
  { id: 'RET-303', invoice: 'INV-1032', date: '2026-12-16', customer: 'Ayesha Khan', item: 'Dark Chocolate Bar (70%)', qty: 1, amount: 540, reason: 'Customer exchange', status: 'Approved' },
  { id: 'RET-304', invoice: 'INV-1029', date: '2026-12-14', customer: 'Usman Traders', item: 'Basmati Rice (5kg)', qty: 2, amount: 5300, reason: 'Torn packaging', status: 'Refunded' },
]

export const QUOTATIONS = [
  { id: 'QT-209', date: '2026-12-20', validUntil: '2026-12-27', customer: 'Usman Traders', items: 5, total: 28400, status: 'Sent' },
  { id: 'QT-208', date: '2026-12-19', validUntil: '2026-12-26', customer: 'Green Valley Cafe', items: 8, total: 42600, status: 'Accepted' },
  { id: 'QT-207', date: '2026-12-17', validUntil: '2026-12-24', customer: 'Zainab Mart', items: 4, total: 15900, status: 'Draft' },
  { id: 'QT-206', date: '2026-12-10', validUntil: '2026-12-17', customer: 'Metro Office Supply', items: 3, total: 18500, status: 'Expired' },
]

export const CATEGORIES_DATA = [
  { id: 1, name: 'Hardware', products: 6, description: 'Scanners, terminals & counter devices', status: 'Active' },
  { id: 2, name: 'Supplies', products: 8, description: 'Receipt rolls, bags & packaging', status: 'Active' },
  { id: 3, name: 'Beverages', products: 14, description: 'Tea, coffee, juices & bottled drinks', status: 'Active' },
  { id: 4, name: 'Snacks', products: 19, description: 'Nuts, chocolates & biscuits', status: 'Active' },
  { id: 5, name: 'Grocery', products: 27, description: 'Rice, oil, flour & pantry staples', status: 'Active' },
  { id: 6, name: 'Household', products: 11, description: 'Cleaning & paper goods', status: 'Active' },
]

export const BRANDS_DATA = [
  { id: 1, name: 'Zebra', country: 'USA', products: 4, status: 'Active' },
  { id: 2, name: 'Epson', country: 'Japan', products: 5, status: 'Active' },
  { id: 3, name: 'Twinings', country: 'UK', products: 6, status: 'Active' },
  { id: 4, name: 'Lindt', country: 'Switzerland', products: 7, status: 'Active' },
  { id: 5, name: 'Bertolli', country: 'Italy', products: 4, status: 'Active' },
  { id: 6, name: 'Tilda', country: 'UK', products: 3, status: 'Active' },
]

export const LOW_STOCK_ITEMS = [
  { id: 1, sku: 'GRC-4002', name: 'Basmati Rice (5kg)', category: 'Grocery', stock: 0, reorderLevel: 10, suggestedQty: 20, unit: 'bag' },
  { id: 2, sku: 'SNK-3002', name: 'Dark Chocolate Bar (70%)', category: 'Snacks', stock: 5, reorderLevel: 15, suggestedQty: 30, unit: 'pcs' },
  { id: 3, sku: 'HHD-5002', name: 'Kitchen Paper Towels (6 Rolls)', category: 'Household', stock: 6, reorderLevel: 12, suggestedQty: 24, unit: 'pack' },
  { id: 4, sku: 'BEV-2002', name: 'Cold Brew Coffee Bottle', category: 'Beverages', stock: 8, reorderLevel: 20, suggestedQty: 36, unit: 'bottle' },
]

export const ADJUSTMENTS_LOG = [
  { id: 'ADJ-091', date: '2026-12-20', sku: 'SNK-3002', product: 'Dark Chocolate Bar (70%)', type: 'Decrease', qty: 3, reason: 'Damaged items', by: 'Ali Raza' },
  { id: 'ADJ-090', date: '2026-12-19', sku: 'POS-1002', product: 'Thermal Receipt Paper (80mm)', type: 'Increase', qty: 10, reason: 'Stock count correction', by: 'Sana Tariq' },
  { id: 'ADJ-089', date: '2026-12-18', sku: 'BEV-2002', product: 'Cold Brew Coffee Bottle', type: 'Decrease', qty: 2, reason: 'Expired batch', by: 'Hamza Malik' },
  { id: 'ADJ-088', date: '2026-12-16', sku: 'GRC-4001', product: 'Extra Virgin Olive Oil (500ml)', type: 'Increase', qty: 4, reason: 'Found during audit', by: 'Ali Raza' },
]

export const UNITS_DATA = [
  { id: 1, name: 'Piece', shortName: 'pcs', allowDecimals: false, itemsUsing: 24 },
  { id: 2, name: 'Pack', shortName: 'pack', allowDecimals: false, itemsUsing: 18 },
  { id: 3, name: 'Box', shortName: 'box', allowDecimals: false, itemsUsing: 12 },
  { id: 4, name: 'Bottle', shortName: 'bottle', allowDecimals: false, itemsUsing: 16 },
  { id: 5, name: 'Bag', shortName: 'bag', allowDecimals: false, itemsUsing: 9 },
  { id: 6, name: 'Kilogram', shortName: 'kg', allowDecimals: true, itemsUsing: 11 },
  { id: 7, name: 'Liter', shortName: 'liter', allowDecimals: true, itemsUsing: 7 },
]

export const PURCHASE_ORDERS = [
  { id: 'PO-501', date: '2026-12-20', supplier: 'Metro Wholesale', items: 4, orderedQty: 80, receivedQty: 0, total: 96400, status: 'Ordered' },
  { id: 'PO-502', date: '2026-12-18', supplier: 'FreshFoods Distributors', items: 6, orderedQty: 120, receivedQty: 75, total: 64200, status: 'Partial' },
  { id: 'PO-503', date: '2026-12-15', supplier: 'TechPoint Supplies', items: 2, orderedQty: 20, receivedQty: 20, total: 118500, status: 'Received' },
  { id: 'PO-504', date: '2026-12-12', supplier: 'PakBev Agency', items: 5, orderedQty: 150, receivedQty: 150, total: 52800, status: 'Received' },
  { id: 'PO-505', date: '2026-12-10', supplier: 'Metro Wholesale', items: 3, orderedQty: 40, receivedQty: 0, total: 28900, status: 'Cancelled' },
]

export const SUPPLIERS = [
  { id: 1, name: 'Metro Wholesale', contact: 'Tariq Mahmood', phone: '0300-4412398', email: 'sales@metrowholesale.pk', balance: 45000, status: 'Active' },
  { id: 2, name: 'FreshFoods Distributors', contact: 'Nadia Saleem', phone: '0321-8890123', email: 'orders@freshfoods.pk', balance: 18500, status: 'Active' },
  { id: 3, name: 'TechPoint Supplies', contact: 'Kamran Siddiqui', phone: '0333-5123490', email: 'billing@techpoint.pk', balance: 0, status: 'Active' },
  { id: 4, name: 'PakBev Agency', contact: 'Imran Qureshi', phone: '0345-6678123', email: 'imran@pakbev.pk', balance: 12400, status: 'Active' },
  { id: 5, name: 'Al-Noor Packaging', contact: 'Faisal Iqbal', phone: '0301-7765432', email: 'info@alnoorpack.pk', balance: 0, status: 'Inactive' },
]

export const CUSTOMERS = [
  { id: 1, name: 'Usman Traders', phone: '0300-1122334', email: 'usman@traders.pk', orders: 18, totalSpent: 248600, balance: 34200, status: 'Active' },
  { id: 2, name: 'Ayesha Khan', phone: '0321-4455667', email: 'ayesha.k@mail.com', orders: 12, totalSpent: 86400, balance: 4850, status: 'Active' },
  { id: 3, name: 'Zainab Mart', phone: '0333-9988776', email: 'info@zainabmart.pk', orders: 9, totalSpent: 132900, balance: 9400, status: 'Active' },
  { id: 4, name: 'Fatima Noor', phone: '0345-5566778', email: 'fatima.noor@mail.com', orders: 6, totalSpent: 41200, balance: 7890, status: 'Overdue' },
  { id: 5, name: 'Bilal Ahmed', phone: '0302-7788990', email: 'bilal.a@mail.com', orders: 15, totalSpent: 64300, balance: 0, status: 'Active' },
  { id: 6, name: 'Green Valley Cafe', phone: '0311-2233445', email: 'orders@greenvalley.pk', orders: 11, totalSpent: 179500, balance: 0, status: 'Active' },
]

export const PAYMENT_HISTORY = [
  { id: 'PAY-804', date: '2026-12-20', customer: 'Ayesha Khan', invoice: 'INV-1047', method: 'Card', amount: 8000, receivedBy: 'Sana Tariq' },
  { id: 'PAY-803', date: '2026-12-20', customer: 'Walk-in Customer', invoice: 'INV-1048', method: 'Cash', amount: 5480, receivedBy: 'Ali Raza' },
  { id: 'PAY-802', date: '2026-12-19', customer: 'Bilal Ahmed', invoice: 'INV-1045', method: 'Cash', amount: 3170, receivedBy: 'Hamza Malik' },
  { id: 'PAY-801', date: '2026-12-19', customer: 'Walk-in Customer', invoice: 'INV-1044', method: 'EasyPaisa', amount: 2640, receivedBy: 'Sana Tariq' },
  { id: 'PAY-800', date: '2026-12-18', customer: 'Zainab Mart', invoice: 'INV-1042', method: 'Bank', amount: 10000, receivedBy: 'Hamza Malik' },
]

export const STAFF_ACCOUNTS = [
  { id: 1, name: 'Muhammad Hazrat', email: 'owner@shoppos.pk', role: 'Owner', phone: '0300-1000001', lastLogin: 'Today, 09:05 AM', status: 'Active' },
  { id: 2, name: 'Ali Raza', email: 'ali.raza@shoppos.pk', role: 'Manager', phone: '0300-1000002', lastLogin: 'Today, 09:40 AM', status: 'Active' },
  { id: 3, name: 'Sana Tariq', email: 'sana.tariq@shoppos.pk', role: 'Cashier', phone: '0321-1000003', lastLogin: 'Today, 10:12 AM', status: 'Active' },
  { id: 4, name: 'Hamza Malik', email: 'hamza.m@shoppos.pk', role: 'Cashier', phone: '0333-1000004', lastLogin: 'Yesterday, 08:30 PM', status: 'Active' },
  { id: 5, name: 'Hina Yousuf', email: 'hina.y@shoppos.pk', role: 'Stock Clerk', phone: '0345-1000005', lastLogin: 'Dec 15, 04:20 PM', status: 'Inactive' },
]
