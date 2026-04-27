/* ============================================================
   NewsPulse — Data Layer
   Handles default news, localStorage persistence, and utilities
   ============================================================ */

const STORAGE_KEY = 'np_news';
const LIKES_KEY = 'np_likes';
const BOOKMARKS_KEY = 'np_bookmarks';
const COMMENTS_KEY = 'np_comments';

const DEFAULT_NEWS = [
  {
    id: 'def-1',
    title: 'World Leaders Gather for Historic Climate Emergency Summit',
    category: 'World News',
    image: 'https://images.unsplash.com/photo-1569163139599-0f4517e36f51?w=800&auto=format&fit=crop',
    summary: 'Representatives from 140 nations convene in Geneva to finalize binding commitments on carbon neutrality, as scientists warn the window for action is narrowing rapidly.',
    body: 'In an unprecedented display of global unity, representatives from 140 nations have converged on Geneva for what many are calling the most significant climate summit in modern history. The emergency session, called after the latest IPCC report painted a dire picture of accelerating global warming, aims to establish legally binding commitments toward complete carbon neutrality by 2050.\n\nScientists presenting at the summit emphasized that the window for meaningful action is rapidly narrowing. "We are witnessing tipping points in multiple Earth systems simultaneously," said Dr. Elena Rostova, lead climate researcher at the Geneva Institute. "The decisions made here will determine whether we can maintain a habitable planet for future generations."\n\nKey points on the agenda include accelerated phase-out of coal power, establishment of a $100 billion annual climate fund for developing nations, and binding emissions targets for the world\'s largest polluters. Protestors and activists have gathered outside the convention center, demanding even more aggressive timelines.\n\nThe summit is expected to conclude with a landmark declaration that will serve as the framework for next year\'s United Nations Climate Conference in Dubai.',
    author: 'Sarah Mitchell',
    date: new Date(Date.now() - 2 * 3600 * 1000).toISOString(),
    source: 'NewsPulse World Desk',
    liked: false,
    bookmarked: false
  },
  {
    id: 'def-2',
    title: 'Revolutionary AI Chip Promises 100x Speed Improvement',
    category: 'Technology',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&auto=format&fit=crop',
    summary: 'A breakthrough in neural processing architecture could redefine the boundaries of artificial intelligence computation and energy efficiency.',
    body: 'Silicon Valley startup NeuroCompute has unveiled a revolutionary AI accelerator chip that promises to deliver 100 times the performance of current-generation GPUs while consuming a fraction of the power. The breakthrough, announced at the annual TechForward conference, represents a paradigm shift in how neural networks are processed.\n\n"We\'ve fundamentally reimagined the architecture," explained Dr. James Chen, NeuroCompute\'s chief scientist. "Instead of moving data between memory and processing units, our chip processes information in-place using a novel memristor-based architecture that mimics the human brain\'s synaptic connections."\n\nEarly benchmarks suggest the chip can train large language models in hours rather than days, and inference tasks that previously required server farms can now run on a single chip. Major cloud providers have reportedly placed pre-orders worth hundreds of millions of dollars.\n\nIndustry analysts are calling this the most significant chip architecture innovation since the introduction of the GPU, with potential applications spanning autonomous vehicles, drug discovery, climate modeling, and real-time language translation.',
    author: 'Michael Torres',
    date: new Date(Date.now() - 5 * 3600 * 1000).toISOString(),
    source: 'NewsPulse Tech',
    liked: false,
    bookmarked: false
  },
  {
    id: 'def-3',
    title: 'Scientists Detect Mysterious Signals from Deep Space',
    category: 'Science',
    image: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=800&auto=format&fit=crop',
    summary: 'A repeating radio signal from a galaxy 3 billion light-years away has astronomers puzzled and excited about its possible origins.',
    body: 'Using the newly upgraded Very Large Array radio telescope, an international team of astronomers has detected a series of highly structured radio signals emanating from a dwarf galaxy approximately 3 billion light-years from Earth. The signals, which repeat in a precise pattern every 47.3 seconds, have never been observed before.\n\n"This is unlike anything we\'ve seen," said Dr. Priya Sharma of the SETI Institute. "Natural phenomena like pulsars have regular patterns, but not this level of complexity. The signal contains multiple frequency bands that are mathematically related in ways that suggest artificial origin."\n\nThe discovery has reignited debate about the search for extraterrestrial intelligence. While most astronomers urge caution, the mathematical regularity of the signal has captured the imagination of scientists worldwide. Follow-up observations using the James Webb Space Telescope are scheduled for next month.\n\nSkeptics suggest the signal could be a previously unknown natural phenomenon or interference from human satellites. However, the team has ruled out terrestrial and near-Earth origins through triangulation from multiple observatories.',
    author: 'Dr. Alan Foster',
    date: new Date(Date.now() - 8 * 3600 * 1000).toISOString(),
    source: 'NewsPulse Science',
    liked: false,
    bookmarked: false
  },
  {
    id: 'def-4',
    title: 'Breakthrough Cancer Treatment Shows 90% Remission Rate',
    category: 'Health',
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=800&auto=format&fit=crop',
    summary: 'A new immunotherapy approach that uses personalized mRNA vaccines has shown remarkable results in early-stage clinical trials for pancreatic cancer.',
    body: 'In what researchers are calling a potential turning point in oncology, a Phase II clinical trial for a personalized mRNA cancer vaccine has demonstrated a 90% remission rate in patients with early-stage pancreatic cancer — a disease previously considered among the most difficult to treat.\n\nThe treatment, developed by a collaboration between Johns Hopkins Medical School and BioNTech, works by analyzing a patient\'s tumor DNA and creating a customized mRNA vaccine that trains the immune system to recognize and attack cancer cells with specific mutations.\n\n"Pancreatic cancer has historically been resistant to immunotherapy because the tumor microenvironment suppresses immune response," explained Dr. Lisa Wang, the study\'s principal investigator. "Our approach essentially wakes up the immune system and gives it a precise map of the enemy."\n\nOf the 50 patients enrolled in the trial, 45 showed complete remission after six months of treatment, with minimal side effects compared to traditional chemotherapy. The FDA has granted the treatment Breakthrough Therapy designation, potentially accelerating its path to approval.',
    author: 'Jennifer Adams',
    date: new Date(Date.now() - 12 * 3600 * 1000).toISOString(),
    source: 'NewsPulse Health',
    liked: false,
    bookmarked: false
  },
  {
    id: 'def-5',
    title: 'International Trade Agreement Reached After Years of Negotiations',
    category: 'International',
    image: 'https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?w=800&auto=format&fit=crop',
    summary: 'A historic trade pact between the Pacific Rim nations promises to reshape global commerce and supply chains for decades to come.',
    body: 'After nearly five years of intensive negotiations, the Pacific Comprehensive Trade Partnership (PCTP) has been signed by 18 nations representing over 40% of global GDP. The agreement eliminates tariffs on 95% of goods traded between member nations and establishes new standards for digital commerce, labor rights, and environmental protection.\n\n"This is more than a trade deal — it\'s a statement about the kind of global economy we want to build," said Trade Minister Akira Tanaka of Japan, one of the agreement\'s architects. "We\'re demonstrating that economic growth and environmental sustainability can go hand in hand."\n\nKey provisions include a common framework for carbon border adjustments, protections for workers in developing nations, and a dispute resolution mechanism that allows civil society organizations to bring complaints about labor and environmental violations.\n\nEconomists project the agreement will boost global GDP by $2.5 trillion over the next decade, though some industries in protected sectors face significant transition challenges.',
    author: 'Robert Kim',
    date: new Date(Date.now() - 18 * 3600 * 1000).toISOString(),
    source: 'NewsPulse International',
    liked: false,
    bookmarked: false
  },
  {
    id: 'def-6',
    title: 'State Legislature Passes Historic Education Reform Bill',
    category: 'State News',
    image: 'https://images.unsplash.com/photo-1544531585-9847b68c8c86?w=800&auto=format&fit=crop',
    summary: 'Sweeping changes to public education funding and curriculum standards aim to address inequality and prepare students for a changing economy.',
    body: 'In a landmark vote that drew bipartisan support, the state legislature has passed the Comprehensive Education Reform Act, a sweeping overhaul of public education that increases funding by $3.2 billion annually while implementing new curriculum standards focused on critical thinking, digital literacy, and civic engagement.\n\nThe bill addresses longstanding funding inequities between wealthy and under-resourced districts by implementing a new weighted funding formula that provides additional resources for schools serving low-income students, English language learners, and students with disabilities.\n\n"We\'re making a statement that every child deserves a world-class education regardless of their zip code," said Governor Martinez at the signing ceremony. "This investment will pay dividends for generations to come."\n\nKey provisions include universal pre-kindergarten starting at age 4, free community college for all graduates, teacher salary increases averaging 15%, and new vocational training pathways aligned with local industry needs. The bill also mandates climate science and media literacy courses in high school.',
    author: 'Carlos Mendez',
    date: new Date(Date.now() - 24 * 3600 * 1000).toISOString(),
    source: 'NewsPulse State Bureau',
    liked: false,
    bookmarked: false
  },
  {
    id: 'def-7',
    title: 'Local Community Garden Transforms Urban Food Desert',
    category: 'Local News',
    image: 'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?w=800&auto=format&fit=crop',
    summary: 'A grassroots initiative converting vacant lots into productive gardens is providing fresh produce to thousands of residents in underserved neighborhoods.',
    body: 'What began as a single lot on Oak Street has blossomed into a citywide movement that is transforming food access in underserved neighborhoods. The GreenRoots Community Garden Network now operates 24 gardens across the city, producing over 50,000 pounds of fresh produce annually for local residents.\n\n"We\'re not just growing vegetables — we\'re growing community," said founder Maria Santos, who started the initiative three years ago after noticing children in her neighborhood had limited access to fresh food. "When people come together to grow food, they build relationships that strengthen the entire community."\n\nThe gardens operate on a share model where volunteers work in exchange for produce, with excess harvest donated to local food banks and senior centers. The initiative has also launched youth programs that teach gardening, nutrition, and entrepreneurship skills.\n\nCity officials have taken notice, recently allocating $500,000 to expand the program and providing vacant city-owned lots for new gardens. A recent study by the local university found that neighborhoods with community gardens showed significant improvements in diet quality and food security metrics.',
    author: 'Angela Brooks',
    date: new Date(Date.now() - 36 * 3600 * 1000).toISOString(),
    source: 'NewsPulse Local',
    liked: false,
    bookmarked: false
  },
  {
    id: 'def-8',
    title: 'Quantum Computing Reaches Commercial Viability Milestone',
    category: 'Technology',
    image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=800&auto=format&fit=crop',
    summary: 'A 1,000-qubit quantum processor has successfully solved a problem beyond the reach of classical supercomputers, marking a new era in computing.',
    body: 'IBM has unveiled the world\'s first commercially viable 1,000-qubit quantum processor, codenamed Condor, and demonstrated its ability to solve complex molecular simulation problems that would require classical supercomputers millions of years to complete.\n\n"This is the moment quantum computing transitions from laboratory curiosity to practical tool," said Dr. Sarah Johnson, IBM\'s quantum research director. "We\'re now at the point where quantum advantage is real and commercially meaningful."\n\nThe breakthrough enables new possibilities in drug discovery, materials science, financial modeling, and cryptography. Pharmaceutical companies are already lining up to use the system for simulating protein folding — a key challenge in developing new medications.\n\nHowever, experts caution that quantum computers won\'t replace traditional computers for most tasks. Instead, they will tackle specific classes of problems involving complex optimization and simulation. IBM plans to make the Condor system available through its cloud platform by the end of the year.',
    author: 'David Park',
    date: new Date(Date.now() - 42 * 3600 * 1000).toISOString(),
    source: 'NewsPulse Tech',
    liked: false,
    bookmarked: false
  },
  {
    id: 'def-9',
    title: 'Archaeologists Uncover Lost City in Amazon Rainforest',
    category: 'Science',
    image: 'https://images.unsplash.com/photo-1591382386627-349b692688ff?w=800&auto=format&fit=crop',
    summary: 'Lidar scanning reveals an ancient civilization of over a million people that thrived in the Amazon for centuries before European contact.',
    body: 'Using advanced lidar scanning technology, an international team of archaeologists has uncovered the remains of a vast, previously unknown civilization in the Amazon rainforest that may have supported over a million people at its peak around 1,500 years ago.\n\nThe discovery, published in the journal Nature, challenges long-held assumptions that the Amazon was sparsely populated before European colonization. The scans reveal a sophisticated network of cities, roads, causeways, and agricultural terraces spread across an area the size of New Jersey.\n\n"What we\'re seeing is a level of urban planning and agricultural engineering that rivals anything in the ancient world," said lead researcher Dr. Eduardo Silva of the University of São Paulo. "These people transformed the landscape in ways we\'re only beginning to understand."\n\nThe civilization appears to have developed a unique form of agriculture that enhanced rainforest biodiversity rather than destroying it — a finding that could inform modern sustainable farming practices. The team plans extensive excavations beginning next dry season.',
    author: 'Isabella Cruz',
    date: new Date(Date.now() - 48 * 3600 * 1000).toISOString(),
    source: 'NewsPulse Science',
    liked: false,
    bookmarked: false
  },
  {
    id: 'def-10',
    title: 'Global Health Initiative Eradicates River Blindness in West Africa',
    category: 'Health',
    image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&auto=format&fit=crop',
    summary: 'A coordinated 30-year campaign of mass drug administration has eliminated one of humanity\'s oldest scourges from an entire region.',
    body: 'The World Health Organization has officially certified that river blindness (onchocerciasis) has been eliminated in all 11 countries of West Africa, marking one of the greatest public health achievements in modern history. The disease, caused by parasitic worms transmitted by black flies, had blinded hundreds of thousands of people and forced communities to abandon fertile river valleys.\n\n"This is proof that persistence and global cooperation can conquer even the most entrenched diseases," said Dr. Tedros Adhanom Ghebreyesus, WHO Director-General, at the certification ceremony in Accra. "What was accomplished here provides a roadmap for eliminating neglected tropical diseases worldwide."\n\nThe achievement was made possible through a 30-year campaign of mass drug administration using ivermectin, donated by pharmaceutical company Merck, combined with targeted insecticide spraying and health education. Over 100 million people received annual treatments.\n\nPublic health experts note that the elimination of river blindness in West Africa frees up significant health resources that can now be directed toward other pressing health challenges, including malaria and maternal health.',
    author: 'Dr. Amara Okafor',
    date: new Date(Date.now() - 60 * 3600 * 1000).toISOString(),
    source: 'NewsPulse Health',
    liked: false,
    bookmarked: false
  }
];

