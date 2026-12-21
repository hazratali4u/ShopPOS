import { useState } from 'react'
import { DataTable, PageHeader, StatusBadge } from '../components/PageWidgets.js'
import { UNITS_DATA } from '../data/sampleData.js'

export default function UnitsPricingPage() {
  const [units, setUnits] = useState(UNITS_DATA)
  const [name, setName] = useState('')
  const [shortName, setShortName] = useState('')
  const [taxRate, setTaxRate] = useState('0')
  const [defaultMargin, setDefaultMargin] = useState('20')
  const [roundPrices, setRoundPrices] = useState(true)
  const [savedNotice, setSavedNotice] = useState('')

  const addUnit = (e) => {
    e.preventDefault()
    if (!name.trim() || !shortName.trim()) return
    setUnits((prev) => [
      { id: Date.now(), name: name.trim(), shortName: shortName.trim().toLowerCase(), allowDecimals: false, itemsUsing: 0 },
      ...prev,
    ])
    setName('')
    setShortName('')
  }

  return (
    <section className="ui-page">
      <PageHeader kicker="Inventory" title="Units & Pricing" />
      {savedNotice && <div className="ui-notice">{savedNotice}</div>}

      <div className="ui-split-grid">
        <div className="ui-page">
          <form className="ui-card" onSubmit={addUnit}>
            <div className="ui-card-head"><h2>Add Measurement Unit</h2></div>
            <div className="ui-card-body">
              <div className="ui-toolbar">
                <input className="ui-input" style={{ flex: 1 }} required placeholder="Unit name (e.g. Dozen)" value={name} onChange={(e) => setName(e.target.value)} />
                <input className="ui-input" style={{ width: 120 }} required placeholder="Short (dz)" value={shortName} onChange={(e) => setShortName(e.target.value)} />
                <button type="submit" className="ui-btn ui-btn--primary">Add Unit</button>
              </div>
            </div>
          </form>

          <DataTable
            columns={[
              { key: 'name', label: 'Unit Name', render: (r) => <span className="ui-strong">{r.name}</span> },
              { key: 'shortName', label: 'Code', render: (r) => <span className="ui-code">{r.shortName}</span> },
              { key: 'allowDecimals', label: 'Decimals', render: (r) => <StatusBadge label={r.allowDecimals ? 'Allowed' : 'Whole Only'} tone={r.allowDecimals ? 'info' : 'neutral'} /> },
              { key: 'itemsUsing', label: 'Products Using', align: 'right' },
            ]}
            rows={units}
          />
        </div>

        <form
          className="ui-card"
          onSubmit={(e) => {
            e.preventDefault()
            setSavedNotice(`Pricing rules saved (Tax ${taxRate}%, Default margin ${defaultMargin}%).`)
          }}
        >
          <div className="ui-card-head"><h2>Default Pricing Rules</h2></div>
          <div className="ui-card-body">
            <div className="ui-field" style={{ marginBottom: 14 }}>
              <label htmlFor="tax-rate">Default Sales Tax (%)</label>
              <input id="tax-rate" type="number" min="0" max="50" className="ui-input" value={taxRate} onChange={(e) => setTaxRate(e.target.value)} />
            </div>
            <div className="ui-field" style={{ marginBottom: 14 }}>
              <label htmlFor="margin-pct">Target Retail Margin (%)</label>
              <input id="margin-pct" type="number" min="0" max="200" className="ui-input" value={defaultMargin} onChange={(e) => setDefaultMargin(e.target.value)} />
            </div>
            <div className="ui-toggle-row">
              <div>
                <div className="ui-toggle-title">Round Selling Prices</div>
                <div className="ui-toggle-desc">Round calculated prices to nearest PKR 1</div>
              </div>
              <input type="checkbox" className="ui-checkbox" checked={roundPrices} onChange={(e) => setRoundPrices(e.target.checked)} />
            </div>
          </div>
          <div className="ui-form-actions">
            <button type="submit" className="ui-btn ui-btn--primary">Save Rules</button>
          </div>
        </form>
      </div>
    </section>
  )
}
