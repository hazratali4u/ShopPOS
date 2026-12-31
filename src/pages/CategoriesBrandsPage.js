import { useEffect, useState } from 'react'
import { DataTable, PageHeader, StatusBadge, statusTone } from '../components/PageWidgets.js'
import { apiGetRecord, apiInsertUpdate, isAbortError } from '../api/apiFetch.js'

function EditIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 20h9" />
      <path d="M16.376 3.622a1 1 0 0 1 3.002 3.002L7.368 18.635a2 2 0 0 1-.855.506l-2.872.838a.5.5 0 0 1-.62-.62l.838-2.872a2 2 0 0 1 .506-.854z" />
    </svg>
  )
}

function ActivateIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  )
}

function DeactivateIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="m4.93 4.93 14.14 14.14" />
    </svg>
  )
}

export default function CategoriesBrandsPage({ loginData }) {
  const [tab, setTab] = useState('categories')
  const [categories, setCategories] = useState([])
  const [brands, setBrands] = useState([])
  const [categoryName, setCategoryName] = useState('')
  const [brandName, setBrandName] = useState('')
  const [isLoadingCategories, setIsLoadingCategories] = useState(true)
  const [categoryError, setCategoryError] = useState('')
  const [isLoadingBrands, setIsLoadingBrands] = useState(true)
  const [brandError, setBrandError] = useState('')
  const [isSaving, setIsSaving] = useState(false)
  const [editingRow, setEditingRow] = useState(null)
  const [togglingKey, setTogglingKey] = useState(null)
  const [pendingToggle, setPendingToggle] = useState(null)
  const [reloadVersion, setReloadVersion] = useState(0)

  const isRowActive = (status) => String(status ?? '').trim().toLowerCase() === 'active'

  useEffect(() => {
    const controller = new AbortController()

    const loadRecords = async ({ spName, mapRow, setItems, setLoading, setError, label }) => {
      setLoading(true)
      setError('')

      try {
        const { data, ok, error } = await apiGetRecord(
          { TypeID: '1', spName },
          loginData,
          { signal: controller.signal },
        )

        if (!ok) {
          throw new Error(error || `Unable to load ${label}.`)
        }

        const records = Array.isArray(data?.[0]) ? data[0] : []
        if (!controller.signal.aborted) {
          setItems(records.map(mapRow))
        }
      } catch (error) {
        if (!isAbortError(error) && !controller.signal.aborted) {
          setError(error.message || `Unable to load ${label}.`)
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    loadRecords({
      spName: 'uspGetCategories',
      mapRow: (category) => ({
        id: category.CategoryId,
        name: category.CategoryName,
        status: category.Status,
      }),
      setItems: setCategories,
      setLoading: setIsLoadingCategories,
      setError: setCategoryError,
      label: 'categories',
    })

    loadRecords({
      spName: 'uspGetBrands',
      mapRow: (brand) => ({
        id: brand.BrandId,
        name: brand.BrandName,
        status: brand.Status,
      }),
      setItems: setBrands,
      setLoading: setIsLoadingBrands,
      setError: setBrandError,
      label: 'brands',
    })

    return () => controller.abort()
  }, [loginData, reloadVersion])

  const handleAdd = async (e) => {
    e.preventDefault()
    const isCategory = tab === 'categories'
    const name = (isCategory ? categoryName : brandName).trim()
    if (!name || isSaving) return

    const setError = isCategory ? setCategoryError : setBrandError
    setError('')
    setIsSaving(true)

    try {
      const { ok, error } = await apiInsertUpdate(
        {
          TypeID: editingRow ? 2 : 1,
          spName: isCategory ? 'dbo.uspInsertUpdateCategory' : 'dbo.uspInsertUpdateBrand',
          JsonString: JSON.stringify({
            [isCategory ? 'CategoryId' : 'BrandId']: editingRow?.id ?? 0,
            [isCategory ? 'CategoryName' : 'BrandName']: name,
          }),
        },
        loginData,
      )

      if (!ok) {
        throw new Error(error || `Unable to ${editingRow ? 'update' : 'add'} ${isCategory ? 'category' : 'brand'}.`)
      }

      const savedRow = { id: editingRow?.id ?? Date.now(), name, status: editingRow?.status || 'Active' }
      if (editingRow) {
        const update = (items) => items.map((item) => (item.id === editingRow.id ? savedRow : item))
        if (isCategory) setCategories(update)
        else setBrands(update)
      } else if (isCategory) setCategories((previous) => [savedRow, ...previous])
      else setBrands((previous) => [savedRow, ...previous])

      if (isCategory) setCategoryName('')
      else setBrandName('')
      setEditingRow(null)
    } catch (error) {
      setError(error.message || `Unable to ${editingRow ? 'update' : 'add'} ${isCategory ? 'category' : 'brand'}.`)
    } finally {
      setIsSaving(false)
    }
  }

  const handleEdit = (row, type) => {
    setTab(type)
    setEditingRow({ ...row, type })
    if (type === 'categories') setCategoryName(row.name)
    else setBrandName(row.name)
  }

  const handleToggleStatus = (row, type) => {
    setPendingToggle({ row, type })
  }

  const handleConfirmToggleStatus = async () => {
    if (!pendingToggle || togglingKey !== null) return

    const { row, type } = pendingToggle
    const isCategory = type === 'categories'
    const currentlyActive = isRowActive(row.status)
    const actionLabel = currentlyActive ? 'deactivate' : 'activate'

    const rowKey = `${type}-${row.id}`
    const setError = isCategory ? setCategoryError : setBrandError
    setError('')
    setTogglingKey(rowKey)

    try {
      const { ok, error } = await apiInsertUpdate(
        {
          TypeID: currentlyActive ? 3 : 4,
          spName: isCategory ? 'dbo.uspInsertUpdateCategory' : 'dbo.uspInsertUpdateBrand',
          JsonString: JSON.stringify({
            [isCategory ? 'CategoryId' : 'BrandId']: row.id,
            [isCategory ? 'CategoryName' : 'BrandName']: row.name,
          }),
        },
        loginData,
      )

      if (!ok) {
        throw new Error(error || `Unable to ${actionLabel} ${isCategory ? 'category' : 'brand'}.`)
      }

      setReloadVersion((version) => version + 1)
      setPendingToggle(null)
    } catch (error) {
      setError(error.message || `Unable to ${actionLabel} ${isCategory ? 'category' : 'brand'}.`)
    } finally {
      setTogglingKey(null)
    }
  }

  const renderActionButtons = (row, type) => {
    const active = isRowActive(row.status)
    const isToggling = togglingKey === `${type}-${row.id}`

    return (
      <div className="ui-action-group">
        <button
          type="button"
          className="ui-icon-btn ui-icon-btn--edit"
          onClick={() => handleEdit(row, type)}
          disabled={isToggling}
          aria-label={`Edit ${row.name}`}
          title={`Edit ${type === 'categories' ? 'category' : 'brand'}`}
        >
          <EditIcon />
        </button>
        <button
          type="button"
          className={`ui-btn ui-btn--sm ${active ? 'ui-btn--warning' : 'ui-btn--success'}`}
          onClick={() => handleToggleStatus(row, type)}
          disabled={isToggling}
        >
          {active ? <DeactivateIcon /> : <ActivateIcon />}
          <span>{isToggling ? 'Updating…' : active ? 'Deactivate' : 'Activate'}</span>
        </button>
      </div>
    )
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
            {tab === 'categories' ? (
              <input className="ui-input" style={{ flex: 1, minWidth: 180 }} required placeholder="Category name" value={categoryName} onChange={(e) => setCategoryName(e.target.value)} />
            ) : (
              <input className="ui-input" style={{ flex: 1, minWidth: 180 }} required placeholder="Brand name" value={brandName} onChange={(e) => setBrandName(e.target.value)} />
            )}
            <button type="submit" className="ui-btn ui-btn--primary" disabled={isSaving}>
              {isSaving ? 'Saving…' : `${editingRow ? 'Update' : 'Add'} ${tab === 'categories' ? 'Category' : 'Brand'}`}
            </button>
          </div>
        </div>
      </form>

      {tab === 'categories' ? (
        <DataTable
          columns={[
            { key: 'name', label: 'Category', render: (r) => <span className="ui-strong">{r.name}</span> },
            { key: 'status', label: 'Status', render: (r) => <StatusBadge label={r.status} tone={statusTone(r.status)} /> },
            { key: 'actions', label: 'Actions', align: 'right', nowrap: true, render: (r) => renderActionButtons(r, 'categories') },
          ]}
          rows={categories}
          emptyText={isLoadingCategories ? 'Loading categories…' : categoryError || 'No categories found.'}
        />
      ) : (
        <DataTable
          columns={[
            { key: 'name', label: 'Brand', render: (r) => <span className="ui-strong">{r.name}</span> },
            { key: 'status', label: 'Status', render: (r) => <StatusBadge label={r.status} tone={statusTone(r.status)} /> },
            { key: 'actions', label: 'Actions', align: 'right', nowrap: true, render: (r) => renderActionButtons(r, 'brands') },
          ]}
          rows={brands}
          emptyText={isLoadingBrands ? 'Loading brands…' : brandError || 'No brands found.'}
        />
      )}

      {pendingToggle && (
        <div
          className="ui-confirm-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="status-dialog-title"
          onClick={() => setPendingToggle(null)}
        >
          <div className="ui-confirm-dialog" onClick={(event) => event.stopPropagation()}>
            <div className="ui-confirm-icon" aria-hidden="true">
              {isRowActive(pendingToggle.row.status) ? <DeactivateIcon /> : <ActivateIcon />}
            </div>
            <h2 id="status-dialog-title">
              {isRowActive(pendingToggle.row.status) ? 'Deactivate' : 'Activate'}{' '}
              {pendingToggle.type === 'categories' ? 'category?' : 'brand?'}
            </h2>
            <p>
              Are you sure you want to {isRowActive(pendingToggle.row.status) ? 'deactivate' : 'activate'}{' '}
              <strong>{pendingToggle.row.name}</strong>?
            </p>
            <div className="ui-confirm-actions">
              <button
                type="button"
                className="ui-btn ui-btn--secondary"
                onClick={() => setPendingToggle(null)}
                disabled={togglingKey !== null}
              >
                Cancel
              </button>
              <button
                type="button"
                className={`ui-btn ${isRowActive(pendingToggle.row.status) ? 'ui-btn--danger-solid' : 'ui-btn--success'}`}
                onClick={handleConfirmToggleStatus}
                disabled={togglingKey !== null}
              >
                {togglingKey !== null
                  ? 'Updating…'
                  : isRowActive(pendingToggle.row.status)
                    ? 'Deactivate'
                    : 'Activate'}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
