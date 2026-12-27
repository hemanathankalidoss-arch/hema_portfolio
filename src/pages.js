// Every page of the site. vite.config.js turns this list into real HTML files, one folder per page.
import { projects } from './data.js'

const who = 'Hemanathan K'

// the site's main address, with a slash at the end: used for Google and for the picture shown when a link is shared
export const site = 'https://hemanathan.pages.dev/'

// the colour each page opens in, shown before the styles load
export const looks = { orange: '#fe390c', cream: '#fff2e2' }

// the five pages in the menu, in timeline order. `look` is the colour the page opens in.
export const nav = [
  { id: 'home', path: '', label: 'Home', look: 'orange', title: `${who}, video editor`, text: 'Hemanathan K is a senior video editor and production team lead in Chennai, with 6+ years in television and digital post-production at Sun Network, IBC Tamil and Tribixs Media.' },
  { id: 'work', path: 'work/', label: 'Work', look: 'cream', title: `Work | ${who}, video editor`, text: 'Film audio launches, award shows, news, motion graphics and photography by Hemanathan K, a video editor in Chennai.' },
  { id: 'about', path: 'about/', label: 'About', look: 'cream', title: `About | ${who}, video editor`, text: 'Six years in edit rooms, from classroom animation to live film events. How Hemanathan K takes a project from rough cut to final master.' },
  { id: 'career', path: 'career/', label: 'Career', look: 'cream', title: `Career | ${who}, video editor`, text: 'Career history, toolkit, education and awards of Hemanathan K: Tribixs Media, Sun Network, IBC Tamil, Madhimugam TV and LMES Academy.' },
  { id: 'contact', path: 'contact/', label: 'Contact', look: 'orange', title: `Contact | ${who}, video editor`, text: 'Email, phone, LinkedIn and Behance for Hemanathan K, video editor in Chennai, Tamil Nadu.' },
]

export const pages = [
  ...nav,
  ...projects.map((p) => ({ id: 'project', slug: p.slug, path: `work/${p.slug}/`, look: 'cream', title: `${p.title}, ${p.sub[0].toLowerCase() + p.sub.slice(1)} | ${who}`, text: p.text })),
]
