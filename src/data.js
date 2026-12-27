// All site content lives here. Sources: resume PDF and behance.net/hemanathan98.
//
// To use real footage:
//   1. put files in /public/work  (e.g. siima.jpg, siima.mp4, reel.mp4)
//   2. set `cover` / `preview` on a project, or REEL below.
// Until then each project shows its own code-drawn scene (src/lib/scenes.js).

import { photo } from './lib/behance.js'

export const REEL = '' // e.g. './work/reel.mp4'

// The highlight video, shown right after the reel.
// Paste the 11-character YouTube id (the part after watch?v=) and it plays on the page.
export const highlight = {
  id: '',
  poster: './work/highlight.jpg',
  title: 'Diwali Crackers 2024',
  text: 'A Sun News special on the crackers 90’s kids grew up with, and what is new in the market.',
  search: 'https://www.youtube.com/results?search_query=Sun+News+Diwali+Crackers+2024+90%27s+Kids+Crackers+Chennai',
}

export const person = {
  photo: './work/hemanathan.jpg',
  cutout: './work/hemanathan-cutout.webp', // same photo without its background, stands inside the film loop on the home page
  name: 'Hemanathan K',
  email: 'hemanathankalidoss@gmail.com',
  phone: '+91 97919 20384',
  linkedin: 'https://www.linkedin.com/in/hemanathan-kalidoss-a6a2a61a3/',
  behance: 'https://www.behance.net/hemanathan98',
}

// Channels he has worked with. Their logos are the frames of the film on the home page, in this order.
export const channels = [
  { name: 'Puthiya Thalaimurai', logo: './work/channels/puthiya-thalaimurai.webp' },
  { name: 'Sun News', logo: './work/channels/sun-news.webp' },
  { name: 'Cineulagam', logo: './work/channels/cineulagam.webp' },
  { name: 'IBC Tamil', logo: './work/channels/ibc-tamil.webp' },
  { name: 'Madhimugam TV', logo: './work/channels/madhimugam.webp' },
]

const be = (id, slug) => `https://www.behance.net/gallery/${id}/${slug}`

