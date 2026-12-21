import { useState } from 'react'
import { DataTable, PageHeader } from '../components/PageWidgets.js'
import { POS_CATALOG, formatPKR } from '../data/sampleData.js'

const PRODUCT_SALES = POS_CATALOG.map((p, idx) => ({
  id: p.id,
  sku: p.sku,
  name: p.name,
  category: p.category,
  qtySold: 38 - idx * 3,
  revenue: (38 - idx * 3) * p.price,
}))

export default function SalesByProductPage() {
  const [category, setCategory] = useState('All')
  const categories = ['All', ...new Set(PRODUCT_SALES.map((p) => p.category))]
  const rows = PRODUCT_SALES.filter((p) => category === 'All' || p.category === category)

  return (
    <section className="ui-page">
      <PageHeader kicker="Reports / Sales Reports" title="Sales by Product" badge={`${rows.length} items`}>
        <select className="ui-select" value={category} onChange={(e) => setCategory(e.target.value)}>
          {categories.map((c) => <option key={c} value={c}>{c === 'All' ? 'All Categories' : c}</option>)}
        </select>
      </PageHeader>

      <DataTable
        columns={[
          { key: 'sku', label: 'SKU', render: (r) => <span className="ui-code">{r.sku}</span> },
          { key: 'name', label: 'Product', render: (r) => <span className="ui-strong">{r.name}</span> },
          { key: 'category', label: 'Category' },
          { key: 'qtySold', label: 'Qty Sold', align: 'right' },
          { key: 'revenue', label: 'Revenue', align: 'right', nowrap: true, render: (r) => <strong>{formatPKR(r.revenue)}</strong> },
        ]}
        rows={rows}
      />
    </section>
  )
}
