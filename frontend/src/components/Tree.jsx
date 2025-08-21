import React, { useState } from 'react'
import Node from './Node.jsx'

export default function Tree({ node }) {
  return (
    <ul className="tree">
      <Node node={node} level={0} />
    </ul>
  )
}