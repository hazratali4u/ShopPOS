import { DataTable, KpiGrid, PageHeader } from '../components/PageWidgets.js'
import { POS_CATALOG, formatPKR } from '../data/sampleData.js'

const VALUATION_ROWS = POS_CATALOG.map((p) => {
  const unitCost = Math.round(p.price * 0.72)
  return {
    id: p.id,
    sku: p.sku,
    name: p.name,
    stock: p.stock,
    unitCost,
    retailPrice: p.price,
    costValue: p.stock * unitCost,
    retailValue: p.stock * p.price,
  }
})

export default function StockValuationPage() {
  const totalCost = VALUATION_ROWS.reduce((s, r) => s + r.costValue, 0)
  const totalRetail = VALUATION_ROWS.reduce((s, r) => s + r.retailValue, 0)

  return (
    <section className="ui-page">
      <PageHeader kicker="Reports / Inventory Reports" title="Stock Valuation" />

      <KpiGrid
        columns={3}
        items={[
          { label: 'Total Cost Value', value: formatPKR(totalCost) },
          { label: 'Potential Retail Value', value: formatPKR(totalRetail) },
          { label: 'Estimated Gross Profit', value: formatPKR(totalRetail - totalCost), meta: 'Based on current stock' },
        ]}
      />

      <DataTable
        columns={[
          { key: 'sku', label: 'SKU', render: (r) => <span className="ui-code">{r.sku}</span> },
          { key: 'name', label: 'Product', render: (r) => <span className="ui-strong">{r.name}</span> },
          { key: 'stock', label: 'Qty', align: 'right' },
          { key: 'unitCost', label: 'Est. Cost', align: 'right', nowrap: true, render: (r) => formatPKR(r.unitCost) },
          { key: 'costValue', label: 'Cost Value', align: 'right', nowrap: true, render: (r) => formatPKR(r.costValue) },
          { key: 'retailValue', label: 'Retail Value', align: 'right', nowrap: true, render: (r) => <strong>{formatPKR(r.retailValue)}</strong> },
        ]}
        rows={VALUATION_ROWS}
      />
    </section>
  )
}
