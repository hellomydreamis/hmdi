import { useState, useEffect } from 'react'
import { useAdmin } from '../context/AdminContext'
import { useContent } from '../context/ContentContext'
import { supabase } from '../lib/supabase'
import EditableField from '../components/EditableField'

export default function AdminPage({ setPage }) {
  const { admin, login, logout } = useAdmin()

  if (!admin) return <AdminLogin login={login} />
  return <AdminDashboard setPage={setPage} logout={logout} />
}

// ─────────────────────────────────────────────────────────────────────────────
// LOGIN
// ─────────────────────────────────────────────────────────────────────────────
function AdminLogin({ login }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setLoading(true); setError('')
    try {
      await login(email, password)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="admin-login-wrap">
      <div className="admin-login-card">
        <div className="login-logo">Wink<em>chronicity</em></div>
        <h2>Admin Login</h2>
        <p>Sign in to manage your website</p>
        <form onSubmit={handleSubmit} className="login-form">
          <div className="login-field">
            <label>Email</label>
            <input type="email" value={email} onChange={e => setEmail(e.target.value)}
              placeholder="stacey@winkchronicity.com" required autoFocus />
          </div>
          <div className="login-field">
            <label>Password</label>
            <input type="password" value={password} onChange={e => setPassword(e.target.value)}
              placeholder="••••••••" required />
          </div>
          {error && <p className="login-error">{error}</p>}
          <button type="submit" className="btn-admin-login" disabled={loading}>
            {loading ? 'Signing in…' : 'Sign In'}
          </button>
        </form>
        <p className="login-hint">
          <strong>Setup:</strong> Create a user in your Supabase project under Authentication → Users, then sign in here.
        </p>
      </div>
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// DASHBOARD
// ─────────────────────────────────────────────────────────────────────────────
function AdminDashboard({ setPage, logout }) {
  const [tab, setTab] = useState('overview')

  const tabs = [
    { key: 'overview', label: '📊 Overview' },
    { key: 'content', label: '✏️ Content' },
    { key: 'inquiries', label: '📬 Inquiries' },
    { key: 'bookings', label: '📅 Bookings' },
    { key: 'testimonials', label: '💬 Testimonials' },
    { key: 'stripe', label: '💳 Stripe Setup' },
    { key: 'settings', label: '⚙️ Settings' },
  ]

  return (
    <div className="admin-dashboard">
      <div className="admin-sidebar">
        <div className="admin-brand">
          <span className="admin-brand-name">Wink<em>chronicity</em></span>
          <span className="admin-badge">Admin</span>
        </div>
        <nav className="admin-nav">
          {tabs.map(t => (
            <button key={t.key}
              className={`admin-nav-item ${tab === t.key ? 'active' : ''}`}
              onClick={() => setTab(t.key)}>
              {t.label}
            </button>
          ))}
        </nav>
        <div className="admin-sidebar-footer">
          <button className="admin-nav-item" onClick={() => { setPage('home'); window.scrollTo(0,0) }}>
            ← View Site
          </button>
          <button className="admin-nav-item admin-logout" onClick={logout}>
            Sign Out
          </button>
        </div>
      </div>
      <div className="admin-main">
        {tab === 'overview'     && <OverviewTab />}
        {tab === 'content'      && <ContentTab />}
        {tab === 'inquiries'    && <InquiriesTab />}
        {tab === 'bookings'     && <BookingsTab />}
        {tab === 'testimonials' && <TestimonialsTab />}
        {tab === 'stripe'       && <StripeTab />}
        {tab === 'settings'     && <SettingsTab logout={logout} />}
      </div>
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// OVERVIEW TAB
// ─────────────────────────────────────────────────────────────────────────────
function OverviewTab() {
  const [stats, setStats] = useState({ inquiries: 0, bookings: 0, testimonials: 0, revenue: 0 })
  const [recent, setRecent] = useState([])

  useEffect(() => {
    async function load() {
      try {
        const [inq, book, test] = await Promise.all([
          supabase.from('inquiries').select('id', { count: 'exact', head: true }),
          supabase.from('bookings').select('id,amount', { count: 'exact' }),
          supabase.from('testimonials').select('id', { count: 'exact', head: true }),
        ])
        const revenue = book.data?.reduce((s, b) => s + (b.amount || 0), 0) || 0
        setStats({
          inquiries: inq.count || 0,
          bookings: book.count || 0,
          testimonials: test.count || 0,
          revenue,
        })
        const { data } = await supabase.from('inquiries').select('*').order('created_at', { ascending: false }).limit(5)
        setRecent(data || [])
      } catch {}
    }
    load()
  }, [])

  return (
    <div className="tab-content">
      <div className="tab-header">
        <h1>Overview</h1>
        <p>Welcome back, Stacey ✦</p>
      </div>
      <div className="stats-grid">
        {[
          { label: 'Total Inquiries', value: stats.inquiries, icon: '📬' },
          { label: 'Bookings', value: stats.bookings, icon: '📅' },
          { label: 'Testimonials', value: stats.testimonials, icon: '💬' },
          { label: 'Revenue (Stripe)', value: `CA$${stats.revenue.toLocaleString()}`, icon: '💳' },
        ].map(s => (
          <div className="stat-card" key={s.label}>
            <span className="stat-icon">{s.icon}</span>
            <div className="stat-value">{s.value}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </div>
      <h3 className="section-sub-title">Recent Inquiries</h3>
      <AdminTable
        cols={['Name', 'Email', 'Service', 'Date', 'Status']}
        rows={recent.map(r => [
          <strong>{r.name}</strong>,
          r.email,
          r.service || '—',
          new Date(r.created_at).toLocaleDateString('en-CA'),
          <StatusBadge status={r.status} />,
        ])}
        empty="No inquiries yet."
      />
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// CONTENT TAB — inline editable fields, grouped by page
// ─────────────────────────────────────────────────────────────────────────────
function ContentTab() {
  const { get, saveField, saveFields, saving } = useContent()
  const [activeSection, setActiveSection] = useState('home')
  const [localDrafts, setLocalDrafts] = useState({})
  const [saved, setSaved] = useState(false)

  const sections = [
    { key: 'home', label: 'Home Page' },
    { key: 'services', label: 'Services Page' },
    { key: 'hello', label: 'HELLO Page' },
    { key: 'wish', label: '*Reverse Wish' },
    { key: 'contact', label: 'Contact Page' },
    { key: 'footer', label: 'Footer' },
  ]

  const fields = {
    home: [
      { key: 'nav_logo', label: 'Site Logo / Name' },
      { key: 'home_hero_eyebrow', label: 'Hero — Eyebrow Text' },
      { key: 'home_hero_title', label: 'Hero — Main Title', multiline: true },
      { key: 'home_hero_subtitle', label: 'Hero — Subtitle', multiline: true },
      { key: 'home_hero_cta_primary', label: 'Hero — Primary Button Text' },
      { key: 'home_hero_cta_secondary', label: 'Hero — Secondary Button Text' },
      { key: 'home_hero_image', label: 'Hero — Background Image URL', type: 'url' },
      { key: 'home_mission_label', label: 'Mission — Label' },
      { key: 'home_mission_title', label: 'Mission — Title', multiline: true },
      { key: 'home_mission_body', label: 'Mission — Body Text', multiline: true },
      { key: 'home_mission_quote', label: 'Mission — Pull Quote', multiline: true },
      { key: 'home_mission_image', label: 'Mission — Image URL', type: 'url' },
      { key: 'home_pillar1_title', label: 'Pillar 1 — Title' },
      { key: 'home_pillar1_body', label: 'Pillar 1 — Body', multiline: true },
      { key: 'home_pillar2_title', label: 'Pillar 2 — Title' },
      { key: 'home_pillar2_body', label: 'Pillar 2 — Body', multiline: true },
      { key: 'home_pillar3_title', label: 'Pillar 3 — Title' },
      { key: 'home_pillar3_body', label: 'Pillar 3 — Body', multiline: true },
      { key: 'home_trusted_orgs', label: 'Trusted Orgs (comma-separated)' },
    ],
    services: [
      { key: 'services_hero_title', label: 'Page Title', multiline: true },
      { key: 'services_hero_subtitle', label: 'Page Subtitle', multiline: true },
      { key: 'services_intro', label: 'Intro Paragraph', multiline: true },
      { key: 'services_session1_name', label: 'Session 1 — Name' },
      { key: 'services_session1_tree', label: 'Session 1 — Label' },
      { key: 'services_session1_body', label: 'Session 1 — Description', multiline: true },
      { key: 'services_session1_price', label: 'Session 1 — Price (CA$)', type: 'number' },
      { key: 'services_session2_name', label: 'Session 2 — Name' },
      { key: 'services_session2_tree', label: 'Session 2 — Label' },
      { key: 'services_session2_body', label: 'Session 2 — Description', multiline: true },
      { key: 'services_session2_price', label: 'Session 2 — Price (CA$)', type: 'number' },
      { key: 'services_session3_name', label: 'Session 3 — Name' },
      { key: 'services_session3_tree', label: 'Session 3 — Label' },
      { key: 'services_session3_body', label: 'Session 3 — Description', multiline: true },
      { key: 'services_session3_price', label: 'Session 3 — Price (CA$)', type: 'number' },
      { key: 'services_session4_name', label: 'Session 4 — Name' },
      { key: 'services_session4_tree', label: 'Session 4 — Label' },
      { key: 'services_session4_body', label: 'Session 4 — Description', multiline: true },
      { key: 'services_session4_price', label: 'Session 4 — Price (CA$)', type: 'number' },
      { key: 'retreat_wink_intro_price', label: 'Retreat — Intro Price (CA$)', type: 'number' },
      { key: 'retreat_group_2day_price', label: 'Retreat — Group 2-Day Price (CA$)', type: 'number' },
      { key: 'retreat_group_3day_price', label: 'Retreat — Group 3-Day Price (CA$)', type: 'number' },
      { key: 'retreat_private_2day_price', label: 'Retreat — Private 2-Day Price (CA$)', type: 'number' },
      { key: 'retreat_private_3day_price', label: 'Retreat — Private 3-Day Price (CA$)', type: 'number' },
      { key: 'cancel_policy_line1', label: 'Cancellation Line 1 (format: "X days → fee")' },
      { key: 'cancel_policy_line2', label: 'Cancellation Line 2' },
      { key: 'cancel_policy_line3', label: 'Cancellation Line 3' },
      { key: 'cancel_policy_line4', label: 'Cancellation Line 4' },
    ],
    hello: [
      { key: 'hello_hero_title', label: 'Hero Title' },
      { key: 'hello_hero_subtitle', label: 'Hero Subtitle', multiline: true },
      { key: 'hello_hero_image', label: 'Hero Image URL', type: 'url' },
      { key: 'hello_concept_label', label: 'Concept Label' },
      { key: 'hello_concept_title', label: 'Concept Title', multiline: true },
      { key: 'hello_concept_body', label: 'Concept Body', multiline: true },
      { key: 'hello_concept_quote', label: 'Pull Quote', multiline: true },
      { key: 'hello_workshop_body', label: 'Workshop Description', multiline: true },
    ],
    wish: [
      { key: 'wish_hero_title', label: 'Hero Title', multiline: true },
      { key: 'wish_hero_subtitle', label: 'Hero Subtitle', multiline: true },
      { key: 'wish_hero_image', label: 'Hero Image URL', type: 'url' },
      { key: 'wish_concept_label', label: 'Section Label' },
      { key: 'wish_concept_title', label: 'Section Title' },
      { key: 'wish_concept_body', label: 'Body Paragraph 1', multiline: true },
      { key: 'wish_concept_body2', label: 'Body Paragraph 2', multiline: true },
      { key: 'wish_stacey_quote', label: 'Stacey\'s Quote', multiline: true },
    ],
    contact: [
      { key: 'contact_hero_title', label: 'Hero Title' },
      { key: 'contact_hero_subtitle', label: 'Hero Subtitle', multiline: true },
      { key: 'contact_about_title', label: 'About Section Title' },
      { key: 'contact_about_body', label: 'About Body Text', multiline: true },
      { key: 'contact_about_image', label: 'About Image URL', type: 'url' },
      { key: 'contact_instagram', label: 'Instagram URL', type: 'url' },
      { key: 'contact_linkedin', label: 'LinkedIn URL', type: 'url' },
    ],
    footer: [
      { key: 'footer_copy', label: 'Footer Copyright Text', multiline: true },
    ],
  }

  function setDraft(key, value) {
    setLocalDrafts(prev => ({ ...prev, [key]: value }))
  }

  async function saveSection() {
    if (Object.keys(localDrafts).length === 0) return
    await saveFields(localDrafts)
    setLocalDrafts({})
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  const currentFields = fields[activeSection] || []

  return (
    <div className="tab-content">
      <div className="tab-header">
        <h1>Edit Content</h1>
        <p>Changes are saved to Supabase and reflect on the live site instantly. You can also click any text directly on the page.</p>
      </div>

      <div className="content-editor-layout">
        <div className="content-section-nav">
          {sections.map(s => (
            <button key={s.key}
              className={`section-nav-btn ${activeSection === s.key ? 'active' : ''}`}
              onClick={() => { setActiveSection(s.key); setLocalDrafts({}) }}>
              {s.label}
            </button>
          ))}
        </div>

        <div className="content-fields-panel">
          <div className="fields-header">
            <h3>{sections.find(s => s.key === activeSection)?.label}</h3>
            <button
              className={`btn-save-section ${saved ? 'saved' : ''}`}
              onClick={saveSection}
              disabled={saving || Object.keys(localDrafts).length === 0}
            >
              {saving ? 'Saving…' : saved ? '✓ Saved!' : `Save ${sections.find(s => s.key === activeSection)?.label}`}
            </button>
          </div>

          {currentFields.map(f => {
            const val = localDrafts[f.key] !== undefined ? localDrafts[f.key] : get(f.key)
            return (
              <div className="content-field-row" key={f.key}>
                <label className="content-field-label">{f.label}</label>
                {f.multiline ? (
                  <textarea
                    className="content-field-input"
                    value={val}
                    rows={3}
                    onChange={e => setDraft(f.key, e.target.value)}
                  />
                ) : (
                  <input
                    className="content-field-input"
                    type={f.type || 'text'}
                    value={val}
                    onChange={e => setDraft(f.key, e.target.value)}
                  />
                )}
                {(f.type === 'url' && val) && (
                  <img src={val} alt="preview" className="url-image-preview"
                    onError={e => e.target.style.display = 'none'} />
                )}
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// INQUIRIES TAB
// ─────────────────────────────────────────────────────────────────────────────
function InquiriesTab() {
  const [rows, setRows] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('all')

  useEffect(() => { load() }, [])

  async function load() {
    setLoading(true)
    try {
      const { data } = await supabase.from('inquiries').select('*').order('created_at', { ascending: false })
      setRows(data || [])
    } catch {}
    setLoading(false)
  }

  async function updateStatus(id, status) {
    await supabase.from('inquiries').update({ status }).eq('id', id)
    setRows(prev => prev.map(r => r.id === id ? { ...r, status } : r))
  }

  async function deleteRow(id) {
    if (!confirm('Delete this inquiry?')) return
    await supabase.from('inquiries').delete().eq('id', id)
    setRows(prev => prev.filter(r => r.id !== id))
  }

  const filtered = filter === 'all' ? rows : rows.filter(r => r.status === filter)

  return (
    <div className="tab-content">
      <div className="tab-header">
        <h1>Inquiries</h1>
        <p>Contact form submissions from the website.</p>
      </div>
      <div className="filter-row">
        {['all', 'new', 'replied', 'booked'].map(f => (
          <button key={f} className={`filter-btn ${filter === f ? 'active' : ''}`} onClick={() => setFilter(f)}>
            {f.charAt(0).toUpperCase() + f.slice(1)}
            {f === 'all' && ` (${rows.length})`}
            {f !== 'all' && ` (${rows.filter(r => r.status === f).length})`}
          </button>
        ))}
        <button className="filter-btn refresh-btn" onClick={load}>↻ Refresh</button>
      </div>
      {loading ? <p className="loading-msg">Loading…</p> : (
        <div className="inquiries-list">
          {filtered.length === 0 ? <p className="empty-msg">No inquiries found.</p> : filtered.map(r => (
            <div className="inquiry-card" key={r.id}>
              <div className="inquiry-card-top">
                <div>
                  <strong>{r.name}</strong>
                  <a href={`mailto:${r.email}`} className="inquiry-email">{r.email}</a>
                </div>
                <div className="inquiry-card-right">
                  <StatusBadge status={r.status} />
                  <span className="inquiry-date">{new Date(r.created_at).toLocaleDateString('en-CA')}</span>
                </div>
              </div>
              {r.service && <p className="inquiry-service">Service: <strong>{r.service}</strong></p>}
              <p className="inquiry-message">{r.message}</p>
              <div className="inquiry-actions">
                <a href={`mailto:${r.email}?subject=Re: Your inquiry to Winkchronicity`}
                  className="btn-admin-sm">✉ Reply</a>
                <button className="btn-admin-sm" onClick={() => updateStatus(r.id, 'replied')}>Mark Replied</button>
                <button className="btn-admin-sm" onClick={() => updateStatus(r.id, 'booked')}>Mark Booked</button>
                <button className="btn-danger-sm" onClick={() => deleteRow(r.id)}>Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// BOOKINGS TAB
// ─────────────────────────────────────────────────────────────────────────────
function BookingsTab() {
  const [rows, setRows] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => { load() }, [])

  async function load() {
    setLoading(true)
    try {
      const { data } = await supabase.from('bookings').select('*').order('created_at', { ascending: false })
      setRows(data || [])
    } catch {}
    setLoading(false)
  }

  async function updateStatus(id, status) {
    await supabase.from('bookings').update({ status }).eq('id', id)
    setRows(prev => prev.map(r => r.id === id ? { ...r, status } : r))
  }

  return (
    <div className="tab-content">
      <div className="tab-header">
        <h1>Bookings</h1>
        <p>Stripe-confirmed bookings appear here automatically.</p>
      </div>
      {loading ? <p className="loading-msg">Loading…</p> : (
        <AdminTable
          cols={['Client', 'Service', 'Amount', 'Date', 'Status', 'Actions']}
          rows={rows.map(r => [
            <div><strong>{r.customer_name}</strong><br /><small>{r.customer_email}</small></div>,
            r.service,
            `CA$${(r.amount || 0).toLocaleString()}`,
            new Date(r.created_at).toLocaleDateString('en-CA'),
            <StatusBadge status={r.status} />,
            <div>
              <button className="btn-admin-sm" onClick={() => updateStatus(r.id, 'confirmed')}>Confirm</button>
              <button className="btn-admin-sm" onClick={() => updateStatus(r.id, 'completed')}>Complete</button>
            </div>
          ])}
          empty="No bookings yet. They'll appear here after Stripe checkout is completed."
        />
      )}
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// TESTIMONIALS TAB
// ─────────────────────────────────────────────────────────────────────────────
function TestimonialsTab() {
  const [rows, setRows] = useState([])
  const [form, setForm] = useState({ name: '', role: '', quote: '' })
  const [editing, setEditing] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => { load() }, [])

  async function load() {
    setLoading(true)
    try {
      const { data } = await supabase.from('testimonials').select('*').order('sort_order', { ascending: true })
      setRows(data || [])
    } catch {}
    setLoading(false)
  }

  async function save() {
    if (!form.name || !form.quote) return
    if (editing) {
      await supabase.from('testimonials').update({ ...form }).eq('id', editing)
      setRows(prev => prev.map(r => r.id === editing ? { ...r, ...form } : r))
      setEditing(null)
    } else {
      const { data } = await supabase.from('testimonials').insert([{ ...form, visible: true, sort_order: rows.length }]).select()
      if (data) setRows(prev => [...prev, data[0]])
    }
    setForm({ name: '', role: '', quote: '' })
  }

  async function toggleVisible(id, visible) {
    await supabase.from('testimonials').update({ visible }).eq('id', id)
    setRows(prev => prev.map(r => r.id === id ? { ...r, visible } : r))
  }

  async function deleteRow(id) {
    if (!confirm('Delete this testimonial?')) return
    await supabase.from('testimonials').delete().eq('id', id)
    setRows(prev => prev.filter(r => r.id !== id))
  }

  function startEdit(r) {
    setEditing(r.id)
    setForm({ name: r.name, role: r.role || '', quote: r.quote })
  }

  return (
    <div className="tab-content">
      <div className="tab-header">
        <h1>Testimonials</h1>
        <p>Manage what appears in the Contact page testimonials section.</p>
      </div>

      <div className="testimonial-form-card">
        <h3>{editing ? 'Edit Testimonial' : 'Add New Testimonial'}</h3>
        <div className="form-row-2">
          <div className="admin-field">
            <label>Name</label>
            <input value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} placeholder="Full name" />
          </div>
          <div className="admin-field">
            <label>Title / Role</label>
            <input value={form.role} onChange={e => setForm(f => ({ ...f, role: e.target.value }))} placeholder="Executive Director, VBIS" />
          </div>
        </div>
        <div className="admin-field">
          <label>Quote</label>
          <textarea value={form.quote} onChange={e => setForm(f => ({ ...f, quote: e.target.value }))} rows={3} placeholder="Their testimonial…" />
        </div>
        <div style={{ display: 'flex', gap: '0.8rem' }}>
          <button className="btn-admin-action" onClick={save}>{editing ? 'Update' : 'Add Testimonial'}</button>
          {editing && <button className="btn-cancel-action" onClick={() => { setEditing(null); setForm({ name: '', role: '', quote: '' }) }}>Cancel</button>}
        </div>
      </div>

      {loading ? <p className="loading-msg">Loading…</p> : (
        <div className="testimonials-list">
          {rows.map(r => (
            <div className={`testimonial-admin-card ${!r.visible ? 'hidden-card' : ''}`} key={r.id}>
              <div className="testimonial-admin-top">
                <div>
                  <strong>{r.name}</strong>
                  {r.role && <span className="testimonial-role"> — {r.role}</span>}
                </div>
                <div className="testimonial-admin-actions">
                  <button className={`visibility-btn ${r.visible ? 'visible' : ''}`}
                    onClick={() => toggleVisible(r.id, !r.visible)}>
                    {r.visible ? '👁 Visible' : '🚫 Hidden'}
                  </button>
                  <button className="btn-admin-sm" onClick={() => startEdit(r)}>Edit</button>
                  <button className="btn-danger-sm" onClick={() => deleteRow(r.id)}>Delete</button>
                </div>
              </div>
              <p className="testimonial-preview">"{r.quote}"</p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// STRIPE SETUP TAB
// ─────────────────────────────────────────────────────────────────────────────
function StripeTab() {
  const { get, saveFields, saving } = useContent()
  const [drafts, setDrafts] = useState({})
  const [saved, setSaved] = useState(false)

  const priceFields = [
    { key: 'services_session1_stripe_price_id', label: 'Cedar Session — Stripe Price ID' },
    { key: 'services_session2_stripe_price_id', label: 'Douglas Session — Stripe Price ID' },
    { key: 'services_session3_stripe_price_id', label: 'Maple Session — Stripe Price ID' },
    { key: 'services_session4_stripe_price_id', label: 'Out in the Wild — Stripe Price ID' },
    { key: 'retreat_wink_intro_stripe_price_id', label: 'Wink Retreat Intro — Stripe Price ID' },
    { key: 'retreat_group_2day_stripe_price_id', label: 'Group 2-Day Retreat — Stripe Price ID' },
    { key: 'retreat_group_3day_stripe_price_id', label: 'Group 3-Day Retreat — Stripe Price ID' },
    { key: 'retreat_private_2day_stripe_price_id', label: 'Private 2-Day Retreat — Stripe Price ID' },
    { key: 'retreat_private_3day_stripe_price_id', label: 'Private 3-Day Retreat — Stripe Price ID' },
  ]

  async function savePrices() {
    await saveFields(drafts)
    setDrafts({})
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  return (
    <div className="tab-content">
      <div className="tab-header">
        <h1>Stripe Setup</h1>
        <p>Connect each service to its Stripe Price ID so the Book Now buttons work.</p>
      </div>

      <div className="stripe-instructions">
        <h3>How to set up Stripe payments</h3>
        <ol>
          <li>Go to <a href="https://dashboard.stripe.com/products" target="_blank" rel="noreferrer">dashboard.stripe.com/products</a></li>
          <li>Create a product for each service (e.g. "Cedar Dream Coaching Session")</li>
          <li>Set the price in CAD</li>
          <li>Copy the <strong>Price ID</strong> (starts with <code>price_…</code>)</li>
          <li>Paste it in the corresponding field below</li>
          <li>Deploy the Supabase Edge Function from <code>/supabase/functions/create-checkout/index.ts</code></li>
          <li>Set <code>STRIPE_SECRET_KEY</code> in your Supabase project secrets</li>
        </ol>
        <p className="stripe-note">Your Stripe publishable key goes in <code>.env</code> as <code>VITE_STRIPE_PUBLISHABLE_KEY</code>.</p>
      </div>

      {priceFields.map(f => (
        <div className="content-field-row" key={f.key}>
          <label className="content-field-label">{f.label}</label>
          <input
            className="content-field-input mono"
            type="text"
            value={drafts[f.key] !== undefined ? drafts[f.key] : get(f.key)}
            onChange={e => setDrafts(prev => ({ ...prev, [f.key]: e.target.value }))}
            placeholder="price_1ABC…"
          />
        </div>
      ))}

      <button
        className={`btn-save-section ${saved ? 'saved' : ''}`}
        onClick={savePrices}
        disabled={saving || Object.keys(drafts).length === 0}
        style={{ marginTop: '2rem' }}
      >
        {saving ? 'Saving…' : saved ? '✓ Saved!' : 'Save Price IDs'}
      </button>
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// SETTINGS TAB
// ─────────────────────────────────────────────────────────────────────────────
function SettingsTab({ logout }) {
  const [newPassword, setNewPassword] = useState('')
  const [pwMsg, setPwMsg] = useState('')

  async function updatePassword(e) {
    e.preventDefault()
    try {
      const { error } = await supabase.auth.updateUser({ password: newPassword })
      if (error) throw error
      setPwMsg('Password updated successfully.')
      setNewPassword('')
    } catch (err) {
      setPwMsg('Error: ' + err.message)
    }
  }

  return (
    <div className="tab-content">
      <div className="tab-header">
        <h1>Settings</h1>
      </div>

      <div className="settings-section">
        <h3>Change Password</h3>
        <form onSubmit={updatePassword} style={{ maxWidth: 400 }}>
          <div className="admin-field">
            <label>New Password</label>
            <input type="password" value={newPassword}
              onChange={e => setNewPassword(e.target.value)}
              placeholder="Min 8 characters" minLength={8} required />
          </div>
          {pwMsg && <p className={`settings-msg ${pwMsg.startsWith('Error') ? 'error' : 'success'}`}>{pwMsg}</p>}
          <button type="submit" className="btn-admin-action">Update Password</button>
        </form>
      </div>

      <div className="settings-section">
        <h3>Environment Variables Reference</h3>
        <div className="env-reference">
          {[
            ['VITE_SUPABASE_URL', 'Your Supabase project URL'],
            ['VITE_SUPABASE_ANON_KEY', 'Your Supabase anon/public key'],
            ['VITE_STRIPE_PUBLISHABLE_KEY', 'Stripe publishable key (pk_live_… or pk_test_…)'],
          ].map(([k, v]) => (
            <div key={k} className="env-row">
              <code>{k}</code>
              <span>{v}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="settings-section">
        <h3>Danger Zone</h3>
        <button className="btn-logout-full" onClick={logout}>Sign Out of Admin</button>
      </div>
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// SHARED COMPONENTS
// ─────────────────────────────────────────────────────────────────────────────
function AdminTable({ cols, rows, empty }) {
  if (rows.length === 0) return <p className="empty-msg">{empty}</p>
  return (
    <div className="admin-table-wrap">
      <table className="admin-table">
        <thead><tr>{cols.map(c => <th key={c}>{c}</th>)}</tr></thead>
        <tbody>{rows.map((row, i) => (
          <tr key={i}>{row.map((cell, j) => <td key={j}>{cell}</td>)}</tr>
        ))}</tbody>
      </table>
    </div>
  )
}

function StatusBadge({ status }) {
  const map = {
    new: 'badge-orange',
    replied: 'badge-green',
    booked: 'badge-blue',
    confirmed: 'badge-blue',
    completed: 'badge-green',
    pending: 'badge-orange',
    cancelled: 'badge-gray',
  }
  return <span className={`badge ${map[status] || 'badge-gray'}`}>{status}</span>
}
