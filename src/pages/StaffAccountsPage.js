import { useState } from 'react'
import { DataTable, PageHeader, StatusBadge, statusTone } from '../components/PageWidgets.js'
import { STAFF_ACCOUNTS } from '../data/sampleData.js'

export default function StaffAccountsPage() {
  const [staff, setStaff] = useState(STAFF_ACCOUNTS)
  const [showAdd, setShowAdd] = useState(false)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [role, setRole] = useState('Cashier')

  const handleAdd = (e) => {
    e.preventDefault()
    setStaff((prev) => [
      { id: Date.now(), name: name.trim(), email: email.trim(), role, phone: '—', lastLogin: 'Never', status: 'Active' },
      ...prev,
    ])
    setName('')
    setEmail('')
    setShowAdd(false)
  }

  return (
    <section className="ui-page">
      <PageHeader kicker="Settings / Users & Roles" title="Staff Accounts" badge={`${staff.length} users`}>
        <button type="button" className="ui-btn ui-btn--primary" onClick={() => setShowAdd((s) => !s)}>
          {showAdd ? 'Close' : 'Add Staff'}
        </button>
      </PageHeader>

      {showAdd && (
        <form className="ui-card" onSubmit={handleAdd}>
          <div className="ui-card-head"><h2>Invite Staff Account</h2></div>
          <div className="ui-card-body">
            <div className="ui-form-grid">
              <div className="ui-field">
                <label htmlFor="st-name">Full Name</label>
                <input id="st-name" className="ui-input" required value={name} onChange={(e) => setName(e.target.value)} />
              </div>
              <div className="ui-field">
                <label htmlFor="st-email">Email / Login ID</label>
                <input id="st-email" type="email" className="ui-input" required value={email} onChange={(e) => setEmail(e.target.value)} />
              </div>
              <div className="ui-field">
                <label htmlFor="st-role">Role</label>
                <select id="st-role" className="ui-select" value={role} onChange={(e) => setRole(e.target.value)}>
                  <option>Manager</option>
                  <option>Cashier</option>
                  <option>Stock Clerk</option>
                </select>
              </div>
            </div>
          </div>
          <div className="ui-form-actions">
            <button type="submit" className="ui-btn ui-btn--primary">Create Account</button>
          </div>
        </form>
      )}

      <DataTable
        columns={[
          { key: 'name', label: 'Name', render: (r) => <span className="ui-strong">{r.name}</span> },
          { key: 'email', label: 'Email' },
          { key: 'role', label: 'Role', render: (r) => <StatusBadge label={r.role} tone="info" /> },
          { key: 'lastLogin', label: 'Last Login', nowrap: true },
          { key: 'status', label: 'Status', render: (r) => <StatusBadge label={r.status} tone={statusTone(r.status)} /> },
        ]}
        rows={staff}
      />
    </section>
  )
}
