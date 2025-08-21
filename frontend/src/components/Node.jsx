import React, { useState } from 'react'

const Tag = ({ label }) => <span className="tag">{label}</span>

export default function Node({ node, level }) {
  const [open, setOpen] = useState(level < 1)
  const hasChildren = (node.children || []).length > 0
  const toggle = () => setOpen(x => !x)
  const pad = 8 + level * 12

  return (
    <li>
      <div className="node" style={{ paddingLeft: pad }}>
        {hasChildren ? (
          <button className="toggle" aria-label={open ? 'Collapse' : 'Expand'} onClick={toggle}>
            {open ? '▾' : '▸'}
          </button>
        ) : (
          <span style={{ display: 'inline-block', width: 22 }}></span>
        )}
        {node.url ? (
          <a href={node.url} target="_blank" rel="noreferrer">{node.title}</a>
        ) : (
          <strong>{node.title}</strong>
        )}
        <div style={{ marginLeft: 'auto' }}>
          {(node.tags || []).map(t => <Tag key={t} label={t} />)}
        </div>
      </div>
      {hasChildren && open && (
        <ul className="tree">
          {node.children.map(child => (
            <Node key={child.id} node={child} level={level + 1} />
          ))}
        </ul>
      )}
    </li>
  )
}