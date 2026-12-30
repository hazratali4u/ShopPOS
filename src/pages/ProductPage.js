import { useEffect, useMemo, useState } from 'react'
import { apiGetRecord, apiInsertUpdate, isAbortError } from '../api/apiFetch.js'
import SearchableSelect from '../components/SearchableSelect.js'
import './ProductPage.css'

const INITIAL_PRODUCTS = [
  {
    id: 1,
    sku: 'POS-1001',
    name: 'Wireless Barcode Scanner',
    category: 'Hardware',
    brand: 'Zebra',
    price: 79.99,
    stock: 24,
    unit: 'pcs',
  },
  {
    id: 2,
    sku: 'POS-1002',
    name: 'Thermal Receipt Paper (80mm)',
    category: 'Supplies',
    brand: 'Epson',
    price: 18.5,
    stock: 86,
    unit: 'pack',
  },
  {
    id: 3,
    sku: 'BEV-2001',
    name: 'Organic Green Tea (25 Bags)',
    category: 'Beverages',
    brand: 'Twinings',
    price: 6.75,
    stock: 42,
    unit: 'box',
  },
  {
    id: 4,
    sku: 'BEV-2002',
    name: 'Cold Brew Coffee Bottle',
    category: 'Beverages',
    brand: 'Stumptown',
    price: 4.5,
    stock: 8,
    unit: 'bottle',
  },
  {
    id: 5,
    sku: 'SNK-3001',
    name: 'Roasted Almonds (250g)',
    category: 'Snacks',
    brand: 'Blue Diamond',
    price: 9.25,
    stock: 31,
    unit: 'pack',
  },
  {
    id: 6,
    sku: 'SNK-3002',
    name: 'Dark Chocolate Bar (70%)',
    category: 'Snacks',
    brand: 'Lindt',
    price: 5.4,
    stock: 5,
    unit: 'pcs',
  },
  {
    id: 7,
    sku: 'GRC-4001',
    name: 'Extra Virgin Olive Oil (500ml)',
    category: 'Grocery',
    brand: 'Bertolli',
    price: 14.9,
    stock: 19,
    unit: 'bottle',
  },
  {
    id: 8,
    sku: 'GRC-4002',
    name: 'Basmati Rice (5kg)',
    category: 'Grocery',
    brand: 'Tilda',
    price: 16.25,
    stock: 0,
    unit: 'bag',
  },
  {
    id: 9,
    sku: 'HHD-5001',
    name: 'Liquid Dish Soap (750ml)',
    category: 'Household',
    brand: 'Dawn',
    price: 5.99,
    stock: 54,
    unit: 'bottle',
  },
  {
    id: 10,
    sku: 'HHD-5002',
    name: 'Kitchen Paper Towels (6 Rolls)',
    category: 'Household',
    brand: 'Bounty',
    price: 12.8,
    stock: 6,
    unit: 'pack',
  },
]

const UNITS = [
  { id: 1, name: 'pcs' },
  { id: 2, name: 'pack' },
  { id: 3, name: 'box' },
  { id: 4, name: 'bottle' },
  { id: 5, name: 'bag' },
  { id: 6, name: 'kg' },
  { id: 7, name: 'liter' },
]

const EMPTY_FORM = {
  sku: '',
  name: '',
  category: '',
  brand: '',
  price: '',
  stock: '',
  unit: 'pcs',
}

function SearchIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.3-4.3" />
    </svg>
  )
}

function PlusIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 12h14" />
      <path d="M12 5v14" />
    </svg>
  )
}

function BackIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m15 18-6-6 6-6" />
    </svg>
  )
}

function EditIcon() {
  return (
    <svg
      width="15"
      height="15"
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

function DeleteIcon() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M3 6h18" />
      <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
      <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
      <line x1="10" x2="10" y1="11" y2="17" />
      <line x1="14" x2="14" y1="11" y2="17" />
    </svg>
  )
}

