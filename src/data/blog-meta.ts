import type { BlogPost } from '../types/blog'
import { products } from './products'

/** The first tagged app supplies the artwork for the list and link preview. */
export function postProducts(post: BlogPost) {
  return post.tags.map(tag => products.find(app => app.slug === tag)).filter(app => app !== undefined)
}

/** Prefer line breaks after punctuation, except where that would orphan a short phrase. */
export function titleParts(title: string) {
  const parts = title.split(/(?<=[，、。！？：])(?=.)/u)
  return parts.length <= 3 && parts.every(part => part.trim().length >= 5) ? parts : [title]
}
