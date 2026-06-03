import { useState, useRef, useEffect } from 'react'
import { useAdmin } from '../context/AdminContext'
import { useContent } from '../context/ContentContext'

/**
 * EditableField
 * Wraps any text/image with inline editing when admin is logged in.
 *
 * Props:
 *   fieldKey       - the content key (matches DEFAULT_CONTENT keys)
 *   tag            - HTML tag to render as (default: 'span')
 *   className      - pass-through className
 *   style          - pass-through style
 *   multiline      - use textarea instead of input
 *   type           - 'text' | 'image' | 'number' | 'url' | 'richtext'
 *   children       - override display (uses content[fieldKey] if omitted)
 *   placeholder    - placeholder for edit mode
 *   renderValue    - optional fn(value) => ReactNode for custom display
 */
export default function EditableField({
  fieldKey,
  tag: Tag = 'span',
  className = '',
  style = {},
  multiline = false,
  type = 'text',
  placeholder = 'Click to edit…',
  renderValue,
  children,
  ...rest
}) {
  const { isAdmin } = useAdmin()
  const { get, saveField, saving } = useContent()
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState('')
  const inputRef = useRef(null)
  const value = get(fieldKey)

  useEffect(() => {
    if (editing) {
      setDraft(value)
      setTimeout(() => inputRef.current?.focus(), 50)
    }
  }, [editing])

  function handleSave() {
    saveField(fieldKey, draft)
    setEditing(false)
  }

  function handleKeyDown(e) {
    if (!multiline && e.key === 'Enter') { e.preventDefault(); handleSave() }
    if (e.key === 'Escape') setEditing(false)
  }

  // ── IMAGE TYPE ───────────────────────────────────────────────────────────
  if (type === 'image') {
    return (
      <div className={`editable-image-wrap ${isAdmin ? 'editable-admin' : ''} ${className}`} style={{ position: 'relative', ...style }}>
        {children || (value
          ? <img src={value} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
          : <div className="image-placeholder">📷 No image set</div>
        )}
        {isAdmin && (
          <div className="image-edit-overlay" onClick={() => setEditing(true)}>
            <span>✎ Change Image</span>
          </div>
        )}
        {isAdmin && editing && (
          <div className="inline-edit-popup image-popup">
            <label>Image URL</label>
            <input
              ref={inputRef}
              type="url"
              value={draft}
              onChange={e => setDraft(e.target.value)}
              placeholder="https://… or paste Cloudinary/Unsplash URL"
              onKeyDown={handleKeyDown}
            />
            {draft && <img src={draft} alt="preview" className="image-preview" />}
            <div className="popup-actions">
              <button className="popup-save" onClick={handleSave} disabled={saving}>
                {saving ? 'Saving…' : 'Save'}
              </button>
              <button className="popup-cancel" onClick={() => setEditing(false)}>Cancel</button>
            </div>
          </div>
        )}
      </div>
    )
  }

  // ── TEXT / NUMBER / RICHTEXT ─────────────────────────────────────────────
  const display = renderValue ? renderValue(value) : (children ?? value)

  if (!isAdmin) {
    return <Tag className={className} style={style} {...rest}>{display}</Tag>
  }

  if (editing) {
    const inputStyle = {
      width: '100%', padding: '0.4rem 0.6rem',
      border: '2px solid #4a6741', outline: 'none',
      fontFamily: 'inherit', fontSize: 'inherit',
      color: 'inherit', background: 'white',
      borderRadius: 0, resize: 'vertical',
    }
    return (
      <span className="editable-editing-wrap" style={{ display: 'block', position: 'relative' }}>
        {multiline ? (
          <textarea
            ref={inputRef}
            value={draft}
            onChange={e => setDraft(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={placeholder}
            rows={4}
            style={inputStyle}
          />
        ) : (
          <input
            ref={inputRef}
            type={type === 'number' ? 'number' : 'text'}
            value={draft}
            onChange={e => setDraft(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={placeholder}
            style={inputStyle}
          />
        )}
        <span className="inline-edit-actions">
          <button className="ie-save" onClick={handleSave} disabled={saving}>
            {saving ? '…' : '✓'}
          </button>
          <button className="ie-cancel" onClick={() => setEditing(false)}>✕</button>
        </span>
      </span>
    )
  }

  return (
    <Tag
      className={`editable-field ${className}`}
      style={style}
      title="Click to edit"
      onClick={() => setEditing(true)}
      {...rest}
    >
      {display || <span className="editable-empty">{placeholder}</span>}
      <span className="editable-pencil">✎</span>
    </Tag>
  )
}
