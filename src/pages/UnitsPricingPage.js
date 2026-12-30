import { useEffect, useState } from 'react'
import { DataTable, PageHeader } from '../components/PageWidgets.js'
import { UNITS_DATA } from '../data/sampleData.js'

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

export default function UnitsPricingPage() {
  const [units, setUnits] = useState(UNITS_DATA)
  const [name, setName] = useState('')
  const [shortName, setShortName] = useState('')
  const [editingUnitId, setEditingUnitId] = useState(null)
  const [pendingDelete, setPendingDelete] = useState(null)

  const isEditing = editingUnitId !== null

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

  const resetForm = () => {
    setName('')
    setShortName('')
    setEditingUnitId(null)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const trimmedName = name.trim()
    const trimmedCode = shortName.trim().toLowerCase()
    if (!trimmedName || !trimmedCode) return

    if (isEditing) {
      setUnits((prev) =>
        prev.map((unit) =>
          unit.id === editingUnitId
            ? { ...unit, name: trimmedName, shortName: trimmedCode }
            : unit,
        ),
      )
    } else {
      setUnits((prev) => [
        { id: Date.now(), name: trimmedName, shortName: trimmedCode },
        ...prev,
      ])
    }

    resetForm()
  }

  const handleEdit = (unit) => {
    setEditingUnitId(unit.id)
    setName(unit.name)
    setShortName(unit.shortName)
  }

  const handleConfirmDelete = () => {
    if (!pendingDelete) return
    setUnits((prev) => prev.filter((item) => item.id !== pendingDelete.id))
    if (editingUnitId === pendingDelete.id) {
      resetForm()
    }
    setPendingDelete(null)
  }

  return (
    <section className="ui-page">
      <PageHeader kicker="Inventory" title="Units" />

      <form className="ui-card" onSubmit={handleSubmit}>
        <div className="ui-card-head">
          <h2>{isEditing ? 'Edit Measurement Unit' : 'Add Measurement Unit'}</h2>
        </div>
        <div className="ui-card-body">
          <div className="ui-toolbar">
            <input
              className="ui-input"
              style={{ flex: 1 }}
              required
              placeholder="Unit name (e.g. Dozen)"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <input
              className="ui-input"
              style={{ width: 120 }}
              required
              placeholder="Short (dz)"
              value={shortName}
              onChange={(e) => setShortName(e.target.value)}
            />
            {isEditing && (
              <button
                type="button"
                className="ui-btn ui-btn--secondary"
                onClick={resetForm}
              >
                Cancel
              </button>
            )}
            <button type="submit" className="ui-btn ui-btn--primary">
              {isEditing ? 'Update Unit' : 'Add Unit'}
            </button>
          </div>
        </div>
      </form>

      <DataTable
        columns={[
          { key: 'name', label: 'Unit Name', render: (r) => <span className="ui-strong">{r.name}</span> },
          { key: 'shortName', label: 'Code', render: (r) => <span className="ui-code">{r.shortName}</span> },
          {
            key: 'actions',
            label: 'Actions',
            align: 'right',
            nowrap: true,
            render: (r) => (
              <div className="ui-action-group">
                <button
                  type="button"
                  className="ui-icon-btn ui-icon-btn--edit"
                  onClick={() => handleEdit(r)}
                  aria-label={`Edit ${r.name}`}
                  title="Edit unit"
                >
                  <EditIcon />
                </button>
                <button
                  type="button"
                  className="ui-icon-btn ui-icon-btn--delete"
                  onClick={() => setPendingDelete(r)}
                  aria-label={`Delete ${r.name}`}
                  title="Delete unit"
                >
                  <DeleteIcon />
                </button>
              </div>
            ),
          },
        ]}
        rows={units}
      />

      {pendingDelete && (
        <div
          className="ui-confirm-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="delete-unit-dialog-title"
          onClick={() => setPendingDelete(null)}
        >
          <div
            className="ui-confirm-dialog"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="ui-confirm-icon" aria-hidden="true">
              <DeleteIcon />
            </div>
            <h2 id="delete-unit-dialog-title">Delete unit?</h2>
            <p>
              Are you sure you want to remove{' '}
              <strong>{pendingDelete.name}</strong> ({pendingDelete.shortName})
              from the units list?
            </p>
            <div className="ui-confirm-actions">
              <button
                type="button"
                className="ui-btn ui-btn--secondary"
                onClick={() => setPendingDelete(null)}
              >
                Cancel
              </button>
              <button
                type="button"
                className="ui-btn ui-btn--danger-solid"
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
