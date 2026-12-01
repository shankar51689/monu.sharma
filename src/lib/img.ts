import meta from '@/data/imageMeta.json'

type Meta = Record<string, { src: string; light: boolean; w?: number; h?: number }>

/** Height / width of an image (defaults to a typical phone screen). */
export const ratio = (src: string) => {
  const e = (meta as Meta)[src]
  return e?.w && e?.h ? e.h / e.w : 2.1
}

/** True for tall, phone-shaped screenshots; false for logos, splash art and landscape shots. */
export const isPhoneShot = (src: string) => ratio(src) >= 1.7
const m = meta as Meta

/** Optimized WebP path for an image in /public/projects (falls back to the original). */
export const opt = (src: string) => m[src]?.src ?? src

/** True when a logo is mostly white and needs a dark tile behind it. */
export const isLightLogo = (src: string) => m[src]?.light ?? false

/** Tile classes for a logo so it is always visible. */
export const logoTile = (src: string) => (isLightLogo(src) ? 'bg-[#142033] border-[#142033]' : 'bg-white border-line')
