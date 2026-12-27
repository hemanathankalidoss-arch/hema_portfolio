// Which page this is, and links that work from any folder depth. The values are written into <html> by vite.config.js.
const d = document.documentElement.dataset
const ROOT = d.root || './'

export const page = d.page || 'home'
export const slug = d.slug || ''
/** Link to a page or a file in /public, given its path from the site root. Full web addresses pass through. */
export const to = (path) => (/^([a-z]+:)?\/\//i.test(path) ? path : ROOT + path.replace(/^\.?\//, ''))
