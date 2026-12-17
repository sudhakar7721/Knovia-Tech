import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import SEO from '../components/SEO'
import { useAuth } from '../context/AuthContext'
import { api, ApiError } from '../lib/api'
import type { Enquiry } from '../types'

type Filter = '' | Enquiry['status']
const FILTERS: [Filter, string][] = [['', 'All'], ['new', 'New'], ['read', 'Read'], ['archived', 'Archived']]

export default function Admin() {
  const { user, loading } = useAuth()
  const [filter, setFilter] = useState<Filter>('')
  const [page, setPage] = useState(1)
  const [data, setData] = useState<{ enquiries: Enquiry[]; total: number; perPage: number } | null>(null)
  const [error, setError] = useState('')

  const load = useCallback(async () => {
    setError('')
    try { setData(await api(`/admin/enquiries?page=${page}${filter ? `&status=${filter}` : ''}`)) }
    catch (err) { setError(err instanceof ApiError ? err.message : 'Could not load enquiries.') }
  }, [filter, page])

  useEffect(() => { if (user?.role === 'admin') void load() }, [user, load])

  async function mark(id: number, status: Enquiry['status']) {
    try { await api(`/admin/enquiries/${id}`, { method: 'PATCH', body: { status } }); await load() }
    catch (err) { setError(err instanceof ApiError ? err.message : 'Could not update the enquiry.') }
  }

  const header = <SEO title="Enquiries" description="Manage website enquiries." path="/admin"/>
  if (loading) return <>{header}<section className="section-pad"><div className="container"><p>Loading…</p></div></section></>
  if (!user) return <>{header}<section className="section-pad"><div className="container"><h1>Please sign in</h1><p><Link to="/login">Go to the login page</Link> to view enquiries.</p></div></section></>
  if (user.role !== 'admin') return <>{header}<section className="section-pad"><div className="container"><h1>Not allowed</h1><p>This area is for Knovia Tech administrators.</p></div></section></>

  const pages = data ? Math.max(1, Math.ceil(data.total / data.perPage)) : 1
  return <>{header}<section className="section-pad"><div className="container">
    <span className="eyebrow">ADMIN</span><h1 style={{ margin: '14px 0 24px' }}>Website enquiries</h1>
    <div className="admin-toolbar" role="group" aria-label="Filter by status">
      {FILTERS.map(([value, label]) => <button key={label} className={filter === value ? 'is-active' : ''} onClick={() => { setFilter(value); setPage(1) }}>{label}</button>)}
      {data && <span>{data.total} total</span>}
    </div>
    {error && <p className="form-error" role="alert">{error}</p>}
    <div className="enquiry-list">
      {data?.enquiries.map(q => <article key={q.id} className={`enquiry ${q.status === 'new' ? 'is-new' : ''}`}>
        <header><h3>{q.subject}</h3><small>{q.created_at} · {q.status.toUpperCase()}</small></header>
        <small>{q.name} · <a href={`mailto:${q.email}`}>{q.email}</a></small>
        <p>{q.message}</p>
        <div className="enquiry-actions">
          {q.status !== 'read' && <button onClick={() => mark(q.id, 'read')}>Mark read</button>}
          {q.status !== 'archived' && <button onClick={() => mark(q.id, 'archived')}>Archive</button>}
          {q.status !== 'new' && <button onClick={() => mark(q.id, 'new')}>Mark new</button>}
        </div>
      </article>)}
      {data && data.enquiries.length === 0 && <p>No enquiries here yet.</p>}
    </div>
    {pages > 1 && <div className="admin-pager"><button className="button button-outline" disabled={page <= 1} onClick={() => setPage(page - 1)}>Previous</button><span>Page {page} of {pages}</span><button className="button button-outline" disabled={page >= pages} onClick={() => setPage(page + 1)}>Next</button></div>}
  </div></section></>
}