export const projects = [
  {
    slug: 'jigarthanda-doublex', scene: 'doublex', title: 'Jigarthanda DoubleX', sub: 'Audio launch', cat: 'Film events', featured: true,
    coverVideo: 'lXoPdKjunB4', // this video's picture instead of the drawn scene
    text: 'Multicamera edit of the film’s audio launch, with motion graphics. Five videos.',
    credit: 'Stone Bench, Sun TV and Wave Media', tools: ['Premiere Pro', 'After Effects', 'Photoshop'],
    videos: ['kyW-jMeEPrA', 'lXoPdKjunB4', 'XHYRc3BWwac', '_xl1Y51A_Xg', 'xYS2Y71NJ7I'],
    url: be(190704519, 'Jigarthanda-DoubleX-Audio-Launch'),
  },
  {
    slug: 'captain-miller', scene: 'miller', title: 'Captain Miller', sub: 'Audio launch', cat: 'Film events', featured: true,
    coverVideo: 'c5Iy8Kor-8M', // this video's picture instead of the drawn scene
    text: 'Multicamera programme edit of the audio launch. Four videos.',
    credit: 'Sun TV and Wave Media', tools: ['Premiere Pro'],
    videos: ['31lsFYXMdsU', 'c5Iy8Kor-8M', 'UZz_72fX_I4', '17P4uoh_chk'],
    url: be(190735139, 'Captain-Miller-Audio-Launch'),
  },
  {
    slug: 'siima-2023', scene: 'siima', title: 'SIIMA 2023', sub: 'Award show', cat: 'Film events', featured: true,
    coverVideo: 'KhILgumZlG0', // this video's picture instead of the drawn scene
    text: 'Multicamera award show edit with motion graphics.',
    credit: 'Vibri Media and Wave Media', tools: ['Premiere Pro', 'After Effects', 'Photoshop'],
    videos: ['byvqAINMJYI', 'KhILgumZlG0'],
    url: be(190690527, 'SIIMA-2023-Award-Show'),
  },
  {
    slug: 'ayalaan', scene: 'ayalaan', title: 'Ayalaan', sub: 'Audio launch', cat: 'Film events', featured: true,
    poster: './work/posters/ayalaan.webp', // shown whole, instead of the drawn scene
    text: 'Multicamera programme edit of the audio launch.',
    credit: 'Wave Media and Sun TV', tools: ['Premiere Pro'],
    videos: ['illMeibTtS4', 'KCGb6QTgNb8'],
    url: be(190733611, 'Ayalaan-Audio-Launch'),
  },
  {
    slug: 'kadhalikka-neramillai', scene: 'clock', title: 'Kadhalikka Neramillai', sub: 'Audio and trailer launch', cat: 'Film events', featured: true,
    coverVideo: 'KOSHcaz7WFc', // this video's picture instead of the drawn scene
    text: 'Edit of the audio and trailer launch, with its live performances. Three videos.',
    tools: ['Premiere Pro'], videos: ['KOSHcaz7WFc', 'NfPS4QmcO08', '2cIo_gYOWWY'],
    url: be(217127657, 'Kadhalikka-Neramillai'),
  },
  {
    slug: 'sun-news', scene: 'ticker', title: 'Sun News', sub: 'Projects and thumbnails', cat: 'News and digital',
    text: 'Interviews, explainers, vlogs and news stories made at Sun News, with YouTube thumbnails. The Behance project holds more than fifty of the videos.',
    credit: 'Sun News', tools: ['Photoshop'],
    videos: ['8k_mzeEoig4', 'NBHB0cwflMk', '-iHcRwRs67w', 'FQP41fqUxAo', 'mLArul-r2ic', '4sbGYRwLeX0', 'RO6LAD2IWUA', 'IWyFv_7QKzU', 'P3qSzCQyi80', 'bFH3eo4AY4o', 'bIgf8FC63uc', 'ZzfsfZmjO8Y', 'cItudPALAKI', '0U1pWvEJ6SI'],
    url: be(190754187, 'Sun-New-Projects-and-Thumbnail-Work'),
  },
  {
    slug: 'short-form', scene: 'phones', title: 'Short form videos', sub: 'Vertical edits', cat: 'News and digital',
    text: 'Three vertical edits for phone screens.', tools: [], videos: [],
    url: be(246589689, 'Short-Form-Videos'),
  },
  {
    slug: 'motion-graphics', scene: 'curves', title: 'Motion graphics', sub: 'Logo animation', cat: 'Motion and design',
    text: 'Animated logos and motion graphics pieces.',
    tools: ['After Effects', 'Illustrator', 'Photoshop', 'Premiere Pro'], videos: [],
    url: be(190813987, 'Motion-Graphics'),
  },
  {
    slug: 'lmes', scene: 'pendulum', title: 'LMES Academy', sub: 'Educational animation', cat: 'Motion and design',
    text: 'Animated explainers from his time as an animator at LMES. More of them live inside the Chitti and Chitti Classes apps.',
    credit: 'LMES Academy', tools: ['After Effects', 'Illustrator', 'Premiere Pro'],
    videos: ['KEog7f6zeTs', 'Jgd3-FdsoRQ'],
    url: be(190698841, 'Some-of-the-projects-at-LMES'),
  },
  {
    slug: 'design', scene: 'shapes', title: 'Design projects', sub: 'Logos, ads and social posts', cat: 'Motion and design',
    text: 'Logos, illustration, advertising and social media posts.',
    tools: ['Photoshop', 'Illustrator'], videos: [],
    url: be(190814843, 'Design-Projects'),
  },
  {
    slug: 'velankanni', scene: 'beach', title: 'Velankanni Beach', sub: 'Photowalk', cat: 'Photography',
    text: 'A photowalk along the shore: street, travel and portrait frames.',
    tools: ['Canon EOS 1300D'], videos: [],
    url: be(191783649, 'Photowalk-in-Velankanni-Beach'),
  },
  {
    slug: 'thiruvarur', scene: 'beach', title: 'Thiruvarur', sub: 'Photowalk', cat: 'Photography',
    cover: photo('1400_webp/bc3d61191765013.65d10756d450c.jpg'),
    text: 'A photowalk through the streets and villages of Thiruvarur: people at work, temples, birds and plants.',
    tools: ['Canon EOS 1300D'], videos: [],
    total: 56, // photos in the full Behance gallery
    url: be(191765013, 'PHOTOWALK'),
  },
  {
    slug: 'anandathandavapuram', scene: 'beach', title: 'Village portraits', sub: 'Photowalk in Anandathandavapuram', cat: 'Photography',
    poster: photo('1400_webp/f5ab58191785147.65d19d6730dd3.jpg'), // the village's name board, always shown whole
    text: 'A portrait of the villagers of Anandathandavapuram, Mayiladuthurai. None of the photos are edited.',
    tools: [], videos: [],
    total: 121,
    url: be(191785147, 'PHOTOWALK-IN-ANANDATHANDAVAPURAM-MAYILADUTHURAI'),
  },
  {
    slug: 'photo-workshop', scene: 'lights', title: 'World of Photography', sub: 'Two-day workshop, 2024', cat: 'Photography',
    text: 'Taught students at Sasurie College of Arts and Science, Tirupur, how to use photography equipment and three-point lighting.',
    tools: ['Canon EOS 80D'], videos: [],
    url: be(191762431, 'Photography-Workshop-2024'),
  },
]

