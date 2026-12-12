import type { BlogPost } from '../types/blog'
import blechat from './posts/blechat'
import clipkey from './posts/clipkey'
import coinFocus from './posts/coin-focus-story'
import ichigoNotes from './posts/ichigo-notes'
import invoiceOpus from './posts/invoice-opus'
import launch from './posts/hello-world'
import musicSwitch from './posts/music-switch'
import opusScanner from './posts/opus-scanner'
import sakurago from './posts/sakurago'
import seamroll from './posts/seamroll'
import soonieDays from './posts/soonie-days'
import unzipgo from './posts/unzipgo-pro'
import whatsrate from './posts/whatsrate'
import zzzappy from './posts/building-zzzappy'

// Keep a stable reading order across languages and back/forward navigation.
export const blogPosts: BlogPost[] = [
  ichigoNotes,
  musicSwitch,
  seamroll,
  zzzappy,
  whatsrate,
  opusScanner,
  soonieDays,
  sakurago,
  unzipgo,
  coinFocus,
  blechat,
  clipkey,
  launch,
  invoiceOpus,
]
