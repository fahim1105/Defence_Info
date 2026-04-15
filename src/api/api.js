const BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

const getToken = () => localStorage.getItem('admin_token')

const headers = (auth = false) => ({
  'Content-Type': 'application/json',
  ...(auth && { Authorization: `Bearer ${getToken()}` }),
})

// ── Auth ──
export const loginAdmin = (username, password) =>
  fetch(`${BASE}/auth/login`, {
    method: 'POST',
    headers: headers(),
    body: JSON.stringify({ username, password }),
  }).then((r) => r.json())

// ── Forces ──
export const fetchForces = () =>
  fetch(`${BASE}/forces`).then((r) => r.json())

export const fetchForce = (slug) =>
  fetch(`${BASE}/forces/${slug}`).then((r) => r.json())

export const updateForceAPI = (slug, data) =>
  fetch(`${BASE}/forces/${slug}`, {
    method: 'PUT',
    headers: headers(true),
    body: JSON.stringify(data),
  }).then((r) => r.json())

// ── Home Settings ──
export const fetchHomeSettings = () =>
  fetch(`${BASE}/home`).then((r) => r.json())

export const updateHomeSettings = (data) =>
  fetch(`${BASE}/home`, {
    method: 'PUT',
    headers: headers(true),
    body: JSON.stringify(data),
  }).then((r) => r.json())