// Photos shown on a project's page, by its slug: [size and file name on Behance, what it shows, width / height if not 1.5].
export const photos = {
  thiruvarur: [
    ['1400_webp/83df06191765013.65d18d1201025.jpg', 'Temple tower seen through an arch'],
    ['1400_webp/4963c8191765013.65d10756d5f09.jpg', 'Man carrying a metal basin on his head'],
    ['1400_webp/fba48c191765013.65d18c105bd4e.jpg', 'Garden lizard on a stone ledge'],
    ['1400_webp/7e3928191765013.65d18c10616cc.jpg', 'Looking up into a bright umbrella'],
    ['1400_webp/d7c252191765013.65d10756d024e.jpg', 'Person sitting by a pond'],
    ['1400_webp/579355191765013.65d10756d5222.jpg', 'Loaded ox on a village road'],
    ['1400_webp/86bc1f191765013.65d1075815b05.jpg', 'Kite gliding across a blue sky'],
    ['1400_webp/33468b191765013.65d107581edcb.jpg', 'Painted temple figure behind bars'],
    ['1400_webp/c3e08f191765013.65d18c1066197.jpg', 'Pink cockscomb flower'],
    ['1400_webp/bb772d191765013.65d18d1205aca.jpg', 'Rows of stone pillars beside a temple tower'],
    ['1400_webp/5b074c191765013.65d18c105b117.jpg', 'Birds around an electricity pole'],
    ['1400_webp/695c93191765013.65d107582259d.jpg', 'Palm sugar in a woven basket'],
  ],
  anandathandavapuram: [
    ['1400_webp/05be3a191785147.65d19d672cdd7.jpg', 'Woman laughing in the street'],
    ['1400_webp/fc4010191785147.65d19d672dbbc.jpg', 'Old man in a white shirt looking down'],
    ['1400_webp/a2ab5d191785147.65d19d6776937.jpg', 'Fish seller smiling by the roadside'],
    ['1400_webp/da2e46191785147.65d19d6734ccb.jpg', 'Farmer spraying a paddy field'],
    ['1400_webp/69831d191785147.65d19d6775b91.jpg', 'Cotton candy seller on a bicycle'],
    ['1400_webp/55538d191785147.65d19d67331d3.jpg', 'Old woman smiling'],
    ['1400_webp/ae06ae191785147.65d19d6722e18.jpg', 'Four women in saris walking together'],
    ['1400_webp/e822c3191785147.65d19d677c3f9.jpg', 'Tea stall owner behind his counter'],
    ['1400_webp/d63d31191785147.65d19d676d3f1.jpg', 'Woman in a green sari in the fields'],
    ['1400_webp/4e3819191785147.65d19d673a451.jpg', 'Woman carrying firewood along the railway'],
    ['1400_webp/be5cdd191785147.65d19d6773a8e.jpg', 'Man in a turban cutting branches'],
    ['1400_webp/349eb6191785147.65d19d676e358.jpg', 'Man washing a buffalo in the river'],
  ],
  'photo-workshop': [
    ['max_1200_webp/e3647d191762431.65d0fbaba3780.jpg', 'Workshop poster with photos of the sessions', 1.0],
    ['max_1200_webp/b966e0191762431.65d0fbaba4348.jpg', 'Students receiving their certificates', 1.0],
    ['max_1200_webp/ea3017191762431.65d0fdee5dd43.jpeg', 'Poster of the two-day workshop', 0.71],
    ['max_1200_webp/da6798191762431.65d0fbac1ddb3.jpg', 'Round lamp showing a couple under a tree'],
    ['max_1200_webp/8bd7ba191762431.65d0fbac1d16b.jpg', 'Panda lamp and desk calendar on red'],
    ['max_1200_webp/7ecb24191762431.65d0fbac1e9d4.jpg', 'Lamps and wooden gifts arranged together'],
  ],
}

