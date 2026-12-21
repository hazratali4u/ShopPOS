import { useState } from 'react'
import { DataTable, KpiGrid, PageHeader, StatusBadge } from '../components/PageWidgets.js'
import { LOW_STOCK_ITEMS } from '../data/sampleData.js'

export default function LowStockAlertsPage() {
  const [notice, setNotice] = useState('')

  return (
    <section className="ui-page">
      <PageHeader kicker="Inventory / Stock Control" title="Low Stock Alerts" badge={`${LOW_STOCK_ITEMS.length} flagged`} />
      {notice && <div className="ui-notice">{notice}</div>}

      <KpiGrid
        columns={3}
        items={[
          { label: 'Out of Stock', value: String(LOW_STOCK_ITEMS.filter((i) => i.stock === 0).length), tone: 'danger' },
          { label: 'Below Reorder', value: String(LOW_STOCK_ITEMS.filter((i) => i.stock > 0).length), tone: 'warn' },
          { label: 'Suggested Units', value: String(LOW_STOCK_ITEMS.reduce((s, i) => s + i.suggestedQty, 0)) },
        ]}
      />

      <DataTable
        columns={[
          { key: 'sku', label: 'SKU', render: (r) => <span className="ui-code">{r.sku}</span> },
          { key: 'name', label: 'Product', render: (r) => <span className="ui-strong">{r.name}</span> },
          { key: 'category', label: 'Category' },
          { key: 'stock', label: 'On Hand', align: 'right', render: (r) => `${r.stock} ${r.unit}` },
          { key: 'reorderLevel', label: 'Reorder At', align: 'right' },
          { key: 'suggestedQty', label: 'Suggested PO', align: 'right', render: (r) => <strong>{r.suggestedQty} {r.unit}</strong> },
          {
            key: 'status',
            label: 'Level',
            render: (r) => <StatusBadge label={r.stock === 0 ? 'Out of Stock' : 'Low Stock'} tone={r.stock === 0 ? 'danger' : 'warn'} />,
          },
          {
            key: 'action',
            label: 'Action',
            align: 'right',
            render: (r) => (
              <button type="button" className="ui-btn ui-btn--primary ui-btn--sm" onClick={() => setNotice(`Drafted reorder request for ${r.suggestedQty} ${r.unit} of ${r.name}.`)}>
                Quick Reorder
              </button>
            ),
          },
        ]}
        rows={LOW_STOCK_ITEMS}
      />
    </section>
  )
}
