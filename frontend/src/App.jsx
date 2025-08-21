import React, { useEffect, useMemo, useState } from 'react'
import { fetchTree } from './api.js'
import Tree from './components/Tree.jsx'
import SearchBox from './components/SearchBox.jsx'

export default function App() {
  const [tree, setTree] = useState(null)
  const [query, setQuery] = useState('')

  useEffect(() => {
    fetchTree().then(setTree).catch(console.error)
  }, [])

  const filtered = useMemo(() => {
    if (!tree || !query) return tree
    const q = query.toLowerCase()
    const matches = (n) => (n.title?.toLowerCase().includes(q) || n.url?.toLowerCase().includes(q))
    const filterNode = (n) => {
      const kids = (n.children || []).map(filterNode).filter(Boolean)
      if (matches(n) || kids.length) return { ...n, children: kids }
      return null
    }
    return filterNode(tree)
  }, [tree, query])

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="card">
          <h2 style={{marginTop:0}}>OSINT Explorer</h2>
          <p style={{marginTop:8, color:'var(--muted)'}}>A searchable, collapsible directory of open-source intelligence links.</p>
          <SearchBox value={query} onChange={setQuery} />
          <div style={{marginTop:12}}>
            <span className="badge">(T) local tool</span>
            <span className="badge">(D) dork</span>
            <span className="badge">(R) register</span>
            <span className="badge">(M) manual edit</span>
          </div>
        </div>
        <div className="footer">Not affiliated with osintframework.com. Data is sample only.</div>
      </aside>
      <main className="content">
        <div className="card">
          {!filtered ? <p>Loading…</p> : <Tree node={filtered} />}
        </div>
      </main>
    </div>
  )
}