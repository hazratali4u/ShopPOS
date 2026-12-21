import { useState } from 'react'
import { DataTable, KpiGrid, PageHeader, StatusBadge, statusTone } from '../components/PageWidgets.js'
import { CUSTOMERS, formatPKR } from '../data/sampleData.js'

export default function ReceivablesPage() {
  const [accounts, setAccounts] = useState(CUSTOMERS.filter((c) => c.balance > 0))
  const [notice, setNotice] = useState('')

  const settle = (customer) => {
    setAccounts((prev) => prev.filter((a) => a.id !== customer.id))
    setNotice(`Received ${formatPKR(customer.balance)} from ${customer.name}.`)
  }

  return (
    <section className="ui-page">
      <PageHeader kicker="Customers / Credit & Ledger" title="Receivables" badge={`${accounts.length} accounts`} />
      {notice && <div className="ui-notice">{notice}</div>}

      <KpiGrid
        columns={3}
        items={[
          { label: 'Total Receivable', value: formatPKR(accounts.reduce((s, a) => s + a.balance, 0)), tone: 'warn' },
          { label: 'Active Credit Accounts', value: String(accounts.length) },
          { label: 'Overdue Accounts', value: String(accounts.filter((a) => a.status === 'Overdue').length), tone: 'danger' },
        ]}
      />

      <DataTable
        columns={[
          { key: 'name', label: 'Customer', render: (r) => <span className="ui-strong">{r.name}</span> },
          { key: 'phone', label: 'Phone', nowrap: true },
          { key: 'totalSpent', label: 'Lifetime Sales', align: 'right', nowrap: true, render: (r) => formatPKR(r.totalSpent) },
          { key: 'balance', label: 'Balance Due', align: 'right', nowrap: true, render: (r) => <strong>{formatPKR(r.balance)}</strong> },
          { key: 'status', label: 'Status', render: (r) => <StatusBadge label={r.status} tone={statusTone(r.status)} /> },
          {
            key: 'action',
            label: 'Action',
            align: 'right',
            render: (r) => (
              <button type="button" className="ui-btn ui-btn--primary ui-btn--sm" onClick={() => settle(r)}>
                Receive Payment
              </button>
            ),
          },
        ]}
        rows={accounts}
        emptyText="No outstanding customer balances."
      />
    </section>
  )
}
