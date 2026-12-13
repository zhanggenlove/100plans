import type { LocalizedString } from '@/types/product'

export interface ProductPolicy {
  privacy: LocalizedString
  terms: LocalizedString
}

const loaders: Record<string, () => Promise<ProductPolicy>> = {
  'solux-pass': async () => (await import('./policies/solux-pass')).soluxPassPolicy,
  chanfei: async () => (await import('./policies/chanfei')).chanfeiPolicy,
  'coin-focus': async () => (await import('./policies/coin-focus')).coinFocusPolicy,
  moocat: async () => (await import('./policies/moocat')).moocatPolicy,
  'quick-keyboard': async () => (await import('./policies/quick-keyboard')).quickKeyboardPolicy,
  'clipkey': async () => (await import('./policies/clipkey')).clipkeyPolicy,
  'opus-scanner': async () => (await import('./policies/opus-scanner')).opusScannerPolicy,
  zzzappy: async () => (await import('./policies/zzzappy')).zzzappyPolicy,
  'music-switch': async () => (await import('./policies/music-switch')).musicSwitchPolicy,
  sakurago: async () => (await import('./policies/sakurago')).sakuragoPolicy,
  'unzipgo-pro': async () => (await import('./policies/unzipgo-pro')).unzipgoProPolicy,
  'ichigo-notes': async () => (await import('./policies/ichigo-notes')).ichigoNotesPolicy,
  'blechat': async () => (await import('./policies/blechat')).blechatPolicy,
  'soonie-days': async () => (await import('./policies/soonie-days')).soonieDaysPolicy,
  'invoice-opus': async () => (await import('./policies/invoice-opus')).invoiceOpusPolicy,
  'seamroll': async () => (await import('./policies/seamroll')).seamrollPolicy,
}

export function hasPolicy(slug: string): boolean {
  return Object.hasOwn(loaders, slug)
}

export async function loadPolicy(slug: string): Promise<ProductPolicy | null> {
  return hasPolicy(slug) ? loaders[slug]() : null
}
