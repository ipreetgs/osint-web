export async function fetchTree() {
  const res = await fetch('/api/tree');
  if (!res.ok) throw new Error('Failed to fetch tree');
  return res.json();
}