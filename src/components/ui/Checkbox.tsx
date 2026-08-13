interface CheckboxProps {
  id: string
  label: React.ReactNode
  checked: boolean
  onChange: (checked: boolean) => void
  error?: string
}

export function Checkbox({ id, label, checked, onChange, error }: CheckboxProps) {
  return (
    <div className="checkbox-field">
      <label htmlFor={id} className="checkbox-label">
        <input
          id={id}
          type="checkbox"
          className="checkbox-input"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          aria-invalid={!!error}
        />
        <span className="checkbox-box" aria-hidden="true">
          {checked && (
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M2 6l3 3 5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          )}
        </span>
        <span className="checkbox-text">{label}</span>
      </label>
      {error && (
        <p className="field-error" role="alert">
          {error}
        </p>
      )}
    </div>
  )
}