function getNews() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch (e) {
    console.warn('Failed to load news from localStorage', e);
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_NEWS));
  return [...DEFAULT_NEWS];
}

function saveNews(news) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(news));
}

function getLikes() {
  try {
    const stored = localStorage.getItem(LIKES_KEY);
    if (stored) return JSON.parse(stored);
  } catch (e) {}
  return [];
}

function saveLikes(likes) {
  localStorage.setItem(LIKES_KEY, JSON.stringify(likes));
}

function getBookmarks() {
  try {
    const stored = localStorage.getItem(BOOKMARKS_KEY);
    if (stored) return JSON.parse(stored);
  } catch (e) {}
  return [];
}

function saveBookmarks(bookmarks) {
  localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(bookmarks));
}

function getComments() {
  try {
    const stored = localStorage.getItem(COMMENTS_KEY);
    if (stored) return JSON.parse(stored);
  } catch (e) {}
  return {};
}

function saveComments(comments) {
  localStorage.setItem(COMMENTS_KEY, JSON.stringify(comments));
}

function formatDate(isoString) {
  const d = new Date(isoString);
  const now = new Date();
  const diffMs = now - d;
  const diffHrs = Math.floor(diffMs / (1000 * 60 * 60));
  if (diffHrs < 1) return 'Just now';
  if (diffHrs < 24) return `${diffHrs}h ago`;
  const diffDays = Math.floor(diffHrs / 24);
  if (diffDays < 7) return `${diffDays}d ago`;
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}
