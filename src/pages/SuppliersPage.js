import { useMemo, useState } from 'react'
import { DataTable, PageHeader, SearchIcon, StatusBadge, statusTone } from '../components/PageWidgets.js'
import { SUPPLIERS, formatPKR } from '../data/sampleData.js'

export default function SuppliersPage() {
  const [list, setList] = useState(SUPPLIERS)
  const [search, setSearch] = useState('')
  const [showAdd, setShowAdd] = useState(false)
  const [name, setName] = useState('')
  const [contact, setContact] = useState('')
  const [phone, setPhone] = useState('')

  const rows = useMemo(() => {
    const q = search.trim().toLowerCase()
    return list.filter((s) => !q || s.name.toLowerCase().includes(q) || s.contact.toLowerCase().includes(q))
  }, [list, search])

  const handleAdd = (e) => {
    e.preventDefault()
    setList((prev) => [
      { id: Date.now(), name: name.trim(), contact: contact.trim() || '—', phone: phone.trim() || '—', email: '—', balance: 0, status: 'Active' },
      ...prev,
    ])
    setName('')
    setContact('')
    setPhone('')
    setShowAdd(false)
  }

  return (
    <section className="ui-page">
      <PageHeader kicker="Purchases" title="Suppliers" badge={`${rows.length} suppliers`}>
        <div className="ui-search">
          <span className="ui-search-icon"><SearchIcon /></span>
          <input className="ui-input" placeholder="Search supplier..." value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        <button type="button" className="ui-btn ui-btn--primary" onClick={() => setShowAdd((v) => !v)}>
          {showAdd ? 'Close' : 'Add Supplier'}
        </button>
      </PageHeader>

      {showAdd && (
        <form className="ui-card" onSubmit={handleAdd}>
          <div className="ui-card-head"><h2>Add Supplier</h2></div>
          <div className="ui-card-body">
            <div className="ui-form-grid">
              <div className="ui-field">
                <label htmlFor="sup-name">Company Name</label>
                <input id="sup-name" className="ui-input" required value={name} onChange={(e) => setName(e.target.value)} />
              </div>
              <div className="ui-field">
                <label htmlFor="sup-contact">Contact Person</label>
                <input id="sup-contact" className="ui-input" value={contact} onChange={(e) => setContact(e.target.value)} />
              </div>
              <div className="ui-field">
                <label htmlFor="sup-phone">Phone</label>
                <input id="sup-phone" className="ui-input" placeholder="0300-XXXXXXX" value={phone} onChange={(e) => setPhone(e.target.value)} />
              </div>
            </div>
          </div>
          <div className="ui-form-actions">
            <button type="submit" className="ui-btn ui-btn--primary">Save Supplier</button>
          </div>
        </form>
      )}

      <DataTable
        columns={[
          { key: 'name', label: 'Supplier', render: (r) => <span className="ui-strong">{r.name}</span> },
          { key: 'contact', label: 'Contact' },
          { key: 'phone', label: 'Phone', nowrap: true },
          { key: 'email', label: 'Email' },
          { key: 'balance', label: 'Payable', align: 'right', nowrap: true, render: (r) => <strong>{formatPKR(r.balance)}</strong> },
          { key: 'status', label: 'Status', render: (r) => <StatusBadge label={r.status} tone={statusTone(r.status)} /> },
        ]}
        rows={rows}
      />
    </section>
  )
}
