import { useEffect, useState } from 'react'
import { DataTable, PageHeader, StatusBadge, statusTone } from '../components/PageWidgets.js'
import { API_BASE_URL, getApiSession, getAuthorizationHeader } from '../api/apiConfig.js'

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

  useEffect(() => {
    const controller = new AbortController()
    const apiSession = getApiSession() || loginData
    const userId = apiSession?.userID
    const token = apiSession?.token
    const connectionString = apiSession?.connectionString

    const loadCategories = async () => {
      setIsLoadingCategories(true)
      setCategoryError('')

      if (!userId || !token || !connectionString) {
        setCategoryError(
          !connectionString
            ? 'ConnectionString was not returned by the login service.'
            : 'Please sign in before loading categories.',
        )
        setIsLoadingCategories(false)
        return
      }

      try {
        const params = new URLSearchParams({
          TypeID: '1',
          UserID: String(userId ?? ''),
          spName: 'uspGetCategories',
        })
        const response = await fetch(`${API_BASE_URL}/GetRecord?${params}`, {
          headers: {
            ConnectionString: connectionString,
            Authorization: getAuthorizationHeader(token),
          },
          signal: controller.signal,
        })

        const responseText = await response.text()
        let data = null
        try {
          data = responseText ? JSON.parse(responseText) : null
        } catch {
          data = null
        }

        if (!response.ok) {
          const apiMessage =
            typeof data === 'string'
              ? data
              : data?.message || data?.Message || data?.error || data?.Error
          throw new Error(
            apiMessage || `Unable to load categories (${response.status}).`,
          )
        }

        const records = Array.isArray(data?.[0]) ? data[0] : []
        setCategories(
          records.map((category) => ({
            id: category.CategoryId,
            name: category.CategoryName,
            status: category.Status,
          })),
        )
      } catch (error) {
        if (error.name !== 'AbortError') {
          setCategoryError(error.message || 'Unable to load categories.')
        }
      } finally {
        if (!controller.signal.aborted) setIsLoadingCategories(false)
      }
    }

    loadCategories()
    return () => controller.abort()
  }, [loginData])

  useEffect(() => {
    const controller = new AbortController()
    const session = getApiSession() || loginData
    const userId = session?.userID
    const token = session?.token
    const connectionString = session?.connectionString

    const loadBrands = async () => {
      setIsLoadingBrands(true)
      setBrandError('')
      if (!userId || !token || !connectionString) {
        setBrandError(!connectionString ? 'ConnectionString was not returned by the login service.' : 'Please sign in before loading brands.')
        setIsLoadingBrands(false)
        return
      }
      try {
        const params = new URLSearchParams({ TypeID: '1', UserID: String(userId), spName: 'uspGetBrands' })
        const response = await fetch(`${API_BASE_URL}/GetRecord?${params}`, {
          headers: { ConnectionString: connectionString, Authorization: getAuthorizationHeader(token) },
          signal: controller.signal,
        })
        const data = await response.json().catch(() => null)
        if (!response.ok) throw new Error(data?.message || data?.Message || data?.error || `Unable to load brands (${response.status}).`)
        const records = Array.isArray(data?.[0]) ? data[0] : []
        setBrands(records.map((brand) => ({ id: brand.BrandId, name: brand.BrandName, status: brand.Status })))
      } catch (error) {
        if (error.name !== 'AbortError') setBrandError(error.message || 'Unable to load brands.')
      } finally {
        if (!controller.signal.aborted) setIsLoadingBrands(false)
      }
    }

    loadBrands()
    return () => controller.abort()
  }, [loginData])

  const handleAdd = async (e) => {
    e.preventDefault()
    const isCategory = tab === 'categories'
    const name = (isCategory ? categoryName : brandName).trim()
    if (!name || isSaving) return

    const session = getApiSession() || loginData
    const userId = session?.userID
    const token = session?.token
    const connectionString = session?.connectionString
    if (!userId || !token || !connectionString) {
      const message = !connectionString ? 'ConnectionString was not returned by the login service.' : 'Please sign in before adding records.'
      if (isCategory) setCategoryError(message)
      else setBrandError(message)
      return
    }

    setIsSaving(true)
    try {
      const response = await fetch(`${API_BASE_URL}/InsertUpdateRecord`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ConnectionString: connectionString,
          Authorization: getAuthorizationHeader(token),
        },
        body: JSON.stringify({
          UserID: Number(userId),
          TypeID: editingRow ? 2 : 1,
          spName: isCategory ? 'dbo.uspInsertUpdateCategory' : 'dbo.uspInsertUpdateBrand',
          JsonString: JSON.stringify({
            [isCategory ? 'CategoryId' : 'BrandId']: editingRow?.id ?? 0,
            [isCategory ? 'CategoryName' : 'BrandName']: name,
          }),
        }),
      })
      const data = await response.json().catch(() => null)
      if (!response.ok) {
        throw new Error(data?.message || data?.Message || data?.error || `Unable to add ${isCategory ? 'category' : 'brand'} (${response.status}).`)
      }

      const savedRow = { id: editingRow?.id ?? Date.now(), name, status: editingRow?.status || 'Active' }
      if (editingRow) {
        const update = (items) => items.map((item) => item.id === editingRow.id ? savedRow : item)
        if (isCategory) setCategories(update)
        else setBrands(update)
      } else if (isCategory) setCategories((previous) => [savedRow, ...previous])
      else setBrands((previous) => [savedRow, ...previous])
      if (isCategory) setCategoryName('')
      else setBrandName('')
      setEditingRow(null)
    } catch (error) {
      const message = error.message || `Unable to add ${isCategory ? 'category' : 'brand'}.`
      if (isCategory) setCategoryError(message)
      else setBrandError(message)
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

  const handleDelete = async (row) => {
    if (!window.confirm('Are you sure you want to delete?')) return

    const session = getApiSession() || loginData
    const userId = session?.userID
    const token = session?.token
    const connectionString = session?.connectionString
    const isCategory = tab === 'categories'

    if (!userId || !token || !connectionString) {
      const message = !connectionString ? 'ConnectionString was not returned by the login service.' : 'Please sign in before deleting records.'
      if (isCategory) setCategoryError(message)
      else setBrandError(message)
      return
    }

    try {
      const response = await fetch(`${API_BASE_URL}/InsertUpdateRecord`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ConnectionString: connectionString,
          Authorization: getAuthorizationHeader(token),
        },
        body: JSON.stringify({
          UserID: Number(userId),
          TypeID: 3,
          spName: isCategory ? 'dbo.uspInsertUpdateCategory' : 'dbo.uspInsertUpdateBrand',
          JsonString: JSON.stringify({
            [isCategory ? 'CategoryId' : 'BrandId']: row.id,
            [isCategory ? 'CategoryName' : 'BrandName']: row.name,
          }),
        }),
      })
      const data = await response.json().catch(() => null)
      if (!response.ok) {
        throw new Error(data?.message || data?.Message || data?.error || `Unable to delete ${isCategory ? 'category' : 'brand'} (${response.status}).`)
      }

      if (isCategory) setCategories((items) => items.filter((item) => item.id !== row.id))
      else setBrands((items) => items.filter((item) => item.id !== row.id))
    } catch (error) {
      const message = error.message || `Unable to delete ${isCategory ? 'category' : 'brand'}.`
      if (isCategory) setCategoryError(message)
      else setBrandError(message)
    }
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
            <button type="submit" className="ui-btn ui-btn--primary">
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
            { key: 'actions', label: 'Actions', render: (r) => <div className="ui-table-actions"><button type="button" className="ui-btn ui-btn--secondary ui-btn--sm" onClick={() => handleEdit(r, 'categories')}>Edit</button><button type="button" className="ui-btn ui-btn--danger ui-btn--sm" onClick={() => handleDelete(r)}>Delete</button></div> },
          ]}
          rows={categories}
          emptyText={isLoadingCategories ? 'Loading categories…' : categoryError || 'No categories found.'}
        />
      ) : (
        <DataTable
          columns={[
            { key: 'name', label: 'Brand', render: (r) => <span className="ui-strong">{r.name}</span> },
            { key: 'status', label: 'Status', render: (r) => <StatusBadge label={r.status} tone={statusTone(r.status)} /> },
            { key: 'actions', label: 'Actions', render: (r) => <div className="ui-table-actions"><button type="button" className="ui-btn ui-btn--secondary ui-btn--sm" onClick={() => handleEdit(r, 'brands')}>Edit</button><button type="button" className="ui-btn ui-btn--danger ui-btn--sm" onClick={() => handleDelete(r)}>Delete</button></div> },
          ]}
          rows={brands}
          emptyText={isLoadingBrands ? 'Loading brands…' : brandError || 'No brands found.'}
        />
      )}
    </section>
  )
}
