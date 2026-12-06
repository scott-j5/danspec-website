export const LOGO =
  'danspec-logo.svg'

const media = 'https://media.base44.com/images/public/6ae5ce3edc4eb029e688a22b'
const fill = (file: string, size: string) =>
  `${media}/${file}/v1/fill/${size},al_c,q_85,enc_auto/${file}`

export const images = {
  hero: 'fox-island-bridge-roadworks.jpg',
  roads: fill('676690891_generated_image.png', 'w_900,h_560'),
  subdivision: 'murray-sound.jpg',
  earthworks: 'earthworks.jpg',
  utilities: 'conduit-install.jpg',
  drainage: 'danspec-excavators.jpg',
  contact: 'danspec-crew.jpg',
}

export const phone = '0448 22 44 66'
export const phoneHref = 'tel:+61448224466'
export const email = 'info@danspec.com.au'
export const web3formsAccessKey = 'a8b4ddbb-1135-4787-b256-ea606be2e638'
export const depot = '57 McMillan Rd, Echuca VIC 3564'
export const depotHref = 'https://maps.app.goo.gl/znrgbm37XahHPtx26'
export const depotLatLng: [number, number] = [-36.1445053, 144.7618342]
export const radiusMetres = 110000

export const nav = [
  { label: 'Capabilities', href: '/#capabilities' },
  { label: 'Projects', href: '/projects' },
  { label: 'Method', href: '/#method' },
  { label: 'Region', href: '/#region' },
]

export const stats = [
  { value: '16+', label: 'Years in operation' },
  { value: '200+', label: 'Projects delivered' },
  { value: 'GPS', label: 'Equipped plant & Equipment' },
  { value: 'ISO', label: 'Certified systems' },
]

export const compliance = [
  'ISO 9001 Quality',
  'ISO 45001 Safety',
  'ISO 14001 Environment',
  'VEDN prequalified',
  'Fully insured plant',
]

export const disciplines = [
  {
    index: '01',
    title: 'Roads, drainage & pavements',
    image: images.roads,
    alt: 'Paving machine laying asphalt at golden hour',
    body: 'New Roads, full pavement reconstruction & Grading. Kerb and channel, streetscapes, table drains & culverts.',
    points: [
      'Pavement reconstruction & stabilisation',
      'Kerb, channel & footpath construction',
      'Road Maintenance & Grading',
      'Culverts & stormwater',
    ],
  },
  {
    index: '02',
    title: 'Bulk Earthworks & Subdivisions',
    image: images.subdivision,
    alt: 'Aerial view of a new residential subdivision with freshly graded lots and new roads',
    body: 'Bulk and detailed earthworks through to authority handover: internal roads, stormwater, water and sewer reticulation, and lot servicing for residential & industrial estates.',
    points: [
      'Bulk & detailed earthworks',
      'Electrical, water & sewer reticulation',
      'Concrete & Asphalt Pavements',
    ],
  },
  {
    index: '03',
    title: 'Utility infrastructure',
    image: images.utilities,
    alt: 'View of electrical conduit being installed in trenches',
    body: 'Civil works delivered to support complex utility & renewable energy infrastructure projects.',
    points: [
      'VEDN Works',
      'Renewable Energy Projects',
      'Drainage & Irrigation Infrastructure',
      'Water & Sewer Reticulation',
    ],
  },
]

export const plantList = [
  {
    title: 'In-House Fabrication',
    body: 'For those civil projects that extend beyond the ground.',
  },
  {
    title: 'Road Maintenance & Grading',
    body: 'Resheeting and maitenance grading of local roads & tracks.',
  },
  {
    title: 'Site cut & bulk earthworks',
    body: 'Cut to fill, batter works and material cartage with GPS-guided plant.',
  },
  {
    title: 'Concrete structures',
    body: 'Retaining walls, headwalls, pits and minor bridge works.',
  },
  {
    title: 'Excavation & trenching',
    body: 'Service trenching, under-boring and shoring in tight urban areas.',
  },
  {
    title: 'Asphalt & concrete pavement',
    body: 'Basecourse, prime, seal and finishing to the finest tolerances using UTS machine control.',
  },
  {
    title: 'Maintenance & repairs',
    body: 'Sealed road rehabilitation, drainage reinstatement and unsealed road maintenance.',
  },
  {
    title: 'Custom Pre-Cast Concrete',
    body: 'Fabrication of moulds and pouring of custom items where required for unique project scopes.',
  },
  {
    title: 'Survey & as-constructed',
    body: 'Full suite of Trimble GPS/UTS equipment for accurate and efficient setout, predictable construction and quality control.',
  },
]

