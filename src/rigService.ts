import { isPreset, type PresetId } from './catalog'

type SavedRig = { v: 1; presetId: PresetId; name: string; time: number }
const prefix = 'frameforge.rig.v1.'

export function readRig(id: PresetId): SavedRig | null {
  try {
    const item = JSON.parse(localStorage.getItem(prefix + id) || 'null')
    return item && item.v === 1 && item.presetId === id && typeof item.name === 'string'
      && item.name.trim().length > 0 && item.name.length <= 40 ? item : null
  } catch { return null }
}

export function saveRig(presetId: PresetId, name: string) {
  const record: SavedRig = { v: 1, presetId, name, time: Date.now() }
  localStorage.setItem(prefix + presetId, JSON.stringify(record))
}

async function request(body: Record<string, string>, signal?: AbortSignal) {
  const base = (import.meta.env.VITE_SUPABASE_URL || 'https://gqipghgyhpwljobwmovt.supabase.co').replace(/\/$/, '')
  const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY || 'sb_publishable_To-Ma7cTOMgdPJp-QorYNw_keHEDAqf'
  if (!base || !key) throw new Error('Cloud services are unavailable.')
  const response = await fetch(base + '/functions/v1/rig-lab', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', apikey: key },
    body: JSON.stringify(body),
    signal: signal || AbortSignal.timeout(25000)
  })
  if (!response.ok) throw new Error('Cloud service could not complete this request.')
  return response.json()
}

export async function shareRig(presetId: PresetId, name: string) {
  const result = await request({ action: 'share', presetId, name })
  if (typeof result.id !== 'string' || !result.id) throw new Error('Invalid share response')
  const link = new URL(window.location.href)
  link.search = ''
  link.searchParams.set('rig', result.id)
  link.hash = 'rig-lab'
  return link.href
}

export async function openRig(id: string, signal: AbortSignal) {
  const result = await request({ action: 'open', id }, signal)
  if (!isPreset(result.presetId) || typeof result.name !== 'string') throw new Error('Invalid shared build')
  return { presetId: result.presetId, name: result.name.slice(0, 40) }
}

export async function advise(question: string) {
  const result = await request({ action: 'advise', question })
  if (!isPreset(result.presetId) || typeof result.reason !== 'string') throw new Error('Invalid recommendation')
  return { presetId: result.presetId, reason: result.reason }
}