export default function ProductPage({ loginData }) {
  const [products, setProducts] = useState(INITIAL_PRODUCTS)
  const [apiCategories, setApiCategories] = useState([])
  const [isLoadingCategories, setIsLoadingCategories] = useState(true)
  const [categoryError, setCategoryError] = useState('')
  const [apiBrands, setApiBrands] = useState([])
  const [isLoadingBrands, setIsLoadingBrands] = useState(true)
  const [brandError, setBrandError] = useState('')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [showForm, setShowForm] = useState(false)
  const [editingProductId, setEditingProductId] = useState(null)
  const [formData, setFormData] = useState(EMPTY_FORM)
  const [isSaving, setIsSaving] = useState(false)
  const [saveError, setSaveError] = useState('')
  const [pendingDelete, setPendingDelete] = useState(null)

  const isEditing = editingProductId !== null

  useEffect(() => {
    const controller = new AbortController()

    const loadDropdown = async ({ spName, mapRow, setItems, setLoading, setError, label }) => {
      setLoading(true)
      setError('')

      try {
        const { data, ok, error } = await apiGetRecord(
          { TypeID: '2', spName },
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

    loadDropdown({
      spName: 'uspGetCategories',
      mapRow: (category) => ({
        id: category.CategoryId,
        name: category.CategoryName,
        status: category.Status,
      }),
      setItems: setApiCategories,
      setLoading: setIsLoadingCategories,
      setError: setCategoryError,
      label: 'categories',
    })

    loadDropdown({
      spName: 'uspGetBrands',
      mapRow: (brand) => ({
        id: brand.BrandId,
        name: brand.BrandName,
        status: brand.Status,
      }),
      setItems: setApiBrands,
      setLoading: setIsLoadingBrands,
      setError: setBrandError,
      label: 'brands',
    })

    return () => controller.abort()
  }, [loginData])

  useEffect(() => {
    if (!pendingDelete) return
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setPendingDelete(null)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [pendingDelete])

  const categoryNames = useMemo(
    () => apiCategories.map((c) => c.name),
    [apiCategories],
  )

  const brandNames = useMemo(
    () => apiBrands.map((b) => b.name),
    [apiBrands],
  )

  const filterCategoryOptions = useMemo(
    () => [
      { value: 'All', label: isLoadingCategories ? 'Loading categories…' : 'All Categories' },
      ...categoryNames.map((name) => ({ value: name, label: name })),
    ],
    [categoryNames, isLoadingCategories],
  )

  const formCategoryOptions = useMemo(() => {
    const opts = categoryNames.map((name) => ({ value: name, label: name }))
    if (formData.category && !categoryNames.includes(formData.category)) {
      opts.unshift({ value: formData.category, label: formData.category })
    }
    return opts
  }, [categoryNames, formData.category])

  const formBrandOptions = useMemo(() => {
    const opts = brandNames.map((name) => ({ value: name, label: name }))
    if (formData.brand && !brandNames.includes(formData.brand)) {
      opts.unshift({ value: formData.brand, label: formData.brand })
    }
    return opts
  }, [brandNames, formData.brand])

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()
    return products.filter((product) => {
      const matchesCategory =
        selectedCategory === 'All' || product.category === selectedCategory
      const matchesQuery =
        !query ||
        product.name.toLowerCase().includes(query) ||
        product.sku.toLowerCase().includes(query) ||
        product.brand.toLowerCase().includes(query)
      return matchesCategory && matchesQuery
    })
  }, [products, searchQuery, selectedCategory])

  const handleFieldChange = (event) => {
    const { name, value } = event.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleOpenAddForm = () => {
    setEditingProductId(null)
    setSaveError('')
    setFormData({
      ...EMPTY_FORM,
      category: categoryNames[0] ?? '',
      brand: brandNames[0] ?? '',
    })
    setShowForm(true)
  }

  const handleOpenEditForm = (product) => {
    setEditingProductId(product.id)
    setSaveError('')
    setFormData({
      sku: product.sku,
      name: product.name,
      category: product.category,
      brand: product.brand === '—' ? '' : product.brand,
      price: String(product.price),
      stock: String(product.stock),
      unit: product.unit,
    })
    setShowForm(true)
  }

  const handleCancelForm = () => {
    setEditingProductId(null)
    setSaveError('')
    setFormData(EMPTY_FORM)
    setShowForm(false)
  }

  const handleSaveProduct = async (event) => {
    event.preventDefault()
    if (isSaving) return

    const payload = {
      sku: formData.sku.trim(),
      name: formData.name.trim(),
      category: formData.category || categoryNames[0] || '',
      brand: formData.brand.trim() || '—',
      price: Number.parseFloat(formData.price) || 0,
      stock: Number.parseInt(formData.stock, 10) || 0,
      unit: formData.unit,
    }

    const unitId =
      UNITS.find((u) => u.name.toLowerCase() === String(payload.unit).toLowerCase())?.id ?? 1

    setSaveError('')
    setIsSaving(true)

    try {
      const { data, ok, error } = await apiInsertUpdate(
        {
          TypeID: isEditing ? 2 : 1,
          spName: 'dbo.uspInsertUpdateItem',
          JsonString: JSON.stringify({
            ItemId: isEditing ? editingProductId : 0,
            SKU: payload.sku,
            ItemName: payload.name,
            Category: payload.category,
            SalePrice: payload.price,
            StockQuantity: payload.stock,
            Unit: unitId,
          }),
        },
        loginData,
      )

      if (!ok) {
        throw new Error(error || `Unable to ${isEditing ? 'update' : 'save'} product.`)
      }

      const returnedId =
        data?.[0]?.[0]?.ItemId ?? data?.ItemId ?? data?.itemId ?? editingProductId ?? Date.now()

      if (isEditing) {
        setProducts((prev) =>
          prev.map((product) =>
            product.id === editingProductId
              ? { ...product, ...payload, category: payload.category || '—' }
              : product,
          ),
        )
      } else {
        setProducts((prev) => [
          { id: returnedId, ...payload, category: payload.category || '—' },
          ...prev,
        ])
      }

      setEditingProductId(null)
      setFormData(EMPTY_FORM)
      setShowForm(false)
    } catch (error) {
      setSaveError(error.message || `Unable to ${isEditing ? 'update' : 'save'} product.`)
    } finally {
      setIsSaving(false)
    }
  }

  const handleConfirmDelete = () => {
    if (!pendingDelete) return
    setProducts((prev) => prev.filter((item) => item.id !== pendingDelete.id))
    setPendingDelete(null)
  }

  if (showForm) {
    return (
      <section className="product-page" aria-labelledby="product-form-heading">
        <div className="product-header">
          <div>
            <p className="product-kicker">
              Inventory / Products / {isEditing ? 'Edit' : 'Add New'}
            </p>
            <h1 id="product-form-heading" className="product-page-title">
              {isEditing ? 'Edit Product' : 'Add Product'}
            </h1>
          </div>

          <button
            type="button"
            className="btn-secondary"
            onClick={handleCancelForm}
          >
            <BackIcon />
            <span>Back to List</span>
          </button>
        </div>

        <div className="product-form-card">
          <form className="product-form" onSubmit={handleSaveProduct}>
            <div className="form-grid">
              <div className="form-field form-field--wide">
                <label htmlFor="product-name">
                  Product Name <span className="required-mark">*</span>
                </label>
                <input
                  id="product-name"
                  name="name"
                  type="text"
                  required
                  placeholder="e.g. Wireless Barcode Scanner"
                  value={formData.name}
                  onChange={handleFieldChange}
                />
              </div>

              <div className="form-field">
                <label htmlFor="product-sku">
                  SKU / Barcode <span className="required-mark">*</span>
                </label>
                <input
                  id="product-sku"
                  name="sku"
                  type="text"
                  required
                  placeholder="e.g. POS-1003"
                  value={formData.sku}
                  onChange={handleFieldChange}
                />
              </div>

              <div className="form-field">
                <label htmlFor="product-category">Category</label>
                <SearchableSelect
                  id="product-category"
                  options={formCategoryOptions}
                  value={formData.category}
                  onChange={(value) =>
                    setFormData((prev) => ({ ...prev, category: value }))
                  }
                  placeholder={
                    isLoadingCategories
                      ? 'Loading categories…'
                      : categoryError || 'Select category…'
                  }
                  searchPlaceholder="Search categories…"
                  emptyText={categoryError || 'No categories found.'}
                  disabled={isLoadingCategories}
                  ariaLabel="Category"
                />
              </div>

              <div className="form-field">
                <label htmlFor="product-brand">Brand</label>
                <SearchableSelect
                  id="product-brand"
                  options={formBrandOptions}
                  value={formData.brand}
                  onChange={(value) =>
                    setFormData((prev) => ({ ...prev, brand: value }))
                  }
                  placeholder={
                    isLoadingBrands
                      ? 'Loading brands…'
                      : brandError || 'Select brand…'
                  }
                  searchPlaceholder="Search brands…"
                  emptyText={brandError || 'No brands found.'}
                  disabled={isLoadingBrands}
                  ariaLabel="Brand"
                />
              </div>

              <div className="form-field">
                <label htmlFor="product-price">
                  Price (PKR) <span className="required-mark">*</span>
                </label>
                <input
                  id="product-price"
                  name="price"
                  type="number"
                  required
                  min="0"
                  step="0.01"
                  placeholder="0.00"
                  value={formData.price}
                  onChange={handleFieldChange}
                />
              </div>

              <div className="form-field">
                <label htmlFor="product-stock">
                  {isEditing ? 'Stock Quantity' : 'Opening Stock'}{' '}
                  <span className="required-mark">*</span>
                </label>
                <input
                  id="product-stock"
                  name="stock"
                  type="number"
                  required
                  min="0"
                  step="1"
                  placeholder="0"
                  value={formData.stock}
                  onChange={handleFieldChange}
                />
              </div>

              <div className="form-field">
                <label htmlFor="product-unit">Unit</label>
                <select
                  id="product-unit"
                  name="unit"
                  value={formData.unit}
                  onChange={handleFieldChange}
                >
                  {UNITS.map((unit) => (
                    <option key={unit.id} value={unit.name}>
                      {unit.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {saveError && (
              <p className="product-form-error" role="alert">
                {saveError}
              </p>
            )}

            <div className="form-actions">
              <button
                type="button"
                className="btn-secondary"
                onClick={handleCancelForm}
                disabled={isSaving}
              >
                Cancel
              </button>
              <button type="submit" className="btn-primary" disabled={isSaving}>
                {isSaving
                  ? 'Saving…'
                  : isEditing
                    ? 'Update Product'
                    : 'Save Product'}
              </button>
            </div>
          </form>
        </div>
      </section>
    )
  }

  return (
    <section className="product-page" aria-labelledby="products-heading">
      <div className="product-header">
        <div>
          <p className="product-kicker">Inventory / Products</p>
          <div className="product-title-row">
            <h1 id="products-heading">Product List</h1>
            <span className="product-count-badge">
              {filteredProducts.length} of {products.length}
            </span>
          </div>
        </div>

        <div className="product-toolbar">
          <div className="product-search">
            <span className="product-search-icon">
              <SearchIcon />
            </span>
            <input
              type="text"
              placeholder="Search name, SKU, or brand..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Search products"
            />
          </div>

          <SearchableSelect
            compact
            options={filterCategoryOptions}
            value={selectedCategory}
            onChange={setSelectedCategory}
            placeholder={
              isLoadingCategories ? 'Loading categories…' : 'All Categories'
            }
            searchPlaceholder="Search categories…"
            emptyText={categoryError || 'No categories found.'}
            disabled={isLoadingCategories}
            title={categoryError || undefined}
            ariaLabel="Filter by category"
          />

          <button
            type="button"
            className="btn-primary"
            onClick={handleOpenAddForm}
          >
            <PlusIcon />
            <span>Add Product</span>
          </button>
        </div>
      </div>

      <div className="product-grid-card">
        <div className="product-table-wrapper">
          <table className="product-table">
            <thead>
              <tr>
                <th>#</th>
                <th>SKU</th>
                <th>Product Name</th>
                <th>Category</th>
                <th>Brand</th>
                <th>Unit</th>
                <th className="align-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredProducts.length === 0 ? (
                <tr>
                  <td colSpan={7} className="product-empty">
                    No products match your search or filter.
                  </td>
                </tr>
              ) : (
                filteredProducts.map((product, index) => (
                  <tr key={product.id}>
                    <td className="cell-index">{index + 1}</td>
                    <td>
                      <span className="cell-sku">{product.sku}</span>
                    </td>
                    <td className="cell-name">{product.name}</td>
                    <td>
                      <span className="cell-category">{product.category}</span>
                    </td>
                    <td className="cell-brand">{product.brand}</td>
                    <td className="cell-unit">{product.unit}</td>
                    <td className="cell-actions">
                      <div className="action-group">
                        <button
                          type="button"
                          className="icon-action-btn icon-action-btn--edit"
                          onClick={() => handleOpenEditForm(product)}
                          aria-label={`Edit ${product.name}`}
                          title="Edit product"
                        >
                          <EditIcon />
                        </button>
                        <button
                          type="button"
                          className="icon-action-btn icon-action-btn--delete"
                          onClick={() => setPendingDelete(product)}
                          aria-label={`Delete ${product.name}`}
                          title="Delete product"
                        >
                          <DeleteIcon />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="product-mobile-list">
          {filteredProducts.length === 0 ? (
            <div className="product-empty">
              No products match your search or filter.
            </div>
          ) : (
            filteredProducts.map((product) => (
              <article key={product.id} className="product-mobile-card">
                <div className="mobile-card-top">
                  <h2 className="mobile-card-name">{product.name}</h2>
                  <span className="cell-unit">{product.unit}</span>
                </div>

                <div className="mobile-card-meta">
                  <span className="cell-sku">{product.sku}</span>
                  <span className="cell-category">{product.category}</span>
                  <span className="mobile-card-brand">{product.brand}</span>
                </div>

                <div className="mobile-card-actions">
                  <button
                    type="button"
                    className="mobile-action-btn mobile-action-btn--edit"
                    onClick={() => handleOpenEditForm(product)}
                  >
                    <EditIcon />
                    <span>Edit</span>
                  </button>
                  <button
                    type="button"
                    className="mobile-action-btn mobile-action-btn--delete"
                    onClick={() => setPendingDelete(product)}
                  >
                    <DeleteIcon />
                    <span>Delete</span>
                  </button>
                </div>
              </article>
            ))
          )}
        </div>
      </div>

      {pendingDelete && (
        <div
          className="confirm-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="delete-dialog-title"
          onClick={() => setPendingDelete(null)}
        >
          <div
            className="confirm-dialog"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="confirm-icon-wrap" aria-hidden="true">
              <DeleteIcon />
            </div>
            <h2 id="delete-dialog-title">Delete product?</h2>
            <p>
              Are you sure you want to remove{' '}
              <strong>{pendingDelete.name}</strong> ({pendingDelete.sku}) from
              the product list?
            </p>
            <div className="confirm-actions">
              <button
                type="button"
                className="btn-secondary"
                onClick={() => setPendingDelete(null)}
              >
                Cancel
              </button>
              <button
                type="button"
                className="btn-danger"
                onClick={handleConfirmDelete}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
