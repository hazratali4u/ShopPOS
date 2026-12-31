import { useEffect, useMemo, useRef, useState } from 'react'
import './SearchableSelect.css'

function ChevronDownIcon({ open }) {
  return (
    <svg
      className={`ss-chevron ${open ? 'is-open' : ''}`}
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
      <path d="m6 9 6 6 6-6" />
    </svg>
  )
}

function SearchIcon() {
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
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.3-4.3" />
    </svg>
  )
}

function CheckIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m20 6-11 11-5-5" />
    </svg>
  )
}

export default function SearchableSelect({
  id,
  options = [],
  value = '',
  onChange,
  placeholder = 'Select an option…',
  searchPlaceholder = 'Search…',
  emptyText = 'No matches found.',
  disabled = false,
  compact = false,
  title,
  ariaLabel,
}) {
  const [isOpen, setIsOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [highlightedIndex, setHighlightedIndex] = useState(0)
  const containerRef = useRef(null)
  const searchInputRef = useRef(null)

  const normalizedOptions = useMemo(
    () =>
      options.map((opt) =>
        typeof opt === 'string' ? { value: opt, label: opt } : opt,
      ),
    [options],
  )

  const selectedOption = normalizedOptions.find((opt) => opt.value === value)
  const displayLabel = selectedOption ? selectedOption.label : value || placeholder

  const filteredOptions = useMemo(() => {
    const term = query.trim().toLowerCase()
    if (!term) return normalizedOptions
    return normalizedOptions.filter((opt) =>
      opt.label.toLowerCase().includes(term),
    )
  }, [normalizedOptions, query])

  useEffect(() => {
    setHighlightedIndex((currentIndex) =>
      filteredOptions.length === 0
        ? 0
        : Math.min(currentIndex, filteredOptions.length - 1),
    )
  }, [filteredOptions])

  useEffect(() => {
    if (!isOpen) return

    searchInputRef.current?.focus()

    const handleClickOutside = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setIsOpen(false)
        setQuery('')
      }
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsOpen(false)
        setQuery('')
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen])

  const handleToggle = () => {
    if (disabled) return
    setIsOpen((prev) => {
      if (prev) {
        setQuery('')
      } else {
        const selectedIndex = filteredOptions.findIndex((option) => option.value === value)
        setHighlightedIndex(selectedIndex >= 0 ? selectedIndex : 0)
      }
      return !prev
    })
  }

  const handleSelect = (optionValue) => {
    onChange(optionValue)
    setIsOpen(false)
    setQuery('')
  }

  const handleSearchKeyDown = (event) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      setHighlightedIndex((currentIndex) =>
        filteredOptions.length === 0
          ? 0
          : Math.min(currentIndex + 1, filteredOptions.length - 1),
      )
      return
    }

    if (event.key === 'ArrowUp') {
      event.preventDefault()
      setHighlightedIndex((currentIndex) => Math.max(currentIndex - 1, 0))
      return
    }

    if (event.key === 'Enter') {
      event.preventDefault()
      if (filteredOptions.length > 0 && filteredOptions[highlightedIndex]) {
        handleSelect(filteredOptions[highlightedIndex].value)
      }
    }
  }

  const handleTriggerKeyDown = (event) => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault()
      const direction = event.key === 'ArrowDown' ? 1 : -1

      if (!isOpen) {
        const selectedIndex = normalizedOptions.findIndex(
          (option) => option.value === value,
        )
        setHighlightedIndex(selectedIndex >= 0 ? selectedIndex : direction > 0 ? 0 : normalizedOptions.length - 1)
        setIsOpen(true)
        return
      }

      setHighlightedIndex((currentIndex) =>
        normalizedOptions.length === 0
          ? 0
          : Math.max(
              0,
              Math.min(currentIndex + direction, normalizedOptions.length - 1),
            ),
      )
    }
  }

  return (
    <div
      ref={containerRef}
      className={`ss-root ${compact ? 'ss-root--compact' : ''} ${isOpen ? 'is-open' : ''}`}
      title={title}
    >
      <button
        id={id}
        type="button"
        className={`ss-trigger ${!selectedOption && !value ? 'is-placeholder' : ''}`}
        onClick={handleToggle}
        onKeyDown={handleTriggerKeyDown}
        disabled={disabled}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-label={ariaLabel}
      >
        <span className="ss-value">{displayLabel}</span>
        <ChevronDownIcon open={isOpen} />
      </button>

      {isOpen && (
        <div className="ss-dropdown">
          <div className="ss-search-wrap">
            <span className="ss-search-icon">
              <SearchIcon />
            </span>
            <input
              ref={searchInputRef}
              type="text"
              className="ss-search-input"
              placeholder={searchPlaceholder}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={handleSearchKeyDown}
              aria-activedescendant={
                filteredOptions.length > 0
                  ? `${id}-option-${highlightedIndex}`
                  : undefined
              }
            />
          </div>

          <ul className="ss-list" role="listbox">
            {filteredOptions.length === 0 ? (
              <li className="ss-empty">{emptyText}</li>
            ) : (
              filteredOptions.map((opt, index) => {
                const isSelected = opt.value === value
                return (
                  <li key={opt.value} role="option" aria-selected={isSelected}>
                    <button
                      id={`${id}-option-${index}`}
                      type="button"
                      className={`ss-option ${isSelected ? 'is-selected' : ''} ${
                        highlightedIndex === index ? 'is-highlighted' : ''
                      }`}
                      onMouseEnter={() => setHighlightedIndex(index)}
                      onClick={() => handleSelect(opt.value)}
                    >
                      <span className="ss-option-label">{opt.label}</span>
                      {isSelected && (
                        <span className="ss-check">
                          <CheckIcon />
                        </span>
                      )}
                    </button>
                  </li>
                )
              })
            )}
          </ul>
        </div>
      )}
    </div>
  )
}