// Every YouTube video on the site: id: [title, channel, year, length in seconds].
// The picture comes from YouTube by itself. List the id in a project's `videos` to show it on that project's page.
export const videos = {
  '-iHcRwRs67w': ['The story of H. Vinoth', 'Sun News', 2023, 349],
  RO6LAD2IWUA: ['Rafiya’s road to Miss India', 'Sun News', 2023, 344],
  '4sbGYRwLeX0': ['Crowdfunding explained', 'Sun News', 2023, 386],
  FQP41fqUxAo: ['The story of tea', 'Sun News', 2023, 488],
  bFH3eo4AY4o: ['Obama’s warning to Modi', 'Sun News', 2023, 139],
  '8k_mzeEoig4': ['Kushboo interview', 'Sun News', 2023, 2340],
  'mLArul-r2ic': ['Rapid fire with Lokesh Kanagaraj', 'Sun News', 2023, 155],
  NBHB0cwflMk: ['Keerthi Pandian interview', 'Sun News', 2023, 1802],
  IWyFv_7QKzU: ['Kalaignar Centenary Park vlog', 'Sun News', 2024, 825],
  P3qSzCQyi80: ['Bajaj Chetak 35 Series walkaround', 'Sun News', 2024, 539],
  bIgf8FC63uc: ['New Year Rasipalan 2025', 'Sun News', 2024, 3332],
  ZzfsfZmjO8Y: ['R. Parthiban, open talk', 'Sun News', 2023, 872],
  cItudPALAKI: ['Thalapathy 67’s secret operation', 'Sun News', 2023, 264],
  '0U1pWvEJ6SI': ['Skater Muhammad Wafiq', 'Sun News', 2023, 441],
  'kyW-jMeEPrA': ['Santhosh Narayanan performs “Maamadura”', 'Sun TV', 2023, 171],
  lXoPdKjunB4: ['Raghava Lawrence’s speech', 'Sun TV', 2023, 302],
  XHYRc3BWwac: ['Star dance performance', 'Sun TV', 2023, 227],
  _xl1Y51A_Xg: ['Karthik Subbaraj’s speech', 'Sun TV', 2023, 278],
  xYS2Y71NJ7I: ['Karunakaran’s speech', 'Sun TV', 2023, 74],
  '31lsFYXMdsU': ['G.V. Prakash Kumar’s speech', 'Sun TV', 2024, 378],
  'c5Iy8Kor-8M': ['Arun Matheswaran’s speech', 'Sun TV', 2024, 298],
  UZz_72fX_I4: ['T.G. Thyagarajan’s speech', 'Sun TV', 2024, 270],
  '17P4uoh_chk': ['Kumaravel, Nivedithaa and Vinoth Kishan', 'Sun TV', 2024, 117],
  illMeibTtS4: ['Alien Venkatesh’s speech', 'Sun TV', 2024, 115],
  KCGb6QTgNb8: ['Producer KJR’s speech', 'Sun TV', 2024, 229],
  byvqAINMJYI: ['Telugu main show, full event', 'SIIMA', 2023, 4448],
  KhILgumZlG0: ['Kannada main show, full event', 'SIIMA', 2023, 4896],
  NfPS4QmcO08: ['A.R. Rahman sings “Yennai Izhukkuthadi” live', 'T-Series Tamil', 2025, 231],
  '2cIo_gYOWWY': ['“Lavender Neramae” live', 'T-Series Tamil', 2025, 240],
  KOSHcaz7WFc: ['Audio and trailer launch, full event', 'Red Giant Movies', 2025, 3848],
  KEog7f6zeTs: ['Why do CCTV cameras have LEDs?', 'LMES', 2020, 261],
  'Jgd3-FdsoRQ': ['Why do cool drink bottles have bumps?', 'LMES', 2020, 273],
}

