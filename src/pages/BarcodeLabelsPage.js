import { useEffect, useState } from 'react'
import { PageHeader } from '../components/PageWidgets.js'
import { apiGetRecord, isAbortError } from '../api/apiFetch.js'
import SearchableSelect from '../components/SearchableSelect.js'

function formatPKR(value) {
  return new Intl.NumberFormat('en-PK', {
    style: 'currency',
    currency: 'PKR',
    maximumFractionDigits: 0,
  }).format(Number(value) || 0)
}

// Deterministic barcode stripe pattern (thin/medium/thick bars) from the SKU.
function buildBarcodeBars(value) {
  const seed = String(value ?? '0')
  let hash = 0
  for (let i = 0; i < seed.length; i += 1) {
    hash = (hash * 31 + seed.charCodeAt(i)) >>> 0
  }
  if (hash === 0) hash = 7
  const bars = []
  for (let i = 0; i < 24; i += 1) {
    hash = (hash * 1103515245 + 12345) >>> 0
    bars.push((hash % 3) + 1)
  }
  return bars
}

export default function BarcodeLabelsPage({ loginData }) {
  const [products, setProducts] = useState([])
  const [selectedId, setSelectedId] = useState('')
  const [isLoading, setIsLoading] = useState(true)
  const [loadError, setLoadError] = useState('')
  const [copies, setCopies] = useState(4)
  const [showPrice, setShowPrice] = useState(true)
  const [showShop, setShowShop] = useState(true)
  const [labelSize, setLabelSize] = useState('50 × 25 mm')

  useEffect(() => {
    const controller = new AbortController()

    const loadProducts = async () => {
      setIsLoading(true)
      setLoadError('')

      try {
        const { data, ok, error } = await apiGetRecord(
          { TypeID: '2', spName: 'uspGetItems' },
          loginData,
          { signal: controller.signal },
        )

        if (!ok) {
          throw new Error(error || 'Unable to load products.')
        }

        const records = Array.isArray(data?.[0]) ? data[0] : []
        const loadedProducts = records.map((item) => ({
          id: item.ItemId,
          name: item.ItemName || '',
          sku: item.SKU || String(item.ItemId ?? ''),
          price: Number(item.SalePrice) || 0,
        }))

        if (!controller.signal.aborted) {
          setProducts(loadedProducts)
          setSelectedId((currentId) => currentId || String(loadedProducts[0]?.id ?? ''))
        }
      } catch (error) {
        if (!isAbortError(error) && !controller.signal.aborted) {
          setLoadError(error.message || 'Unable to load products.')
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false)
        }
      }
    }

    loadProducts()
    return () => controller.abort()
  }, [loginData])

  const product = products.find((item) => String(item.id) === selectedId) ?? products[0]
  const count = Math.min(12, Math.max(1, Number(copies) || 1))
  const barcodeBars = product ? buildBarcodeBars(product.sku) : []

  return (
    <section className="ui-page">
      <PageHeader kicker="Inventory / Products" title="Barcode Labels" badge={labelSize}>
        <button type="button" className="ui-btn ui-btn--primary" onClick={() => window.print()}>
          Print Labels
        </button>
      </PageHeader>

      <div className="ui-card barcode-settings-card">
        <div className="ui-card-head"><h2>Label Generator Settings</h2></div>
        <div className="ui-card-body">
          <div className="ui-form-grid">
            <div className="ui-field">
              <label htmlFor="bc-product">Product</label>
              <SearchableSelect
                id="bc-product"
                options={products.map((productItem) => ({
                  value: String(productItem.id),
                  label: productItem.name,
                }))}
                value={selectedId}
                onChange={setSelectedId}
                placeholder={isLoading ? 'Loading products…' : 'Select product…'}
                searchPlaceholder="Search products…"
                emptyText={loadError || 'No products found.'}
                disabled={isLoading || products.length === 0}
                ariaLabel="Product"
              />
              {loadError && <p role="alert">{loadError}</p>}
            </div>
            <div className="ui-field">
              <label htmlFor="bc-size">Sticker Size</label>
              <select id="bc-size" className="ui-select" value={labelSize} onChange={(e) => setLabelSize(e.target.value)}>
                <option>50 × 25 mm</option>
                <option>40 × 30 mm</option>
                <option>38 × 25 mm</option>
              </select>
            </div>
            <div className="ui-field">
              <label htmlFor="bc-copies">Copies (1–12 preview)</label>
              <input id="bc-copies" type="number" min="1" max="12" className="ui-input" value={copies} onChange={(e) => setCopies(e.target.value)} />
            </div>
            <div className="ui-field">
              <label>Label Options</label>
              <div className="ui-toolbar" style={{ minHeight: 40 }}>
                <label className="ui-toolbar" style={{ gap: 6, fontSize: 13.5, cursor: 'pointer' }}>
                  <input type="checkbox" className="ui-checkbox" checked={showPrice} onChange={(e) => setShowPrice(e.target.checked)} />
                  Show Price
                </label>
                <label className="ui-toolbar" style={{ gap: 6, fontSize: 13.5, cursor: 'pointer' }}>
                  <input type="checkbox" className="ui-checkbox" checked={showShop} onChange={(e) => setShowShop(e.target.checked)} />
                  Show Shop Name
                </label>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="ui-card">
        <div className="ui-card-head"><h2>Preview ({count} labels)</h2></div>
        <div className="ui-card-body">
          <div className="barcode-grid">
            {product && Array.from({ length: count }).map((_, idx) => (
              <div key={idx} className="barcode-card">
                {showShop && <strong style={{ fontSize: 11.5, letterSpacing: '0.06em' }}>SHOP POS</strong>}
                <span style={{ fontSize: 12.5, color: '#334155' }}>{product.name}</span>
                <div className="barcode-bars" aria-hidden="true">
                  {barcodeBars.map((weight, i) => (
                    <div
                      key={i}
                      className="barcode-line"
                      style={{ flexGrow: weight, flexBasis: 0 }}
                    />
                  ))}
                </div>
                <span className="ui-code" style={{ margin: '0 auto' }}>{product.sku}</span>
                {showPrice && <strong style={{ fontSize: 13 }}>{formatPKR(product.price)}</strong>}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
