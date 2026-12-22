import { useMemo, useState } from 'react'
import { DataTable, PageHeader, SearchIcon, StatusBadge, statusTone } from '../components/PageWidgets.js'
import { INVOICES, POS_CATALOG, formatPKR } from '../data/sampleData.js'

const CATEGORIES = ['All', ...new Set(POS_CATALOG.map((p) => p.category))]

export default function PointOfSalePage() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [invoiceDate, setInvoiceDate] = useState('2026-12-20')
  const [loadedInvoices, setLoadedInvoices] = useState([])
  const [hasLoadedInvoices, setHasLoadedInvoices] = useState(false)
  const [showPointOfSale, setShowPointOfSale] = useState(true)
  const [customer, setCustomer] = useState('Walk-in Customer')
  const [paymentMethod, setPaymentMethod] = useState('Cash')
  const [discountPct, setDiscountPct] = useState(0)
  const [cart, setCart] = useState([
    { ...POS_CATALOG[2], qty: 2 },
    { ...POS_CATALOG[4], qty: 1 },
  ])
  const [notice, setNotice] = useState('')

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    return POS_CATALOG.filter((p) => {
      const catOk = category === 'All' || p.category === category
      const qOk = !q || p.name.toLowerCase().includes(q) || p.sku.toLowerCase().includes(q)
      return catOk && qOk
    })
  }, [search, category])

  const addToCart = (product) => {
    setNotice('')
    setCart((prev) => {
      const existing = prev.find((i) => i.id === product.id)
      if (existing) {
        return prev.map((i) => (i.id === product.id ? { ...i, qty: i.qty + 1 } : i))
      }
      return [...prev, { ...product, qty: 1 }]
    })
  }

  const handleSearchKeyDown = (event) => {
    if (event.key !== 'Enter') return

    const query = search.trim().toLowerCase()
    if (!query) return

    const product = POS_CATALOG.find(
      (item) => item.sku.toLowerCase() === query || item.name.toLowerCase() === query,
    )

    if (product) {
      addToCart(product)
      setSearch('')
    } else {
      setNotice('No product found. Search by product name or SKU.')
    }
  }

  const updateQty = (id, delta) => {
    setCart((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0),
    )
  }

  const updatePrice = (id, value) => {
    const nextPrice = Math.max(0, Number(value) || 0)
    setCart((prev) => prev.map((item) => (item.id === id ? { ...item, price: nextPrice } : item)))
  }

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0)
  const discount = (subtotal * (Number(discountPct) || 0)) / 100
  const total = Math.max(0, subtotal - discount)

  const handleCompleteSale = () => {
    if (cart.length === 0) return
    setNotice(`Sample sale completed (${formatPKR(total)}) via ${paymentMethod} for ${customer}.`)
    setCart([])
    setDiscountPct(0)
  }

  const handleLoadInvoices = () => {
    setLoadedInvoices(INVOICES.filter((invoice) => invoice.date === invoiceDate))
    setHasLoadedInvoices(true)
    setShowPointOfSale(false)
  }

  const handleDeleteInvoice = (invoiceId) => {
    window.confirm(`Are you sure you want to delete ${invoiceId}?`)
  }

  const handleEditInvoice = (invoice) => {
    const itemCount = Math.max(1, Number(invoice.items) || 1)
    const products = POS_CATALOG.slice(0, Math.min(itemCount, 3))
    const editCart = products.map((product, index) => ({
      ...product,
      qty: index === 0 ? itemCount - products.length + 1 : 1,
    }))

    setCustomer(invoice.customer)
    setPaymentMethod(invoice.method)
    setInvoiceDate(invoice.date)
    setCart(editCart)
    setDiscountPct(0)
    setNotice(`Loaded ${invoice.id} for editing.`)
    setShowPointOfSale(true)
    setHasLoadedInvoices(false)
    setLoadedInvoices([])
  }

  return (
    <section className="ui-page">
      <PageHeader kicker="Sales" title="Point of Sale" badge={`${cart.reduce((s, i) => s + i.qty, 0)} items`} />

      {notice && <div className="ui-notice">{notice}</div>}

      <div className="pos-load-invoices-panel">
        <div>
          <h2>Load Invoices</h2>
          <p>Choose a date to view all invoices recorded on that day.</p>
        </div>
        <div className="pos-load-invoices-controls">
          <div className="ui-field">
            <label htmlFor="pos-invoice-date">Invoice date</label>
            <input
              id="pos-invoice-date"
              className="ui-input"
              type="date"
              value={invoiceDate}
              onChange={(event) => setInvoiceDate(event.target.value)}
            />
          </div>
          <button type="button" className="ui-btn ui-btn--primary" onClick={handleLoadInvoices}>
            Load Invoices
          </button>
        </div>
      </div>

      {hasLoadedInvoices && (
        <DataTable
          columns={[
            { key: 'id', label: 'Invoice #', render: (invoice) => <span className="ui-code">{invoice.id}</span> },
            { key: 'date', label: 'Date', nowrap: true },
            { key: 'customer', label: 'Customer', render: (invoice) => <span className="ui-strong">{invoice.customer}</span> },
            { key: 'cashier', label: 'Cashier' },
            { key: 'items', label: 'Items', align: 'right' },
            { key: 'method', label: 'Method' },
            { key: 'total', label: 'Total', align: 'right', nowrap: true, render: (invoice) => <strong>{formatPKR(invoice.total)}</strong> },
            { key: 'status', label: 'Status', render: (invoice) => <StatusBadge label={invoice.status} tone={statusTone(invoice.status)} /> },
            {
              key: 'actions',
              label: 'Actions',
              render: (invoice) => (
                <div className="ui-table-actions">
                  <button type="button" className="ui-btn ui-btn--secondary ui-btn--sm" onClick={() => handleEditInvoice(invoice)}>
                    Edit
                  </button>
                  <button type="button" className="ui-btn ui-btn--danger ui-btn--sm" onClick={() => handleDeleteInvoice(invoice.id)}>
                    Delete
                  </button>
                </div>
              ),
            },
          ]}
          rows={loadedInvoices}
        />
      )}

      {!showPointOfSale && hasLoadedInvoices && (
        <button
          type="button"
          className="ui-btn ui-btn--primary pos-show-sale-btn"
          onClick={() => {
            setShowPointOfSale(true)
            setHasLoadedInvoices(false)
            setLoadedInvoices([])
          }}
        >
          Back to Point Of Sale
        </button>
      )}

      {showPointOfSale && <div className="pos-layout">
        <div className="pos-catalog-column">
          <div className="pos-product-search">
            <div className="ui-search">
              <span className="ui-search-icon"><SearchIcon /></span>
              <input
                className="ui-input"
                type="text"
                placeholder="Scan barcode or search products..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                onKeyDown={handleSearchKeyDown}
                aria-label="Search products by name or SKU"
              />
            </div>
          </div>

          <div className="pos-categories-panel">
            <div className="pos-products-head">
              <div>
                <h2>Categories</h2>
                <p>Filter products by category.</p>
              </div>
            </div>
            <div className="pos-category-buttons" role="group" aria-label="Product categories">
              {CATEGORIES.map((item) => (
                <button
                  key={item}
                  type="button"
                  className={`pos-category-btn ${category === item ? 'pos-category-btn--active' : ''}`}
                  onClick={() => setCategory(item)}
                  aria-pressed={category === item}
                >
                  {item === 'All' ? 'All Products' : item}
                </button>
              ))}
            </div>
          </div>

          <div className="pos-products-panel">
            <div className="pos-products-head">
              <div>
                <h2>Products</h2>
                <p>Select a product to add it to the current order.</p>
              </div>
              <span className="ui-count-badge">{filtered.length} available</span>
            </div>
            {filtered.length === 0 ? (
              <div className="ui-empty">No products match your search or category.</div>
            ) : (
              <div className="pos-products-grid">
                {filtered.map((product) => (
                  <button
                    key={product.id}
                    type="button"
                    className="pos-product-tile"
                    onClick={() => addToCart(product)}
                    aria-label={`Add ${product.name} to order`}
                  >
                    <span className="pos-tile-cat">{product.category}</span>
                    <span className="pos-tile-name">{product.name}</span>
                    <span className="ui-code">{product.sku}</span>
                    <span className="pos-tile-price">{formatPKR(product.price)}</span>
                    <span className="pos-add-item">+ Add item</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="ui-card">
          <div className="ui-card-head">
            <h2>Current Order</h2>
            <button
              type="button"
              className="ui-btn ui-btn--danger ui-btn--sm"
              onClick={() => setCart([])}
              disabled={cart.length === 0}
            >
              Clear
            </button>
          </div>
          <div className="ui-card-body">
            <div className="ui-form-grid" style={{ marginBottom: 14 }}>
              <div className="ui-field">
                <label htmlFor="pos-customer">Customer</label>
                <select id="pos-customer" className="ui-select" value={customer} onChange={(e) => setCustomer(e.target.value)}>
                  <option>Walk-in Customer</option>
                  <option>Ayesha Khan</option>
                  <option>Usman Traders</option>
                  <option>Bilal Ahmed</option>
                </select>
              </div>
              <div className="ui-field">
                <label htmlFor="pos-method">Payment</label>
                <select id="pos-method" className="ui-select" value={paymentMethod} onChange={(e) => setPaymentMethod(e.target.value)}>
                  <option>Cash</option>
                  <option>Card</option>
                  <option>EasyPaisa</option>
                  <option>JazzCash</option>
                  <option>Bank</option>
                  <option>Credit</option>
                </select>
              </div>
            </div>

            {cart.length === 0 ? (
              <div className="ui-empty">Tap any product tile to add it to the order.</div>
            ) : (
              <div className="pos-cart-items">
                {cart.map((item) => (
                  <div key={item.id} className="pos-cart-row">
                    <div className="pos-cart-info">
                      <div className="ui-strong">{item.name}</div>
                      <label className="pos-price-field">
                        <span>Unit price</span>
                        <input
                          className="ui-input"
                          type="number"
                          min="0"
                          step="0.01"
                          value={item.price}
                          onChange={(event) => updatePrice(item.id, event.target.value)}
                          aria-label={`Unit price for ${item.name}`}
                        />
                        <span>/ {item.unit}</span>
                      </label>
                    </div>
                    <div className="pos-cart-actions">
                      <span className="pos-line-total">{formatPKR(item.price * item.qty)}</span>
                      <div className="pos-qty-ctrl">
                      <button type="button" className="pos-qty-btn" onClick={() => updateQty(item.id, -1)}>-</button>
                      <span className="ui-strong">{item.qty}</span>
                      <button type="button" className="pos-qty-btn" onClick={() => updateQty(item.id, 1)}>+</button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="pos-totals">
              <div className="pos-total-row">
                <span>Subtotal</span>
                <span>{formatPKR(subtotal)}</span>
              </div>
              <div className="pos-total-row" style={{ alignItems: 'center' }}>
                <label htmlFor="pos-discount">Discount (%)</label>
                <input
                  id="pos-discount"
                  type="number"
                  min="0"
                  max="100"
                  className="ui-input"
                  style={{ width: 84, height: 34, textAlign: 'right' }}
                  value={discountPct}
                  onChange={(e) => setDiscountPct(e.target.value)}
                />
              </div>
              <div className="pos-total-row pos-total-row--grand">
                <span>Total</span>
                <span>{formatPKR(total)}</span>
              </div>
            </div>

            <button
              type="button"
              className="ui-btn ui-btn--primary"
              style={{ width: '100%', marginTop: 14 }}
              disabled={cart.length === 0}
              onClick={handleCompleteSale}
            >
              Complete Sale
            </button>
          </div>
        </div>
      </div>}
    </section>
  )
}
