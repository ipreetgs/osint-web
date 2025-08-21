import { Router } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const router = Router();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dataPath = path.join(__dirname, '..', 'data', 'osint.json');

// GET full tree
router.get('/', (req, res) => {
  const data = JSON.parse(fs.readFileSync(dataPath, 'utf8'));
  res.json(data);
});

// Basic admin endpoints (optional). In a real app, protect with auth.
router.post('/node', (req, res) => {
  const { parentId, node } = req.body;
  if (!node || !node.id || !node.title) return res.status(400).json({ message: 'node.id and node.title required' });
  const data = JSON.parse(fs.readFileSync(dataPath, 'utf8'));
  const findAndInsert = (n) => {
    if (n.id === parentId) {
      n.children = n.children || [];
      n.children.push(node);
      return true;
    }
    return (n.children || []).some(findAndInsert);
  };
  if (!findAndInsert(data)) return res.status(404).json({ message: 'parentId not found' });
  fs.writeFileSync(dataPath, JSON.stringify(data, null, 2));
  res.status(201).json(node);
});

router.put('/node/:id', (req, res) => {
  const { id } = req.params;
  const patch = req.body || {};
  const data = JSON.parse(fs.readFileSync(dataPath, 'utf8'));
  let updated = null;
  const walk = (n) => {
    if (n.id === id) {
      Object.assign(n, patch);
      updated = n;
      return;
    }
    (n.children || []).forEach(walk);
  };
  walk(data);
  if (!updated) return res.status(404).json({ message: 'node not found' });
  fs.writeFileSync(dataPath, JSON.stringify(data, null, 2));
  res.json(updated);
});

router.delete('/node/:id', (req, res) => {
  const { id } = req.params;
  const data = JSON.parse(fs.readFileSync(dataPath, 'utf8'));
  let removed = null;
  const removeFrom = (arr) => {
    const idx = arr.findIndex(x => x.id === id);
    if (idx >= 0) {
      removed = arr.splice(idx, 1)[0];
      return true;
    }
    return arr.some(x => removeFrom(x.children || []));
  };
  if (data.id === id) return res.status(400).json({ message: 'cannot delete root' });
  if (!removeFrom(data.children || [])) return res.status(404).json({ message: 'node not found' });
  fs.writeFileSync(dataPath, JSON.stringify(data, null, 2));
  res.json({ removed });
});

export default router;