// The selected videos on the Work page, in this order. The first one is shown large.
export const picks = [
  'NfPS4QmcO08', 'kyW-jMeEPrA', 'byvqAINMJYI', '31lsFYXMdsU', 'illMeibTtS4', '2cIo_gYOWWY', '8k_mzeEoig4', 'mLArul-r2ic', 'NBHB0cwflMk',
  '-iHcRwRs67w', 'FQP41fqUxAo', '4sbGYRwLeX0', 'RO6LAD2IWUA', 'IWyFv_7QKzU', 'P3qSzCQyi80', 'bFH3eo4AY4o', 'bIgf8FC63uc',
]
// The news and interviews on the home page. The first one is shown large.
export const newsPicks = ['8k_mzeEoig4', 'mLArul-r2ic', 'NBHB0cwflMk', 'FQP41fqUxAo', 'IWyFv_7QKzU']

export const cats = ['Everything', 'Film events', 'News and digital', 'Motion and design', 'Photography']

export const pipeline = [
  { name: 'Rough cut', text: 'Selects go down flat and ungraded. Story and pacing first.' },
  { name: 'Motion graphics', text: 'Titles, lower thirds and 2D animation, built to the channel’s style guide.' },
  { name: 'Color', text: 'Correction to match the cameras, then a grade to set the mood.' },
  { name: 'Sound', text: 'Sound design and the audio mix, balanced for broadcast and for phones.' },
  { name: 'Delivery', text: 'Quality control, then final masters for television, YouTube and vertical.' },
]

export const tools = [
  ['Premiere Pro', 'Expert'], ['DaVinci Resolve', 'Expert'], ['Final Cut Pro X', 'Expert'], ['EDIUS Pro', 'Expert'],
  ['Photoshop', 'Expert'], ['After Effects', 'Intermediate'], ['Illustrator', 'Basic'],
]

// from/to are [year, month]
export const jobs = [
  { org: 'Tribixs Media', role: 'Production Team Lead', dates: 'May 2025 to present', from: [2025, 5], to: null,
    points: ['Leads a team of 8 across video production and post-production.', 'Mentors editors on cut execution, pacing and visual consistency.', 'Owns final quality control and timelines for short-form, social and campaign work.'] },
  { org: 'Sun Network', role: 'Video Editor', dates: 'Oct 2022 to Apr 2025', from: [2022, 10], to: [2025, 4],
    points: ['Edited 600+ videos a year for television and digital, through final delivery.', 'Designed YouTube thumbnails and optimised titles to channel branding.', 'Ran YouTube uploads and publishing schedules.'] },
  { org: 'IBC Tamil', role: 'Video Editor', dates: 'Jul 2021 to Sep 2022', from: [2021, 7], to: [2022, 9],
    points: ['Edited news, entertainment and digital videos.', 'Cut 47 segments of “Super Jodi” and CineUlagam entertainment content.', 'Contributed 26 and 4 videos to the Vrindrani and Partha Awards 2021 (Lasya), honouring Carnatic art dancers.'] },
  { org: 'Madhimugam TV', role: 'Graphic Designer', dates: 'Sep 2020 to May 2021', from: [2020, 9], to: [2021, 5],
    points: ['Produced broadcast graphics and editing assets for television and social media.'] },
  { org: 'LMES Academy', role: 'Animator and Visual Editor', dates: 'Mar 2020 to Aug 2020', from: [2020, 3], to: [2020, 8],
    points: ['Created 150+ animated video clips and edited educational content.'] },
]

export const credits = [
  { h: 'Education', items: [
    ['M.Sc. Visual Communication', 'Thiru. Vi. Ka. Govt. Arts College, Thiruvarur, 2018 to 2020'],
    ['B.A. Journalism and Mass Communication', 'Thiru. Vi. Ka. Govt. Arts College, Thiruvarur, 2015 to 2018'] ] },
  { h: 'Photography awards', items: [
    ['Winner, Olipealai Photography Competition', '2016 and 2017'],
    ['Winner, World Photography Day', '2016'],
    ['Winner, PECSAM Photography Competition', 'Periyar Maniammai Institute of Science & Technology, 2018'] ] },
  { h: 'Training', items: [
    ['Digital Videography and Camera, “B” grade', 'NFDC and TN Skill Development Corp., 45-day workshop'],
    ['Certificate course in video editing', 'Thiru. Vi. Ka. Govt. Arts College'],
    ['Programme production and visual editing intern', 'Malai Murasu TV, 1 month'],
    ['Audio editing and radio jockey intern', 'Kalanjiam Community Radio 90.8, DHAN Foundation, 2 months'] ] },
  { h: 'Languages', items: [['Tamil', 'Native'], ['English', 'Fluent']] },
]
