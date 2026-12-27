# Hemanathan K, portfolio

React + Vite, GSAP (ScrollTrigger, SplitText), Framer Motion, Lenis, React Three Fiber.

    npm install
    npm run dev       # local
    npm run build     # static site in /dist, upload to any host

Needs Node 20.19+ or 22.12+.

## Pages
| Page | Address |
| --- | --- |
| Home | `/` |
| Work | `/work/` |
| Each project | `/work/<slug>/` |
| About | `/about/` |
| Career | `/career/` |
| Contact | `/contact/` |

- The build writes a real HTML file for every page, each with its own title and description. The list is in `src/pages.js`, and `vite.config.js` turns it into files.
- A project added to `src/data.js` gets its own page on the next build.
- Links inside the site go through `to()` in `src/lib/site.js`, so the site also works in a subfolder.
- Open the built site through a web server (`npm run preview`). Double-clicking `dist/index.html` will not work.

## Publish
- The main address is https://hemanathan.pages.dev/ (Cloudflare Pages). Every upload to the `main` branch on GitHub publishes it again.
- The same upload also publishes a copy at https://hemanathankalidoss-arch.github.io/hema_portfolio/ (see `.github/workflows/publish.yml`).
- The GitHub copy needs a public repository with Settings, Pages, Source set to "GitHub Actions". While the repository is private, publishing is skipped.
- To publish the GitHub copy again without a change: Actions, "Publish website", "Run workflow".
- Cloudflare settings: project `hemanathan`, preset "React (Vite)", build command `npm run build`, output folder `dist`.
- Mistyped addresses show `public/404.html`.
- `public/google66bafbebf01313ad.txt` and `public/_redirects` prove to Google Search Console that the site is yours. Keep both.
- The picture shown when the link is shared is `public/share.jpg` (1200 x 630).
- If the site moves to another address, change `site` in `src/pages.js`. The build uses it for the sharing picture, for the main address of each page, and for `sitemap.xml` and `robots.txt`, which search engines read.

## Change content
Projects, jobs, skills and contact details are in `src/data.js`. Page titles and descriptions are in `src/pages.js`. Headings are in the page components in `src/components/`.

## Colours and corners
- Colours are at the top of `src/styles.css`: `--orange`, `--yellow`, `--cream`, `--ink` (black), `--green` and `--deep` (dark red, for small text on cream).
- Each section picks its background with `data-look`: `orange`, `cream`, `yellow` or `black`. The colour a page opens in is set in `src/pages.js`.
- The drawn scenes have their own copy of the colours at the top of `src/lib/scenes.js`.
- Use cream on orange for large or bold text only. Small text on orange should be black.
- Corner sizes are `--r-xs` to `--r-lg` and `--r-pill`, also at the top of `src/styles.css`.

## Add real footage
1. Put files in `public/work/`.
2. In `src/data.js`:
   - showreel: `export const REEL = './work/reel.mp4'`. While it is empty, the reel plays the YouTube videos listed in `picks`, without sound, with their pictures in between. The timing is at the top of `src/components/Reel.jsx`.
   - project: add `cover: './work/siima.jpg'` and `preview: './work/siima.mp4'` (short, muted, under about 3 MB)

Projects without a cover use a scene drawn in code (`src/lib/scenes.js`).
The 3D film strip in the hero shows the channel logos instead (see below).

## Photo on the home page
The photo inside the film loop is `person.cutout` in `src/data.js` (`public/work/hemanathan-cutout.webp`). To change it, use a head and shoulders photo with a transparent background, cropped the same way: 1090 x 1170, hair near the top edge, shoulder running off the right edge. The yellow arch is drawn in `Portrait` in `src/components/FilmStrip3D.jsx`. The About page uses `person.photo`.

## Channel logos on the film
The film frames show `channels` in `src/data.js`, in that order; the first one is in front when the page opens. Each logo is a 748 x 320 picture in `public/work/channels`. To change one, save a picture of that size there and edit the list. The film is sized for five logos; with more or fewer they look squeezed or stretched, unless `cw` in `filmTextures` (`src/components/FilmStrip3D.jsx`) and the picture width are changed to match.

## YouTube videos
All in `src/data.js`:
1. Add a line to `videos`: the 11-character id from the link, then title, channel, year and length in seconds. The picture comes from YouTube by itself.
2. Put the id in a project's `videos` to show it on that project's page (a video in `picks` must also belong to a project).
3. `picks` is the Videos section on the Work page, `newsPicks` the news section on the home page. The first video is large; 5, 9, 13 or 17 videos fill the rows exactly.

To use a video's picture as a project's cover instead of the drawing, add `coverVideo: '<video id>'` to the project. The id must also be in the project's `videos`. The project's page then opens with that video.

To use a film poster instead, put the picture in `public/work/posters/` and add `poster: './work/posters/<file>'` to the project. Wide 16:9 pictures of 1280 x 720 or more look best; they are always shown whole.

## Photos
`photos` in `src/data.js` lists the photos on each photography page, under the project's `slug`. To add one, right-click it on Behance, copy its address, and add a line with the last two parts of the address and a few words on what it shows. For a photo that is not 3:2, add its width divided by its height. `total` in the project is the number of photos in the full Behance gallery, for the button under the photos.

To use one of these photos as a project's picture, add `cover: photo('<last two parts>')`, or `poster:` instead of `cover:` when it must never be cropped.

## Highlight video
Set `highlight.id` in `src/data.js` to the YouTube id. Swap `public/work/highlight.jpg` for the original thumbnail file for a sharper poster.

## Motion
- Shared setup, easing and the reduced-motion check: `src/lib/motion.js`
- With `prefers-reduced-motion`, there is no loader, smooth scrolling, pinning or looping animation.
- The 3D code loads after first paint and stops when the hero is off screen. Canvases only draw while visible.