export const projects = [
  {
    headline: true,
    tag: 'Roads & pavements',
    client: 'Campaspe Shire Council',
    title: 'Fox Island Bridge Roadworks',
    body: 'Full-depth reconstruction of a 6.4 km rural link, including widened shoulders, new table drains and guardrail reinstatement delivered under traffic.',
    image: 'fox-island-bridge-roadworks.jpg',
    alt: 'Asphalt paver and roller reconstructing a rural road',
    metrics: [
      { value: '6.4km', label: 'Pavement rebuilt' },
      { value: '2,900t', label: 'Asphalt placed' },
    ],
  },
  {
    headline: true,
    tag: 'Subdivisions',
    client: 'Private developer',
    title: 'Murray Sound Estate Stage 2',
    body: 'Civil works for 26 residential lots: bulk earthworks, internal road construction, stormwater, sewer and water reticulation through to authority handover.',
    image: 'murray-sound.jpg',
    alt: 'Aerial view of graded lots and new roads in a subdivision',
    metrics: [
      { value: '14.2ha', label: 'Site works' },
      { value: '26', label: 'Lots serviced' },
    ],
  },
  {
    headline: false,
    tag: 'Subdivisions',
    client: 'Discovery Parks',
    title: 'Echcua Park Expansion',
    body: 'Civil works for 26 residential lots: bulk earthworks, internal road construction, stormwater, sewer and water reticulation through to authority handover.',
    image: 'land-development-echuca.jpg',
    alt: 'Aerial view of graded lots and new roads in a subdivision',
    metrics: [
      { value: '14.2ha', label: 'Site works' },
      { value: '26', label: 'Lots serviced' },
    ],
  },
  {
    headline: true,
    tag: 'Utilities',
    client: 'YES Group · 2025',
    title: 'Moama Solar Farm',
    body: 'New trunk stormwater and box culvert system relieving a known flood path through the township, with an upgraded outfall to the Goulburn.',
    image: images.drainage,
    alt: 'Precast concrete drainage pipes being installed in an excavated trench',
    metrics: [
      { value: '1.2km', label: 'New drainage line' },
      { value: '4,100m³', label: 'Excavated' },
    ],
  },
  {
    headline: false,
    tag: 'Roads & Pavements',
    client: 'Campaspe Shire Council',
    title: 'Echuca Kerb & Channel Renewals',
    body: 'New trunk stormwater and box culvert system relieving a known flood path through the township, with an upgraded outfall to the Goulburn.',
    image: 'echuca-k&c.jpg',
    alt: 'Precast concrete drainage pipes being installed in an excavated trench',
    metrics: [
      { value: '6', label: 'Sites' },
      { value: '600m', label: 'Kerb replaced' },
    ],
  },
  {
    headline: false,
    tag: 'Fabrication',
    client: 'Campaspe Shire Council',
    title: 'Riverboat Dock DDA Walkway',
    body: 'New trunk stormwater and box culvert system relieving a known flood path through the township, with an upgraded outfall to the Goulburn.',
    image: images.drainage,
    alt: 'Precast concrete drainage pipes being installed in an excavated trench',
    metrics: [
      { value: '1.2km', label: 'New drainage line' },
      { value: '4,100m³', label: 'Excavated' },
    ],
  },
  {
    headline: false,
    tag: 'Public Spaces',
    client: 'Campaspe Shire Council',
    title: 'Gunbower Lions Park',
    body: 'New trunk stormwater and box culvert system relieving a known flood path through the township, with an upgraded outfall to the Goulburn.',
    image: 'gunbower-lions-park.jpg',
    alt: 'Precast concrete drainage pipes being installed in an excavated trench',
    metrics: [
      { value: '1.2km', label: 'New drainage line' },
      { value: '4,100m³', label: 'Excavated' },
    ],
  },
  {
    headline: false,
    tag: 'Precast Concrete',
    client: 'DEECA',
    title: 'Cohuna Island Crossings',
    body: 'New trunk stormwater and box culvert system relieving a known flood path through the township, with an upgraded outfall to the Goulburn.',
    image: 'deeca-cohuna-crossings.jpg',
    alt: 'Precast concrete drainage pipes being installed in an excavated trench',
    metrics: [
      { value: '900', label: 'Precast sleepers poured' },
      { value: '15km', label: 'Tracks Graded' },
    ],
  },
  {
    headline: false,
    tag: 'Roads & Pavements',
    client: 'Clarke Hopkins Clarke',
    title: 'St Josephs College External Civil Package',
    body: 'New trunk stormwater and box culvert system relieving a known flood path through the township, with an upgraded outfall to the Goulburn.',
    image: images.drainage,
    alt: 'Precast concrete drainage pipes being installed in an excavated trench',
    metrics: [
      { value: '1.2km', label: 'New drainage line' },
      { value: '4,100m³', label: 'Excavated' },
    ],
  },
  {
    headline: false,
    tag: 'Utilities',
    client: '-',
    title: 'Bald Hills Terminal Station Civil Package',
    body: 'New trunk stormwater and box culvert system relieving a known flood path through the township, with an upgraded outfall to the Goulburn.',
    image: images.drainage,
    alt: 'Precast concrete drainage pipes being installed in an excavated trench',
    metrics: [
      { value: '1.2km', label: 'New drainage line' },
      { value: '4,100m³', label: 'Excavated' },
    ],
  },
  {
    headline: false,
    tag: 'Utilities',
    client: '-',
    title: 'Bald Hills Terminal Station Civil Package',
    body: 'New trunk stormwater and box culvert system relieving a known flood path through the township, with an upgraded outfall to the Goulburn.',
    image: 'bald-hills-2.jpg',
    alt: 'Precast concrete drainage pipes being installed in an excavated trench',
    metrics: [
      { value: '1.2km', label: 'New drainage line' },
      { value: '4,100m³', label: 'Excavated' },
    ],
  },
  {
    headline: false,
    tag: 'Roads & Pavements',
    client: 'Discovery Parks',
    title: 'Nagambie Roads',
    body: 'New trunk stormwater and box culvert system relieving a known flood path through the township, with an upgraded outfall to the Goulburn.',
    image: 'discovery-nagambie-roads.jpg',
    alt: 'Precast concrete drainage pipes being installed in an excavated trench',
    metrics: [
      { value: '1.2km', label: 'New drainage line' },
      { value: '4,100m³', label: 'Excavated' },
    ],
  },
]

