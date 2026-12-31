import { useEffect, useState } from 'react'
import { DataTable, PageHeader, StatusBadge, statusTone } from '../components/PageWidgets.js'
import { apiGetRecord, apiInsertUpdate, isAbortError } from '../api/apiFetch.js'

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

function ActivateIcon() {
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
      <circle cx="12" cy="12" r="9" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  )
}

function DeactivateIcon() {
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
      <circle cx="12" cy="12" r="9" />
      <path d="m4.93 4.93 14.14 14.14" />
    </svg>
  )
}

export default function UnitsPage({ loginData }) {
  const [units, setUnits] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [loadError, setLoadError] = useState('')
  const [name, setName] = useState('')
  const [shortName, setShortName] = useState('')
  const [editingUnitId, setEditingUnitId] = useState(null)
  const [isSaving, setIsSaving] = useState(false)
  const [saveError, setSaveError] = useState('')
  const [togglingUnitId, setTogglingUnitId] = useState(null)
  const [pendingToggle, setPendingToggle] = useState(null)
  const [reloadVersion, setReloadVersion] = useState(0)

  const isEditing = editingUnitId !== null

  useEffect(() => {
    const controller = new AbortController()

    const loadUnits = async () => {
      setIsLoading(true)
      setLoadError('')

      try {
        const { data, ok, error } = await apiGetRecord(
          { TypeID: '1', spName: 'uspGetUnits' },
          loginData,
          { signal: controller.signal },
        )

        if (!ok) {
          throw new Error(error || 'Unable to load units.')
        }

        const records = Array.isArray(data?.[0]) ? data[0] : []
        if (!controller.signal.aborted) {
          setUnits(
            records.map((unit) => ({
              id: unit.UnitId,
              name: unit.UnitName,
              shortName: unit.ShortName,
              status: unit.Status,
            })),
          )
        }
      } catch (error) {
        if (!isAbortError(error) && !controller.signal.aborted) {
          setLoadError(error.message || 'Unable to load units.')
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false)
        }
      }
    }

    loadUnits()
    return () => controller.abort()
  }, [loginData, reloadVersion])

  const resetForm = () => {
    setName('')
    setShortName('')
    setEditingUnitId(null)
    setSaveError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const trimmedName = name.trim()
    const trimmedCode = shortName.trim()
    if (!trimmedName || !trimmedCode || isSaving) return

    setSaveError('')
    setIsSaving(true)

    try {
      const { ok, error } = await apiInsertUpdate(
        {
          TypeID: isEditing ? 2 : 1,
          spName: 'dbo.uspInsertUpdateUnit',
          JsonString: JSON.stringify({
            UnitId: isEditing ? editingUnitId : 0,
            UnitName: trimmedName,
            ShortName: trimmedCode,
          }),
        },
        loginData,
      )

      if (!ok) {
        throw new Error(error || `Unable to ${isEditing ? 'update' : 'add'} unit.`)
      }

      resetForm()
      setReloadVersion((version) => version + 1)
    } catch (error) {
      setSaveError(error.message || `Unable to ${isEditing ? 'update' : 'add'} unit.`)
    } finally {
      setIsSaving(false)
    }
  }

  const handleEdit = (unit) => {
    setEditingUnitId(unit.id)
    setName(unit.name)
    setShortName(unit.shortName)
  }

  const isRowActive = (status) => String(status ?? '').trim().toLowerCase() === 'active'

  const handleToggleStatus = (unit) => {
    setLoadError('')
    setPendingToggle(unit)
  }

  const handleConfirmToggleStatus = async () => {
    if (!pendingToggle || togglingUnitId !== null) return

    const unit = pendingToggle
    const currentlyActive = isRowActive(unit.status)
    const actionLabel = currentlyActive ? 'deactivate' : 'activate'
    setTogglingUnitId(unit.id)

    try {
      const { ok, error } = await apiInsertUpdate(
        {
          TypeID: currentlyActive ? 3 : 4,
          spName: 'dbo.uspInsertUpdateUnit',
          JsonString: JSON.stringify({
            UnitId: unit.id,
            UnitName: unit.name,
            ShortName: unit.shortName,
          }),
        },
        loginData,
      )

      if (!ok) {
        throw new Error(error || `Unable to ${actionLabel} unit.`)
      }

      setReloadVersion((version) => version + 1)
      setPendingToggle(null)
    } catch (error) {
      setLoadError(error.message || `Unable to ${actionLabel} unit.`)
    } finally {
      setTogglingUnitId(null)
    }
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
            <button type="submit" className="ui-btn ui-btn--primary" disabled={isSaving}>
              {isSaving ? 'Saving…' : isEditing ? 'Update Unit' : 'Add Unit'}
            </button>
          </div>
          {saveError && <p className="product-form-error" role="alert">{saveError}</p>}
        </div>
      </form>

      {isLoading && <p>Loading units…</p>}
      {loadError && <p role="alert">{loadError}</p>}

      <DataTable
        columns={[
          { key: 'name', label: 'Unit Name', render: (r) => <span className="ui-strong">{r.name}</span> },
          { key: 'shortName', label: 'Code', render: (r) => <span className="ui-code">{r.shortName}</span> },
          { key: 'status', label: 'Status', render: (r) => <StatusBadge label={r.status} tone={statusTone(r.status)} /> },
          {
            key: 'actions',
            label: 'Actions',
            align: 'right',
            nowrap: true,
            render: (r) => {
              const active = isRowActive(r.status)
              const isToggling = togglingUnitId === r.id

              return (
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
                    className={`ui-btn ui-btn--sm ${active ? 'ui-btn--warning' : 'ui-btn--success'}`}
                    onClick={() => handleToggleStatus(r)}
                    disabled={isToggling}
                  >
                    {active ? <DeactivateIcon /> : <ActivateIcon />}
                    <span>{isToggling ? 'Updating…' : active ? 'Deactivate' : 'Activate'}</span>
                  </button>
                </div>
              )
            },
          },
        ]}
        rows={units}
        emptyText={isLoading ? 'Loading units…' : loadError || 'No units found.'}
      />

      {pendingToggle && (
        <div
          className="ui-confirm-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="unit-status-dialog-title"
          onClick={() => setPendingToggle(null)}
        >
          <div className="ui-confirm-dialog" onClick={(event) => event.stopPropagation()}>
            <div className="ui-confirm-icon" aria-hidden="true">
              {isRowActive(pendingToggle.status) ? <DeactivateIcon /> : <ActivateIcon />}
            </div>
            <h2 id="unit-status-dialog-title">
              {isRowActive(pendingToggle.status) ? 'Deactivate unit?' : 'Activate unit?'}
            </h2>
            <p>
              Are you sure you want to {isRowActive(pendingToggle.status) ? 'deactivate' : 'activate'}{' '}
              <strong>{pendingToggle.name}</strong> ({pendingToggle.shortName})?
            </p>
            {loadError && <p role="alert">{loadError}</p>}
            <div className="ui-confirm-actions">
              <button
                type="button"
                className="ui-btn ui-btn--secondary"
                onClick={() => setPendingToggle(null)}
                disabled={togglingUnitId !== null}
              >
                Cancel
              </button>
              <button
                type="button"
                className={`ui-btn ${isRowActive(pendingToggle.status) ? 'ui-btn--danger-solid' : 'ui-btn--success'}`}
                onClick={handleConfirmToggleStatus}
                disabled={togglingUnitId !== null}
              >
                {togglingUnitId !== null ? 'Updating…' : isRowActive(pendingToggle.status) ? 'Deactivate' : 'Activate'}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
