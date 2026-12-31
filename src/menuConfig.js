export const MENU_ITEMS = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    icon: 'dashboard',
    path: '/dashboard',
  },
  {
    id: 'sales',
    label: 'Sales',
    icon: 'sales',
    children: [
      { id: 'pos', label: 'Point of Sale', path: '/pos' },
      {
        id: 'invoices',
        label: 'Invoices',
        children: [
          {
            id: 'invoices-pending',
            label: 'Pending Payments',
            path: '/pendingpayments',
          },
          {
            id: 'invoices-returns',
            label: 'Returns & Refunds',
            path: '/returnsrefunds',
          },
        ],
      },
    ],
  },
  {
    id: 'inventory',
    label: 'Inventory',
    icon: 'inventory',
    children: [
      {
        id: 'products',
        label: 'Products',
        children: [
          {
            id: 'products-list',
            label: 'Product List',
            path: '/productlist',
          },
          {
            id: 'products-categories',
            label: 'Categories & Brands',
            path: '/categoriesbrands',
          },
          {
            id: 'products-barcodes',
            label: 'Barcode Labels',
            path: '/barcodelabels',
          },
        ],
      },
      {
        id: 'stock-control',
        label: 'Stock Control',
        children: [
          {
            id: 'stock-low',
            label: 'Low Stock Alerts',
            path: '/lowstockalerts',
          },
          {
            id: 'stock-adjust',
            label: 'Stock Adjustments',
            path: '/stockadjustments',
          },
        ],
      },
      { id: 'units-pricing', label: 'Units', path: '/units' },
    ],
  },
  {
    id: 'purchases',
    label: 'Purchases',
    icon: 'purchases',
    children: [
      {
        id: 'purchase-orders',
        label: 'Purchase Orders',
        children: [
          { id: 'po-all', label: 'All Orders', path: '/allorders' },
          { id: 'po-receive', label: 'Receive Stock', path: '/receivestock' },
          {
            id: 'po-returns',
            label: 'Purchase Returns',
            path: '/purchasereturns',
          },
        ],
      },
      { id: 'suppliers', label: 'Suppliers', path: '/suppliers' },
    ],
  },
  {
    id: 'customers',
    label: 'Customers',
    icon: 'customers',
    children: [
      { id: 'customer-list', label: 'Customer List', path: '/customerlist' },
      {
        id: 'customer-ledger',
        label: 'Credit & Ledger',
        children: [
          {
            id: 'ledger-receivables',
            label: 'Receivables',
            path: '/receivables',
          },
          {
            id: 'ledger-payments',
            label: 'Payment History',
            path: '/paymenthistory',
          },
        ],
      },
    ],
  },
  {
    id: 'reports',
    label: 'Reports',
    icon: 'reports',
    children: [
      {
        id: 'reports-sales',
        label: 'Sales Reports',
        children: [
          { id: 'reports-daily', label: 'Daily Summary', path: '/dailysummary' },
          {
            id: 'reports-product',
            label: 'By Product',
            path: '/salesbyproduct',
          },
          {
            id: 'reports-cashier',
            label: 'By Cashier',
            path: '/salesbycashier',
          },
        ],
      },
      {
        id: 'reports-inventory',
        label: 'Inventory Reports',
        children: [
          {
            id: 'reports-valuation',
            label: 'Stock Valuation',
            path: '/stockvaluation',
          },
          {
            id: 'reports-movement',
            label: 'Movement Log',
            path: '/movementlog',
          },
        ],
      },
      { id: 'reports-tax', label: 'Tax & Profit', path: '/taxprofit' },
    ],
  },
  {
    id: 'settings',
    label: 'Settings',
    icon: 'settings',
    children: [
      { id: 'settings-store', label: 'Store Profile', path: '/storeprofile' },
      {
        id: 'settings-users',
        label: 'Users & Roles',
        children: [
          {
            id: 'users-staff',
            label: 'Staff Accounts',
            path: '/staffaccounts',
          },
          {
            id: 'users-roles',
            label: 'Role Permissions',
            path: '/rolepermissions',
          },
        ],
      },
      {
        id: 'settings-printer',
        label: 'Receipt & Printer',
        path: '/receiptprinter',
      },
    ],
  },
]

// Convert the menu records returned by the login API into the nested shape
// consumed by the sidebar. The API returns a flat list with parentId links.
function getMenuField(menu, fieldName) {
  const matchingEntry = Object.entries(menu || {}).find(
    ([key]) => key.toLowerCase() === fieldName.toLowerCase(),
  )
  return matchingEntry?.[1]
}

export function createMenuItemsFromResponse(menuRecords) {
  if (!Array.isArray(menuRecords) || menuRecords.length === 0) {
    return []
  }

  const activeRecords = menuRecords
    .filter((menu) => menu && Number(getMenuField(menu, 'IsActive')) === 0)
    .sort(
      (a, b) =>
        (getMenuField(a, 'SortOrder') ?? 0) - (getMenuField(b, 'SortOrder') ?? 0),
    )

  const byId = new Map(
    activeRecords.map((menu) => [
      getMenuField(menu, 'MenuId'),
      {
        id: getMenuField(menu, 'MenuKey'),
        label: getMenuField(menu, 'Title'),
        ...(getMenuField(menu, 'IconName')
          ? { icon: getMenuField(menu, 'IconName') }
          : {}),
        ...(getMenuField(menu, 'RoutePath')
          ? { path: getMenuField(menu, 'RoutePath') }
          : {}),
        children: [],
        menuId: getMenuField(menu, 'MenuId'),
        parentId: getMenuField(menu, 'ParentId'),
      },
    ]),
  )

  const roots = []
  for (const menu of activeRecords) {
    const menuId = getMenuField(menu, 'MenuId')
    const parentId = getMenuField(menu, 'ParentId')
    const item = byId.get(menuId)
    const parent = parentId == null ? null : byId.get(parentId)

    if (parent) {
      parent.children.push(item)
    } else {
      roots.push(item)
    }
  }

  const removeEmptyChildren = (items) =>
    items
      .map(({ children, ...item }) => ({
        ...item,
        ...(children.length > 0
          ? { children: removeEmptyChildren(children) }
          : {}),
      }))
      // A parent/group without children should not appear in the sidebar.
      // Route-backed records remain visible as valid leaf menu items.
      .filter((item) => item.path || item.children?.length > 0)

  return removeEmptyChildren(roots)
}

export function findFirstMenuPath(items = MENU_ITEMS) {
  for (const item of items) {
    if (item.path) return item.path
    if (item.children) {
      const childPath = findFirstMenuPath(item.children)
      if (childPath) return childPath
    }
  }
  return null
}

export function normalizePath(pathname) {
  if (!pathname || pathname === '/') return '/'
  const lower = pathname.toLowerCase()
  return lower.endsWith('/') ? lower.slice(0, -1) : lower
}

export function findTrailById(targetId, items = MENU_ITEMS, trail = []) {
  for (const item of items) {
    const nextTrail = [...trail, item]
    if (item.id === targetId) return nextTrail
    if (item.children) {
      const found = findTrailById(targetId, item.children, nextTrail)
      if (found) return found
    }
  }
  return null
}

export function findTrailByPath(pathname, items = MENU_ITEMS, trail = []) {
  const target = normalizePath(pathname)
  for (const item of items) {
    const nextTrail = [...trail, item]
    if (item.path && normalizePath(item.path) === target) return nextTrail
    if (item.children) {
      const found = findTrailByPath(target, item.children, nextTrail)
      if (found) return found
    }
  }
  return null
}
