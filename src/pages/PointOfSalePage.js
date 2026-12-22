import { useMemo, useState } from 'react'
import { PageHeader, SearchIcon } from '../components/PageWidgets.js'
import { POS_CATALOG, formatPKR } from '../data/sampleData.js'

const CATEGORIES = ['All', ...new Set(POS_CATALOG.map((p) => p.category))]

export default function PointOfSalePage() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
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

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0)
  const discount = (subtotal * (Number(discountPct) || 0)) / 100
  const total = Math.max(0, subtotal - discount)

  const handleCompleteSale = () => {
    if (cart.length === 0) return
    setNotice(`Sample sale completed (${formatPKR(total)}) via ${paymentMethod} for ${customer}.`)
    setCart([])
    setDiscountPct(0)
  }

  return (
    <section className="ui-page">
      <PageHeader kicker="Sales" title="Point of Sale" badge={`${cart.reduce((s, i) => s + i.qty, 0)} items`}>
        <div className="ui-search">
          <span className="ui-search-icon"><SearchIcon /></span>
          <input
            className="ui-input"
            type="text"
            placeholder="Scan barcode or search..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={handleSearchKeyDown}
            aria-label="Search products by name or SKU"
          />
        </div>
        <select className="ui-select" value={category} onChange={(e) => setCategory(e.target.value)}>
          {CATEGORIES.map((c) => <option key={c} value={c}>{c === 'All' ? 'All Categories' : c}</option>)}
        </select>
      </PageHeader>

      {notice && <div className="ui-notice">{notice}</div>}

      <div className="pos-layout">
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
                    <div>
                      <div className="ui-strong">{item.name}</div>
                      <div className="ui-toggle-desc">{formatPKR(item.price)} / {item.unit}</div>
                    </div>
                    <div className="pos-qty-ctrl">
                      <button type="button" className="pos-qty-btn" onClick={() => updateQty(item.id, -1)}>-</button>
                      <span className="ui-strong">{item.qty}</span>
                      <button type="button" className="pos-qty-btn" onClick={() => updateQty(item.id, 1)}>+</button>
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
      </div>
    </section>
  )
}
