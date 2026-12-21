import { useState } from 'react'
import { DataTable, PageHeader, StatusBadge, statusTone } from '../components/PageWidgets.js'
import { BRANDS_DATA, CATEGORIES_DATA } from '../data/sampleData.js'

export default function CategoriesBrandsPage() {
  const [tab, setTab] = useState('categories')
  const [categories, setCategories] = useState(CATEGORIES_DATA)
  const [brands, setBrands] = useState(BRANDS_DATA)
  const [newName, setNewName] = useState('')
  const [extra, setExtra] = useState('')

  const handleAdd = (e) => {
    e.preventDefault()
    if (!newName.trim()) return
    if (tab === 'categories') {
      setCategories((prev) => [
        { id: Date.now(), name: newName.trim(), products: 0, description: extra.trim() || '—', status: 'Active' },
        ...prev,
      ])
    } else {
      setBrands((prev) => [
        { id: Date.now(), name: newName.trim(), country: extra.trim() || 'Pakistan', products: 0, status: 'Active' },
        ...prev,
      ])
    }
    setNewName('')
    setExtra('')
  }

  return (
    <section className="ui-page">
      <PageHeader kicker="Inventory / Products" title="Categories & Brands">
        <div className="ui-tabs" role="tablist">
          <button type="button" role="tab" aria-selected={tab === 'categories'} className={`ui-tab ${tab === 'categories' ? 'is-active' : ''}`} onClick={() => setTab('categories')}>
            Categories ({categories.length})
          </button>
          <button type="button" role="tab" aria-selected={tab === 'brands'} className={`ui-tab ${tab === 'brands' ? 'is-active' : ''}`} onClick={() => setTab('brands')}>
            Brands ({brands.length})
          </button>
        </div>
      </PageHeader>

      <form className="ui-card" onSubmit={handleAdd}>
        <div className="ui-card-body">
          <div className="ui-toolbar">
            <input className="ui-input" style={{ flex: 1, minWidth: 180 }} required placeholder={tab === 'categories' ? 'New category name' : 'New brand name'} value={newName} onChange={(e) => setNewName(e.target.value)} />
            <input className="ui-input" style={{ flex: 1, minWidth: 180 }} placeholder={tab === 'categories' ? 'Short description' : 'Country'} value={extra} onChange={(e) => setExtra(e.target.value)} />
            <button type="submit" className="ui-btn ui-btn--primary">
              Add {tab === 'categories' ? 'Category' : 'Brand'}
            </button>
          </div>
        </div>
      </form>

      {tab === 'categories' ? (
        <DataTable
          columns={[
            { key: 'name', label: 'Category', render: (r) => <span className="ui-strong">{r.name}</span> },
            { key: 'description', label: 'Description' },
            { key: 'products', label: 'Products', align: 'right' },
            { key: 'status', label: 'Status', render: (r) => <StatusBadge label={r.status} tone={statusTone(r.status)} /> },
          ]}
          rows={categories}
        />
      ) : (
        <DataTable
          columns={[
            { key: 'name', label: 'Brand', render: (r) => <span className="ui-strong">{r.name}</span> },
            { key: 'country', label: 'Origin' },
            { key: 'products', label: 'Products', align: 'right' },
            { key: 'status', label: 'Status', render: (r) => <StatusBadge label={r.status} tone={statusTone(r.status)} /> },
          ]}
          rows={brands}
        />
      )}
    </section>
  )
}
