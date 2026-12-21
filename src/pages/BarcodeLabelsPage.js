import { useState } from 'react'
import { PageHeader } from '../components/PageWidgets.js'
import { POS_CATALOG, formatPKR } from '../data/sampleData.js'

export default function BarcodeLabelsPage() {
  const [selectedId, setSelectedId] = useState(String(POS_CATALOG[0].id))
  const [copies, setCopies] = useState(4)
  const [showPrice, setShowPrice] = useState(true)
  const [showShop, setShowShop] = useState(true)
  const [labelSize, setLabelSize] = useState('50 × 25 mm')

  const product = POS_CATALOG.find((p) => String(p.id) === selectedId) ?? POS_CATALOG[0]
  const count = Math.min(12, Math.max(1, Number(copies) || 1))

  return (
    <section className="ui-page">
      <PageHeader kicker="Inventory / Products" title="Barcode Labels" badge={labelSize}>
        <button type="button" className="ui-btn ui-btn--primary" onClick={() => window.print()}>
          Print Labels
        </button>
      </PageHeader>

      <div className="ui-card">
        <div className="ui-card-head"><h2>Label Generator Settings</h2></div>
        <div className="ui-card-body">
          <div className="ui-form-grid">
            <div className="ui-field">
              <label htmlFor="bc-product">Product</label>
              <select id="bc-product" className="ui-select" value={selectedId} onChange={(e) => setSelectedId(e.target.value)}>
                {POS_CATALOG.map((p) => <option key={p.id} value={p.id}>{p.sku} — {p.name}</option>)}
              </select>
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
            {Array.from({ length: count }).map((_, idx) => (
              <div key={idx} className="barcode-card">
                {showShop && <strong style={{ fontSize: 11.5, letterSpacing: '0.06em' }}>SHOP POS</strong>}
                <span style={{ fontSize: 12.5, color: '#334155' }}>{product.name}</span>
                <div className="barcode-bars" aria-hidden="true" />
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
