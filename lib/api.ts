// API client utilities
const API_BASE = '/api'
const FETCH_TIMEOUT = 3000 // 3 seconds timeout

async function fetchWithTimeout(url: string, options: RequestInit = {}, timeout = FETCH_TIMEOUT) {
  const controller = new AbortController()
  const timeoutId = setTimeout(() => controller.abort(), timeout)
  
  try {
    const response = await fetch(url, {
      ...options,
      signal: controller.signal,
    })
    clearTimeout(timeoutId)
    return response
  } catch (error: any) {
    clearTimeout(timeoutId)
    if (error.name === 'AbortError') {
      throw new Error('Request timeout - API took too long to respond')
    }
    throw error
  }
}

export async function fetchGoals() {
  try {
    const res = await fetchWithTimeout(`${API_BASE}/goals`)
    const data = await res.json()
    if (!data.success) throw new Error(data.error)
    return data.data
  } catch (error: any) {
    // Return empty array on timeout/failure (will use localStorage)
    if (error.message?.includes('timeout') || error.message?.includes('Failed to fetch')) {
      return []
    }
    throw error
  }
}

export async function createGoal(goal: { title: string; progress?: number; streak?: number; target?: number }) {
  const res = await fetchWithTimeout(`${API_BASE}/goals`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(goal),
  })
  const data = await res.json()
  if (!data.success) throw new Error(data.error)
  return data.data
}

export async function updateGoal(id: string, updates: any) {
  const res = await fetchWithTimeout(`${API_BASE}/goals/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(updates),
  })
  const data = await res.json()
  if (!data.success) throw new Error(data.error)
  return data.data
}

export async function deleteGoal(id: string) {
  const res = await fetchWithTimeout(`${API_BASE}/goals/${id}`, {
    method: 'DELETE',
  })
  const data = await res.json()
  if (!data.success) throw new Error(data.error)
  return data.data
}

export async function fetchHabits() {
  try {
    const res = await fetchWithTimeout(`${API_BASE}/habits`)
    const data = await res.json()
    if (!data.success) throw new Error(data.error)
    return data.data
  } catch (error: any) {
    // Return empty array on timeout/failure (will use localStorage)
    if (error.message?.includes('timeout') || error.message?.includes('Failed to fetch')) {
      return []
    }
    throw error
  }
}

export async function createHabit(habit: { name: string }) {
  const res = await fetchWithTimeout(`${API_BASE}/habits`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(habit),
  })
  const data = await res.json()
  if (!data.success) throw new Error(data.error)
  return data.data
}

export async function updateHabit(id: string, updates: any) {
  const res = await fetchWithTimeout(`${API_BASE}/habits/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(updates),
  })
  const data = await res.json()
  if (!data.success) throw new Error(data.error)
  return data.data
}

export async function deleteHabit(id: string) {
  const res = await fetchWithTimeout(`${API_BASE}/habits/${id}`, {
    method: 'DELETE',
  })
  const data = await res.json()
  if (!data.success) throw new Error(data.error)
  return data.data
}

export async function toggleHabit(id: string) {
  const res = await fetchWithTimeout(`${API_BASE}/habits/toggle`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ id }),
  })
  const data = await res.json()
  if (!data.success) throw new Error(data.error)
  return data.data
}

