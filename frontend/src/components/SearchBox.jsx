import React from 'react'

export default function SearchBox({ value, onChange }) {
  return (
    <input
      type="search"
      placeholder="Search titles or URLs…"
      value={value}
      onChange={e => onChange(e.target.value)}
      aria-label="Search"
    />
  )
}