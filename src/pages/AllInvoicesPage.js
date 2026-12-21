import { useMemo, useState } from 'react'
import { DataTable, KpiGrid, PageHeader, SearchIcon, StatusBadge, statusTone } from '../components/PageWidgets.js'
import { INVOICES, formatPKR } from '../data/sampleData.js'

export default function AllInvoicesPage() {
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')

  const rows = useMemo(() => {
    const q = search.trim().toLowerCase()
    return INVOICES.filter((inv) => {
      const sOk = statusFilter === 'All' || inv.status === statusFilter
      const qOk = !q || inv.id.toLowerCase().includes(q) || inv.customer.toLowerCase().includes(q)
      return sOk && qOk
    })
  }, [search, statusFilter])

  const totalAmount = rows.reduce((s, r) => s + r.total, 0)
  const paidAmount = rows.reduce((s, r) => s + r.paid, 0)

  return (
    <section className="ui-page">
      <PageHeader kicker="Sales / Invoices" title="All Invoices" badge={`${rows.length} records`}>
        <div className="ui-search">
          <span className="ui-search-icon"><SearchIcon /></span>
          <input className="ui-input" placeholder="Search invoice or customer..." value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        <select className="ui-select" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
          <option value="All">All Statuses</option>
          <option>Paid</option>
          <option>Partial</option>
          <option>Pending</option>
          <option>Overdue</option>
          <option>Refunded</option>
        </select>
      </PageHeader>

      <KpiGrid
        columns={3}
        items={[
          { label: 'Billed Total', value: formatPKR(totalAmount) },
          { label: 'Collected', value: formatPKR(paidAmount), meta: 'Confirmed payments' },
          { label: 'Outstanding', value: formatPKR(Math.max(0, totalAmount - paidAmount)), tone: 'warn' },
        ]}
      />

      <DataTable
        columns={[
          { key: 'id', label: 'Invoice #', render: (r) => <span className="ui-code">{r.id}</span> },
          { key: 'date', label: 'Date', nowrap: true },
          { key: 'customer', label: 'Customer', render: (r) => <span className="ui-strong">{r.customer}</span> },
          { key: 'cashier', label: 'Cashier' },
          { key: 'items', label: 'Items', align: 'right' },
          { key: 'method', label: 'Method' },
          { key: 'total', label: 'Total', align: 'right', nowrap: true, render: (r) => <strong>{formatPKR(r.total)}</strong> },
          { key: 'status', label: 'Status', render: (r) => <StatusBadge label={r.status} tone={statusTone(r.status)} /> },
        ]}
        rows={rows}
      />
    </section>
  )
}
