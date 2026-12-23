/**
 * TEMPORARY IMAGERY — single source of truth for every photo on the site.
 *
 * All images are stock photos from Unsplash (free to use under the Unsplash licence), served from its
 * CDN except the two About photos. They do not show Vyomaris staff or offices.
 * To replace one with a Vyomaris photo, change only its `src`:
 *   - a local file:  import heroLab from '../assets/photos/hero-lab.webp'  →  src: heroLab
 *   - another CDN:   src: 'https://cdn.example.com/hero-lab.jpg'
 * Components never hard-code URLs, so nothing else needs to change.
 *
 * `tone` is the brand colour shown while the image loads and if it fails to load.
 */
// Stored locally. Unsplash photos 1450101499163-c8848c66ca85 (documents) and 1604328698692-f76ea9498e76 (lounge).
import aboutDocuments from '../assets/photos/about-hero-documents.webp'
import aboutLounge from '../assets/photos/about-lounge.webp'

const unsplash = (id) => `https://images.unsplash.com/photo-${id}`

export const media = {
  /* Hero scenes */
  heroResearch: {
    src: unsplash('1581093450021-4a7360e9a6b5'),
    alt: 'Research team in lab coats discussing an experiment beside laboratory equipment',
    tone: 'blue',
  },
  heroFunding: {
    src: unsplash('1454165804606-c3d57bc86b40'),
    alt: 'Hands drafting a project plan on paper beside a laptop',
    tone: 'sand',
  },

  /* Section imagery */
  sredLab: {
    src: unsplash('1581091226825-a6a2a5aee158'),
    alt: 'Engineer working at a laptop surrounded by prototype hardware in an R&D lab',
    tone: 'blue',
  },
  fundingPlanning: {
    src: unsplash('1552664730-d307ca884978'),
    alt: 'Team planning a project roadmap with sticky notes on a wall',
    tone: 'sand',
  },

  /* Inner pages */
  aboutHero: { src: aboutDocuments, alt: 'Hands writing on documents with a pen at a desk', tone: 'blue' },
  aboutStory: { src: unsplash('1522071820081-009f0129c71c'), alt: 'A small team working together at laptops around one table', tone: 'sand' },
  aboutDetail: { src: unsplash('1484480974693-6ca0a78fb36b'), alt: 'Hand writing technical notes in a notebook', tone: 'sand' },
  aboutPhilosophy: { src: aboutLounge, alt: '', tone: 'blue' },
  serviceSred: { src: unsplash('1582719471384-894fbb16e074'), alt: 'Researcher examining samples under a microscope', tone: 'blue' },
  serviceGrants: { src: unsplash('1454165804606-c3d57bc86b40'), alt: 'Planning a project budget on paper beside a laptop', tone: 'sand' },
  sredBench: { src: unsplash('1579154204601-01588f351e67'), alt: 'Laboratory bench with research equipment', tone: 'blue' },
  sredRecords: { src: unsplash('1434030216411-0b793f4b4173'), alt: 'Technical records being written up at a desk', tone: 'sand' },
  grantsPlanning: { src: unsplash('1543286386-713bdd548da4'), alt: 'Growth chart sketched on paper with a ruler and pen', tone: 'sand' },
  processWorkshop: { src: unsplash('1531482615713-2afd69097998'), alt: 'A team reviewing work together at laptops', tone: 'blue' },
  contactMeeting: { src: unsplash('1556761175-b413da4baf72'), alt: '', tone: 'blue' },

  /* Insights covers, keyed by article category */
  insightSred: {
    src: unsplash('1582719471384-894fbb16e074'),
    alt: 'Scientist examining samples under a microscope',
    tone: 'blue',
  },
  insightFunding: {
    src: unsplash('1554224155-6726b3ff858f'),
    alt: 'Financial documents, a calculator and a pen on a desk',
    tone: 'sand',
  },
  insightTechnology: {
    src: unsplash('1518770660439-4636190af475'),
    alt: 'Close-up of a printed circuit board',
    tone: 'navy',
  },
  insightInnovation: {
    src: unsplash('1556761175-b413da4baf72'),
    alt: 'Colleagues discussing ideas around a table in an open office',
    tone: 'aqua',
  },
}

/** Reverse lookup so components can translate an image's alt text (media namespace, keyed by name). */
export const mediaKey = new Map(Object.entries(media).map(([k, v]) => [v, k]))

export const insightCover = {
  'SR&ED': media.insightSred,
  'Startup Funding': media.insightFunding,
  Technology: media.insightTechnology,
  'Business Innovation': media.insightInnovation,
}
