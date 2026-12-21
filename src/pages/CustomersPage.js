import { useMemo, useState } from 'react'
import { DataTable, PageHeader, SearchIcon, StatusBadge, statusTone } from '../components/PageWidgets.js'
import { CUSTOMERS, formatPKR } from '../data/sampleData.js'

export default function CustomersPage() {
  const [list, setList] = useState(CUSTOMERS)
  const [search, setSearch] = useState('')
  const [showAdd, setShowAdd] = useState(false)
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')

  const rows = useMemo(() => {
    const q = search.trim().toLowerCase()
    return list.filter((c) => !q || c.name.toLowerCase().includes(q) || c.phone.includes(q))
  }, [list, search])

  const handleAdd = (e) => {
    e.preventDefault()
    setList((prev) => [
      { id: Date.now(), name: name.trim(), phone: phone.trim() || '—', email: email.trim() || '—', orders: 0, totalSpent: 0, balance: 0, status: 'Active' },
      ...prev,
    ])
    setName('')
    setPhone('')
    setEmail('')
    setShowAdd(false)
  }

  return (
    <section className="ui-page">
      <PageHeader kicker="Customers" title="Customer List" badge={`${rows.length} customers`}>
        <div className="ui-search">
          <span className="ui-search-icon"><SearchIcon /></span>
          <input className="ui-input" placeholder="Search name or phone..." value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        <button type="button" className="ui-btn ui-btn--primary" onClick={() => setShowAdd((v) => !v)}>
          {showAdd ? 'Close' : 'Add Customer'}
        </button>
      </PageHeader>

      {showAdd && (
        <form className="ui-card" onSubmit={handleAdd}>
          <div className="ui-card-head"><h2>Add Customer</h2></div>
          <div className="ui-card-body">
            <div className="ui-form-grid">
              <div className="ui-field">
                <label htmlFor="cust-name">Full / Business Name</label>
                <input id="cust-name" className="ui-input" required value={name} onChange={(e) => setName(e.target.value)} />
              </div>
              <div className="ui-field">
                <label htmlFor="cust-phone">Phone</label>
                <input id="cust-phone" className="ui-input" placeholder="0300-XXXXXXX" value={phone} onChange={(e) => setPhone(e.target.value)} />
              </div>
              <div className="ui-field ui-field--full">
                <label htmlFor="cust-email">Email</label>
                <input id="cust-email" type="email" className="ui-input" value={email} onChange={(e) => setEmail(e.target.value)} />
              </div>
            </div>
          </div>
          <div className="ui-form-actions">
            <button type="submit" className="ui-btn ui-btn--primary">Save Customer</button>
          </div>
        </form>
      )}

      <DataTable
        columns={[
          { key: 'name', label: 'Customer', render: (r) => <span className="ui-strong">{r.name}</span> },
          { key: 'phone', label: 'Phone', nowrap: true },
          { key: 'orders', label: 'Orders', align: 'right' },
          { key: 'totalSpent', label: 'Total Spent', align: 'right', nowrap: true, render: (r) => formatPKR(r.totalSpent) },
          { key: 'balance', label: 'Credit Due', align: 'right', nowrap: true, render: (r) => <strong>{formatPKR(r.balance)}</strong> },
          { key: 'status', label: 'Status', render: (r) => <StatusBadge label={r.status} tone={statusTone(r.status)} /> },
        ]}
        rows={rows}
      />
    </section>
  )
}
