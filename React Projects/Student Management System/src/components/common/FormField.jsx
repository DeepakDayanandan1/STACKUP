export function FormField({
  label,
  htmlFor,
  required = false,
  error = '',
  hint = '',
  fullWidth = false,
  children,
}) {
  return (
    <div className={`form-field ${fullWidth ? 'full-width' : ''}`}>
      {label && (
        <label htmlFor={htmlFor} className="form-label">
          {label}
          {required && <span className="required-star">*</span>}
        </label>
      )}
      {children}
      {error ? (
        <span className="field-error" role="alert">
          {error}
        </span>
      ) : (
        hint && <span className="field-hint">{hint}</span>
      )}
    </div>
  );
}
