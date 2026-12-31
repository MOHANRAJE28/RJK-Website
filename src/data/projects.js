const publicImage = (path) => `/images/projects/${path}`
const numberedGallery = (folder, count, altBase) => Array.from({ length: count }, (_, i) => ({
  src: publicImage(`${folder}/${i + 1}.jpeg`),
  alt: `${altBase}, photo ${i + 1}`,
}))

export const projects = [
  {
    slug: 'singaperumal-kovil-home.html',
    title: 'Residential Project in Singaperumal Kovil',
    client: 'Mr Murugarajan',
    location: 'Singaperumal Kovil, Chengalpattu',
    category: 'Residential',
    image: publicImage('singaperumal-kovil.jpeg'),
    alt: 'Residential project in Singaperumal Kovil, Chengalpattu',
    plot: '2700 sq.ft', built: '2500 sq.ft', portions: '2', status: 'Completed',
    description: 'A completed residential project listed by RJK Construction & Interiors in Singaperumal Kovil, Chengalpattu.',
    gallery: [],
  },
  {
    slug: 'thiruvannamalai-home.html',
    title: 'Residential Project in Thiruvannamalai',
    client: 'Mr Murali', location: 'Thiruvannamalai', category: 'Residential',
    image: publicImage('thiruvannamalai.jpeg'), alt: 'Residential project in Thiruvannamalai',
    plot: '2650 sq.ft', built: '2650 sq.ft', portions: '1', status: 'Completed',
    description: 'A completed residential project listed by RJK Construction & Interiors in Thiruvannamalai.', gallery: [],
  },
  {
    slug: 'gingee-home.html', title: 'Residential Project in Gingee', client: 'Mr Suresh Babu',
    location: 'Gingee', category: 'Residential', image: publicImage('gingee-home.jpeg'),
    alt: 'Residential project in Gingee', plot: '1500 sq.ft', built: '1400 sq.ft', portions: '2', status: 'Completed',
    description: 'A completed residential project listed by RJK Construction & Interiors in Gingee.', gallery: [],
  },
  {
    slug: 'rajakilpakkam-home.html', title: 'Residential Project in Rajakilpakkam', client: 'Mr Suresh',
    location: 'Rajakilpakkam, Chennai', category: 'Residential', image: publicImage('rajakilpakkam.jpeg'),
    alt: 'Residential project in Rajakilpakkam, Chennai', plot: '1200 sq.ft', built: '1200 sq.ft', portions: '2', status: 'Completed',
    description: 'A completed residential project listed by RJK Construction & Interiors in Rajakilpakkam, Chennai.', gallery: [],
  },
  {
    slug: 'kattankulathur-home.html', title: 'Residential Project in Kattankulathur', client: 'Mr Jeyapaul',
    location: 'Kattankulathur, Chennai', category: 'Residential', image: publicImage('kattankulathur.jpeg'),
    alt: 'Residential project in Kattankulathur, Chennai', plot: '2400 sq.ft', built: '2400 sq.ft', portions: '2', status: 'Completed',
    description: 'A completed residential project listed by RJK Construction & Interiors in Kattankulathur, Chennai.', gallery: [],
  },
  {
    slug: 'gingee-rajesh-home.html', title: 'Completed Project in Gingee', client: 'Rajesh',
    location: 'Gingee', category: 'Residential', image: publicImage('rajesh/cover.jpeg'),
    alt: 'Completed home built for Rajesh in Gingee', plot: '2100 sq.ft', built: '2100 sq.ft', portions: '1', status: 'Completed',
    description: 'A completed Gingee project for client Rajesh, shown through construction progress and the finished home.',
    gallery: numberedGallery('rajesh', 10, 'Rajesh construction project'),
  },
  {
    slug: 'gayathri-supermarket-avalurpet.html', title: 'Gayathri Supermarket', client: 'Kumaresan E',
    location: 'Avalurpet', category: 'Commercial', image: publicImage('gayathri/cover.jpeg'),
    alt: 'Completed exterior of Gayathri Supermarket in Avalurpet', plot: '2100 sq.ft', built: '2100 sq.ft', status: 'Completed',
    description: 'A completed supermarket project in Avalurpet for client Kumaresan E.',
    gallery: [
      { src: publicImage('gayathri/retail-floor.jpeg'), alt: 'Retail interior with finished flooring and ceiling' },
      { src: publicImage('gayathri/feature-wall.jpeg'), alt: 'Finished interior feature wall at Gayathri Supermarket' },
      { src: publicImage('gayathri/display-shelving.jpeg'), alt: 'Installed display shelving inside Gayathri Supermarket' },
    ],
  },
  {
    slug: 'prashanth-rmk-chola-apartment.html', title: '2BHK Interior Project at RMK Chola Apartment',
    client: 'Mr Prashanth', location: 'Thiruvadukattu', site: 'RMK Chola Apartment', category: 'Interiors',
    projectType: '2BHK apartment interiors', image: publicImage('prashanth/1.jpeg'),
    alt: 'Interior work at RMK Chola Apartment for Mr Prashanth',
    description: 'Interior project for Mr Prashanth at RMK Chola Apartment in Thiruvadukattu.',
    gallery: numberedGallery('prashanth', 10, 'Interior project at RMK Chola Apartment'),
  },
]

export const projectBySlug = Object.fromEntries(projects.map((project) => [project.slug, project]))