export const steps = [
  {
    title: 'Scope & investigation',
    body: 'Every successful project starts with understanding the site. We work with our clients to establish the scope, identify constraints and develop practical, cost-effective construction solutions.',
  },
  {
    title: 'Program & mobilisation',
    body: 'We plan ahead to ensure works get off to the right start. From construction sequencing and resource allocation to permits and approvals, we coordinate the details before work begins.',
  },
  {
    title: 'Delivery',
    body: 'Experienced personnel, modern equipment and hands-on project management keep works moving. We maintain open communication throughout construction, with a strong focus on safety and quality.',
  },
  {
    title: 'Handover',
    body: 'Lasting relationships with our clients is paramount at Danspec Civil, with our commitment extending beyond construction. Providing comprehensive handover and as-constructed documentation, and providing ongoing support for our clients after project completion.',
  },
]

export const principles = [
  {
    title: 'Safety first, always',
    body: 'We look after our people and the communities in which we work. Safe work practices are part of everything we do, from planning through to completion.',
  },
  {
    title: 'Quality built in',
    body: 'We believe good work speaks for itself. Attention to detail, experienced people and the right equipment underpin the quality of every project we deliver.',
  },
  {
    title: 'Environmental responsibility',
    body: 'We work with respect for our surroundings, taking practical steps to minimise our environmental footprint and protect the landscapes in which we operate.',
  },
]

export const regionPoints = [
  'Locally based, with an established network of regional suppliers, subcontractors and skilled personnel.',
  'An understanding of local conditions, from soil types and waterways to the challenges of working in remote environments.',
  'Supporting regional communities through local employment, procurement and investment.',
  'Long-standing relationships with local councils, government agencies and regional businesses.',
  'Local resources and equipment that allow us to respond quickly and provide ongoing support.',
]

export const towns = [
  'Echuca',
  'Moama',
  'Cohuna',
  'Kerang',
  'Elmore',
  'Bendigo',
  'Shepparton',
  'Deniliquin',
  'Numurkah',
  'Kyabram',
  'Rushworth',
  'Nagambie',
]

export const workTypes = [
  'Roads & pavements',
  'Drainage & stormwater',
  'Subdivision civil works',
  'VEDN Works',
  'Water & sewer infrastructure',
  'Maintenance & repairs',
]
