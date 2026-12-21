import { useState } from 'react'
import { DataTable, KpiGrid, PageHeader } from '../components/PageWidgets.js'
import { formatPKR } from '../data/sampleData.js'

const CASHIER_STATS = [
  { id: 1, cashier: 'Ali Raza', invoices: 46, items: 142, refunds: 1850, sales: 194600 },
  { id: 2, cashier: 'Sana Tariq', invoices: 39, items: 118, refunds: 0, sales: 148200 },
  { id: 3, cashier: 'Hamza Malik', invoices: 31, items: 96, refunds: 900, sales: 100000 },
]

export default function SalesByCashierPage() {
  const [period, setPeriod] = useState('This Month')

  return (
    <section className="ui-page">
      <PageHeader kicker="Reports / Sales Reports" title="Sales by Cashier" subtitle={`Performance breakdown for ${period}.`}>
        <select className="ui-select" value={period} onChange={(e) => setPeriod(e.target.value)}>
          <option>Today</option>
          <option>This Week</option>
          <option>This Month</option>
        </select>
      </PageHeader>

      <KpiGrid
        columns={3}
        items={[
          { label: 'Total Revenue', value: formatPKR(442800) },
          { label: 'Total Invoices', value: '116' },
          { label: 'Top Cashier', value: 'Ali Raza', meta: formatPKR(194600) },
        ]}
      />

      <DataTable
        columns={[
          { key: 'cashier', label: 'Cashier', render: (r) => <span className="ui-strong">{r.cashier}</span> },
          { key: 'invoices', label: 'Invoices', align: 'right' },
          { key: 'items', label: 'Items Sold', align: 'right' },
          { key: 'refunds', label: 'Refunds', align: 'right', nowrap: true, render: (r) => formatPKR(r.refunds) },
          { key: 'sales', label: 'Net Sales', align: 'right', nowrap: true, render: (r) => <strong>{formatPKR(r.sales)}</strong> },
        ]}
        rows={CASHIER_STATS}
      />
    </section>
  )
}
