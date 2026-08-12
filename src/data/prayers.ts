import { expandedPrayers } from './expandedPrayers'

export type PrayerCategory =
  | 'morning'
  | 'daily'
  | 'protection'
  | 'healing'
  | 'devotional'
  | 'gratitude'
  | 'evening'
  | 'closing'

export type PrayerKind = 'Mantra' | 'Shloka' | 'Stotram' | 'Chant' | 'Reflection'

export type DeityId =
  | 'ganesha'
  | 'shiva'
  | 'vishnu'
  | 'venkateswara'
  | 'narasimha'
  | 'lakshmi'
  | 'durga'
  | 'lalitha'
  | 'saraswati'
  | 'hanuman'
  | 'rama'
  | 'krishna'
  | 'subrahmanya'
  | 'surya'
  | 'ayyappa'
  | 'sai'
  | 'guru'
  | 'dattatreya'
  | 'navagraha'
  | 'tulasi'
  | 'universal'

export interface Deity {
  id: DeityId
  name: string
  telugu: string
  symbol: string
  accent: string
  soft: string
}

export interface Prayer {
  id: string
  title: string
  deity: string
  category: PrayerCategory
  /** Sanskrit / traditional lines in roman script */
  lines: string[]
  /** Traditional text in Telugu script, aligned with `lines` when available */
  teluguLines?: string[]
  teluguTitle?: string
  /** Plain English meaning — easy for daily reflection */
  meaning: string
  /** Short why-this-matters blurb */
  why: string
  benefits: string[]
  source?: string
  kind?: PrayerKind
  deityId?: DeityId
  occasion?: string
  featured?: boolean
  /** JavaScript weekdays: Sunday = 0 */
  weekday?: number[]
  /** Minutes to recite calmly */
  minutes: number
  /** Featured in the after-shower morning sequence */
  morningSequence?: number
  tags: string[]
}

export const DEITIES: Deity[] = [
  { id: 'ganesha', name: 'Ganesha', telugu: 'వినాయకుడు', symbol: 'గం', accent: '#F2A65A', soft: 'rgba(242,166,90,.16)' },
  { id: 'venkateswara', name: 'Venkateswara', telugu: 'వేంకటేశ్వరుడు', symbol: 'గో', accent: '#F4C95D', soft: 'rgba(244,201,93,.16)' },
  { id: 'shiva', name: 'Shiva', telugu: 'శివుడు', symbol: 'శి', accent: '#8EB8E5', soft: 'rgba(142,184,229,.16)' },
  { id: 'durga', name: 'Durga', telugu: 'దుర్గ', symbol: 'దు', accent: '#EE6C7A', soft: 'rgba(238,108,122,.16)' },
  { id: 'lakshmi', name: 'Lakshmi', telugu: 'లక్ష్మి', symbol: 'శ్రీ', accent: '#EFA6C6', soft: 'rgba(239,166,198,.16)' },
  { id: 'hanuman', name: 'Hanuman', telugu: 'హనుమాన్', symbol: 'రా', accent: '#F08A5D', soft: 'rgba(240,138,93,.16)' },
  { id: 'rama', name: 'Rama', telugu: 'శ్రీరాముడు', symbol: 'రా', accent: '#7CC6A6', soft: 'rgba(124,198,166,.16)' },
  { id: 'krishna', name: 'Krishna', telugu: 'కృష్ణుడు', symbol: 'కృ', accent: '#7A9DE8', soft: 'rgba(122,157,232,.16)' },
  { id: 'saraswati', name: 'Saraswati', telugu: 'సరస్వతి', symbol: 'ఐం', accent: '#D9D4F0', soft: 'rgba(217,212,240,.14)' },
  { id: 'subrahmanya', name: 'Subrahmanya', telugu: 'సుబ్రహ్మణ్యుడు', symbol: 'స', accent: '#F0B67F', soft: 'rgba(240,182,127,.16)' },
  { id: 'surya', name: 'Surya', telugu: 'సూర్యుడు', symbol: 'సూ', accent: '#F6C85F', soft: 'rgba(246,200,95,.16)' },
  { id: 'vishnu', name: 'Vishnu', telugu: 'విష్ణువు', symbol: 'ఓం', accent: '#61B6C8', soft: 'rgba(97,182,200,.16)' },
  { id: 'narasimha', name: 'Narasimha', telugu: 'నరసింహుడు', symbol: 'న', accent: '#D9824B', soft: 'rgba(217,130,75,.16)' },
  { id: 'lalitha', name: 'Lalitha', telugu: 'లలితా దేవి', symbol: 'హ్రీం', accent: '#D781B5', soft: 'rgba(215,129,181,.16)' },
  { id: 'ayyappa', name: 'Ayyappa', telugu: 'అయ్యప్ప', symbol: 'శ', accent: '#E2A95B', soft: 'rgba(226,169,91,.16)' },
  { id: 'sai', name: 'Sai Baba', telugu: 'సాయిబాబా', symbol: 'సా', accent: '#C6A15B', soft: 'rgba(198,161,91,.16)' },
  { id: 'guru', name: 'Guru', telugu: 'గురువు', symbol: 'గు', accent: '#B59BE0', soft: 'rgba(181,155,224,.16)' },
  { id: 'dattatreya', name: 'Dattatreya', telugu: 'దత్తాత్రేయుడు', symbol: 'ద', accent: '#D2A05D', soft: 'rgba(210,160,93,.16)' },
  { id: 'navagraha', name: 'Navagraha', telugu: 'నవగ్రహాలు', symbol: '✦', accent: '#A7A9C8', soft: 'rgba(167,169,200,.16)' },
  { id: 'tulasi', name: 'Tulasi', telugu: 'తులసి', symbol: 'తు', accent: '#75B798', soft: 'rgba(117,183,152,.16)' },
  { id: 'universal', name: 'Peace', telugu: 'శాంతి', symbol: 'ఓం', accent: '#C7B7E6', soft: 'rgba(199,183,230,.16)' },
]

export const CATEGORIES: { id: PrayerCategory | 'all'; label: string; emoji: string }[] = [
  { id: 'all', label: 'All', emoji: '✦' },
  { id: 'morning', label: 'Morning', emoji: '☼' },
  { id: 'daily', label: 'Daily', emoji: 'ఓం' },
  { id: 'protection', label: 'Protection', emoji: '◇' },
  { id: 'healing', label: 'Healing', emoji: '✚' },
  { id: 'devotional', label: 'Devotion', emoji: '♡' },
  { id: 'gratitude', label: 'Gratitude', emoji: '◌' },
  { id: 'evening', label: 'Evening', emoji: '◐' },
  { id: 'closing', label: 'Closing', emoji: '·' },
]

/**
 * Strong daily prayers for South Indian (Telugu / Kannada) household rhythm.
 * All content in English meanings; traditional mantras in clear roman script.
 */
const basePrayers: Prayer[] = [
  // ── Morning sequence (after shower) ──────────────────────────
  {
    id: 'karagre',
    title: 'Morning Hands Prayer',
    teluguTitle: 'కరదర్శనం',
    deity: 'Lakshmi · Saraswati · Govinda',
    deityId: 'universal',
    category: 'morning',
    kind: 'Shloka',
    lines: [
      'Karagre Vasate Lakshmi',
      'Karamadhye Saraswati',
      'Karamule Tu Govinda',
      'Prabhate Karadarshanam',
    ],
    teluguLines: [
      'కరాగ్రే వసతే లక్ష్మీః',
      'కరమధ్యే సరస్వతీ',
      'కరమూలే తు గోవిందః',
      'ప్రభాతే కరదర్శనం',
    ],
    meaning:
      'At the tips of the fingers dwells Lakshmi (prosperity). In the middle of the hand dwells Saraswati (wisdom). At the base of the hand dwells Govinda (the Divine). Looking at the hands each morning reminds us that every action today can carry blessing.',
    why: 'A classic first prayer of the day — simple, grounding, and perfect after bathing when you are clean and ready to begin.',
    benefits: ['Gratitude', 'Mindful start', 'Sacred intention'],
    source: 'Traditional morning prayer',
    minutes: 1,
    morningSequence: 1,
    featured: true,
    tags: ['morning', 'hands', 'daily'],
  },
  {
    id: 'ganesha-vakratunda',
    title: 'Ganesha — Clear the Path',
    teluguTitle: 'వక్రతుండ మహాకాయ',
    deity: 'Lord Ganesha',
    deityId: 'ganesha',
    category: 'daily',
    kind: 'Shloka',
    lines: [
      'Vakratunda Mahakaya',
      'Suryakoti Samaprabha',
      'Nirvighnam Kurume Deva',
      'Sarva Karyeshu Sarvada',
    ],
    teluguLines: [
      'వక్రతుండ మహాకాయ',
      'సూర్యకోటి సమప్రభ',
      'నిర్విఘ్నం కురు మే దేవ',
      'సర్వకార్యేషు సర్వదా',
    ],
    meaning:
      'O Lord with the curved trunk and mighty form, brilliant as a million suns — remove obstacles from all my sincere actions, always. Begin every important work by placing it at Ganesha’s feet.',
    why: 'In every South Indian home, Ganesha comes first. After a shower, this sets a clear, obstacle-free tone for the whole day.',
    benefits: ['Removes obstacles', 'New beginnings', 'Focus'],
    source: 'Traditional Ganesha shloka',
    minutes: 1,
    morningSequence: 2,
    featured: true,
    weekday: [3],
    tags: ['ganesha', 'morning', 'daily'],
  },
  {
    id: 'gayatri',
    title: 'Gayatri Mantra',
    teluguTitle: 'గాయత్రీ మంత్రం',
    deity: 'Divine Savitur (Sun Light)',
    deityId: 'surya',
    category: 'morning',
    kind: 'Mantra',
    lines: [
      'Om Bhur Bhuvah Svah',
      'Tat Savitur Varenyam',
      'Bhargo Devasya Dhimahi',
      'Dhiyo Yo Nah Prachodayat',
    ],
    teluguLines: [
      'ఓం భూర్భువః స్వః',
      'తత్సవితుర్వరేణ్యం',
      'భర్గో దేవస్య ధీమహి',
      'ధియో యో నః ప్రచోదయాత్',
    ],
    meaning:
      'We meditate on the most excellent light of the divine Creator who pervades earth, sky, and heaven. May that radiant light awaken and guide our intellect toward what is true and right.',
    why: 'One of the most loved Vedic prayers. Ideal after bathing, facing the morning light, for clarity and right judgement.',
    benefits: ['Clarity', 'Inner light', 'Right judgement'],
    source: 'Rigveda 3.62.10',
    minutes: 2,
    morningSequence: 3,
    featured: true,
    weekday: [0],
    tags: ['morning', 'sun', 'knowledge'],
  },
  {
    id: 'surya-namah',
    title: 'Surya — Light of the Day',
    teluguTitle: 'సూర్య నమస్కారం',
    deity: 'Lord Surya',
    deityId: 'surya',
    category: 'morning',
    kind: 'Mantra',
    lines: [
      'Om Suryaya Namah',
      'Om Adityaya Namah',
      'Om Bhaskaraya Namah',
      'Om Savitre Namah',
      'Om Ravaye Namah',
    ],
    teluguLines: [
      'ఓం సూర్యాయ నమః',
      'ఓం ఆదిత్యాయ నమః',
      'ఓం భాస్కరాయ నమః',
      'ఓం సవిత్రే నమః',
      'ఓం రవయే నమః',
    ],
    meaning:
      'A simple bow to the Sun — source of life, vitality, and consciousness. Aligns your inner light with the cosmic light and sets a clear intention for the hours ahead.',
    why: 'After a shower, standing near light or a window, this prayer awakens energy and gratitude for a new day.',
    benefits: ['Vitality', 'Gratitude', 'Daily intention'],
    minutes: 1,
    morningSequence: 4,
    featured: true,
    weekday: [0],
    tags: ['morning', 'sun', 'energy'],
  },
  {
    id: 'mrityunjaya',
    title: 'Maha Mrityunjaya',
    teluguTitle: 'మహామృత్యుంజయ మంత్రం',
    deity: 'Lord Shiva',
    deityId: 'shiva',
    category: 'healing',
    kind: 'Mantra',
    lines: [
      'Om Tryambakam Yajamahe',
      'Sugandhim Pushtivardhanam',
      'Urvarukamiva Bandhanan',
      'Mrityor Mukshiya Maamritat',
    ],
    teluguLines: [
      'ఓం త్ర్యంబకం యజామహే',
      'సుగంధిం పుష్టివర్ధనం',
      'ఉర్వారుకమివ బంధనాన్',
      'మృత్యోర్ముక్షీయ మామృతాత్',
    ],
    meaning:
      'We worship the three-eyed Lord who is fragrant and nourishes all beings. As a ripe cucumber is freed from its vine, free us from bondage and grant us the nectar of immortality — health, courage, and release from fear.',
    why: 'A powerful prayer for health and protection. Many Telugu and Kannada families keep this as a daily health mantra.',
    benefits: ['Healing', 'Protection', 'Courage'],
    source: 'Rigveda 7.59.12',
    minutes: 2,
    morningSequence: 5,
    featured: true,
    weekday: [1],
    tags: ['shiva', 'healing', 'protection'],
  },
  {
    id: 'venkateswara',
    title: 'Venkateswara Blessing',
    teluguTitle: 'వేంకటేశ్వర నామస్మరణ',
    deity: 'Lord Venkateswara (Balaji)',
    deityId: 'venkateswara',
    category: 'devotional',
    kind: 'Chant',
    lines: [
      'Om Namo Venkatesaya',
      'Srinivasa Govinda',
      'Sri Venkatesa Govinda',
      'Bhaktavatsala Govinda',
      'Govinda Hari Govinda',
      'Govinda! Govinda! Govinda!',
    ],
    teluguLines: [
      'ఓం నమో వేంకటేశాయ',
      'శ్రీనివాసా గోవింద',
      'శ్రీ వేంకటేశా గోవింద',
      'భక్తవత్సల గోవింద',
      'గోవిందా హరి గోవింద',
      'గోవిందా! గోవిందా! గోవిందా!',
    ],
    meaning:
      'A warm morning offering to Lord Venkateswara of Tirumala — deeply loved across Telugu homes and beyond. It asks for protection, steady work, family peace, and lasting bhakti.',
    why: 'The heart of many Telugu households—a simple namasmarana for daily darshan, even from afar.',
    benefits: ['Protection', 'Family peace', 'Devotion'],
    minutes: 2,
    morningSequence: 6,
    source: 'Popular Venkateswara and Govinda namasmarana',
    featured: true,
    weekday: [6],
    tags: ['vishnu', 'venkateswara', 'telugu', 'devotion'],
  },
  {
    id: 'sarve-bhavantu',
    title: 'Prayer for All Beings',
    teluguTitle: 'సర్వే భవంతు సుఖినః',
    deity: 'Universal Divine',
    deityId: 'universal',
    category: 'closing',
    kind: 'Shloka',
    lines: [
      'Sarve Bhavantu Sukhinah',
      'Sarve Santu Niramayah',
      'Sarve Bhadrani Pashyantu',
      'Ma Kashchid Duhkha Bhag Bhavet',
      'Om Shanti Shanti Shanti',
    ],
    teluguLines: [
      'సర్వే భవంతు సుఖినః',
      'సర్వే సంతు నిరామయాః',
      'సర్వే భద్రాణి పశ్యంతు',
      'మా కశ్చిద్ దుఃఖభాగ్భవేత్',
      'ఓం శాంతిః శాంతిః శాంతిః',
    ],
    meaning:
      'May all be happy. May all be free from illness. May all see what is auspicious. May no one suffer. Peace, peace, peace — in body, mind, and spirit.',
    why: 'A beautiful closing that turns prayer outward. Ends your morning practice with compassion for the whole world.',
    benefits: ['Compassion', 'Peace', 'Universal goodwill'],
    source: 'Traditional universal prayer',
    minutes: 1,
    morningSequence: 7,
    featured: true,
    tags: ['closing', 'peace', 'gratitude'],
  },

  // ── Library ──────────────────────────────────────────────────
  {
    id: 'ganesha-daily',
    title: 'Daily Devotion to Ganesha',
    deity: 'Lord Ganesha',
    category: 'daily',
    lines: [
      'Om Gam Ganapataye Namah',
      'Remover of obstacles, Lord of new beginnings,',
      'I place this day at your feet.',
      'Clear my path of what no longer serves.',
      'Open the doors that are meant for me.',
      'Let wisdom guide every step I take.',
    ],
    meaning:
      'A heartfelt English devotion paired with the seed mantra Om Gam Ganapataye Namah. Ideal before leaving home or starting work.',
    why: 'Short enough for busy mornings; strong enough to reset the mind.',
    benefits: ['Removes obstacles', 'Wisdom', 'Fresh start'],
    minutes: 1,
    tags: ['ganesha', 'daily'],
  },
  {
    id: 'shiva-panchakshari',
    title: 'Om Namah Shivaya',
    deity: 'Lord Shiva',
    category: 'devotional',
    lines: [
      'Om Namah Shivaya',
      'Om Namah Shivaya',
      'Om Namah Shivaya',
      'I bow to the auspicious One within and without.',
      'I release what I cannot control.',
      'I rest in Your stillness.',
    ],
    meaning:
      'The five-syllable mantra of Shiva. Namah Shivaya means “I bow to Shiva” — the pure, auspicious consciousness at the heart of all things. Especially beloved in Karnataka’s Shaiva tradition.',
    why: 'Simple to repeat. Deepens with every round. Excellent for calm focus after bathing.',
    benefits: ['Peace', 'Release', 'Inner stillness'],
    minutes: 3,
    tags: ['shiva', 'kannada', 'mantra'],
  },
  {
    id: 'hanuman-protection',
    title: 'Hanuman Protection',
    deity: 'Lord Hanuman',
    category: 'protection',
    lines: [
      'Om Han Hanumate Namah',
      'Mighty Hanuman, son of the wind,',
      'wrap me in your protective grace.',
      'Let no harm touch me.',
      'Let no fear shake me.',
      'I walk under the shelter of your strength.',
    ],
    meaning:
      'Invokes Hanuman’s courage and protection. A spiritual shield against fear, doubt, and negative influence — popular across Andhra, Telangana, and Karnataka.',
    why: 'Recite when you need courage for a hard day, travel, or difficult conversations.',
    benefits: ['Courage', 'Protection', 'Removes fear'],
    minutes: 1,
    tags: ['hanuman', 'protection'],
  },
  {
    id: 'hanuman-chalisa-open',
    title: 'Hanuman Chalisa — Opening',
    deity: 'Lord Hanuman',
    category: 'devotional',
    lines: [
      'Shri Guru Charan Saroj Raj',
      'Nij Man Mukur Sudhari',
      'Baranau Raghubar Bimal Jasu',
      'Jo Dayaku Phal Chari',
    ],
    meaning:
      'With the dust of the Guru’s lotus feet, I clean the mirror of my mind. I describe the pure glory of Raghubar (Rama), which grants the four fruits of life.',
    why: 'The opening doha of the Hanuman Chalisa prepares humility before courage. A strong Tuesday practice.',
    benefits: ['Humility', 'Courage', 'Devotion'],
    source: 'Hanuman Chalisa · opening doha',
    minutes: 1,
    tags: ['hanuman', 'tuesday'],
  },
  {
    id: 'lakshmi-shreem',
    title: 'Lakshmi — Graceful Abundance',
    deity: 'Goddess Lakshmi',
    category: 'gratitude',
    lines: [
      'Om Shreem Mahalakshmiyei Namah',
      'Goddess of abundance, I open my heart to receive Your blessings —',
      'not only of wealth, but of love, wisdom, health, and peace.',
      'May my cup overflow so I may share with all beings.',
    ],
    meaning:
      'Invites Lakshmi’s grace with gratitude, cleanliness, and dharmic intention. Abundance here means a full life, not only money.',
    why: 'Beautiful after a clean home and body — Lakshmi is said to love purity and order.',
    benefits: ['Prosperity', 'Gratitude', 'Generosity'],
    minutes: 1,
    tags: ['lakshmi', 'friday', 'abundance'],
  },
  {
    id: 'saraswati-vandana',
    title: 'Saraswati Vandana',
    deity: 'Goddess Saraswati',
    category: 'morning',
    lines: [
      'Ya Kundendu Tusharahara Dhavala',
      'Ya Shubhra Vastravrita',
      'Ya Veena Varadanda Manditakara',
      'Ya Shveta Padmasana',
      'Ya Brahmachyuta Shankara Prabhritibhir',
      'Devaih Sada Vandita',
      'Sa Mam Patu Saraswati Bhagavati',
      'Nihshesha Jadyapaha',
    ],
    meaning:
      'May Goddess Saraswati — radiant as jasmine, moon, and snow, clothed in white, holding the veena, seated on a white lotus, always worshipped by Brahma, Vishnu, and Shiva — protect me and remove all dullness of mind.',
    why: 'Ideal before study, important calls, or any work that needs a clear mind.',
    benefits: ['Learning', 'Clear expression', 'Creative focus'],
    source: 'Traditional Saraswati Vandana',
    minutes: 2,
    tags: ['saraswati', 'knowledge', 'morning'],
  },
  {
    id: 'durga-protection',
    title: 'Durga — Inner Strength',
    deity: 'Goddess Durga',
    category: 'protection',
    lines: [
      'Om Dum Durgayei Namah',
      'Divine Mother, warrior of light,',
      'awaken the strength that already lives within me.',
      'Let me face every challenge with Your fierce grace.',
      'I am protected. I am strong. I am Yours.',
    ],
    meaning:
      'Invokes Durga’s protective power — courage without cruelty, boundaries without hardness. A prayer for strength when life feels heavy.',
    why: 'Especially meaningful during Navaratri, or any day you need fierce gentleness.',
    benefits: ['Strength', 'Protection', 'Clear boundaries'],
    minutes: 1,
    tags: ['durga', 'protection'],
  },
  {
    id: 'vishnu-narayana',
    title: 'Om Namo Narayanaya',
    deity: 'Lord Vishnu',
    category: 'devotional',
    lines: [
      'Om Namo Narayanaya',
      'Om Namo Narayanaya',
      'Om Namo Narayanaya',
      'Preserver of all worlds, steady my heart.',
      'Protect what is good. Restore what is broken.',
      'Let me walk in dharma today.',
    ],
    meaning:
      'A simple, profound Vishnu mantra. Narayana is the resting place of all beings. Repetition brings stability, protection, and peace.',
    why: 'Short enough to repeat on a walk or while breathing slowly after prayer.',
    benefits: ['Peace', 'Stability', 'Protection'],
    minutes: 2,
    tags: ['vishnu', 'peace'],
  },
  {
    id: 'krishna-joy',
    title: 'Krishna’s Joy',
    deity: 'Lord Krishna',
    category: 'devotional',
    lines: [
      'Om Namo Bhagavate Vasudevaya',
      'Beloved Krishna, flute player of Vrindavan,',
      'teach me to find joy in every moment.',
      'Let my heart dance with devotion.',
      'Let my life become a song of love for the Divine.',
    ],
    meaning:
      'Awakens bhakti — loving devotion — and the ability to see divine play even in ordinary life. Uplifts the spirit and softens the heart.',
    why: 'When the day feels dry or heavy, this prayer returns colour to the heart.',
    benefits: ['Joy', 'Devotion', 'Heart opening'],
    minutes: 1,
    tags: ['krishna', 'joy'],
  },
  {
    id: 'hare-krishna',
    title: 'Hare Krishna Maha-Mantra',
    deity: 'Krishna & Rama',
    category: 'devotional',
    lines: [
      'Hare Krishna Hare Krishna',
      'Krishna Krishna Hare Hare',
      'Hare Rama Hare Rama',
      'Rama Rama Hare Hare',
    ],
    meaning:
      'A loving call to the Divine. Hare addresses divine energy; Krishna is the all-attractive; Rama is the source of spiritual joy. Repetition centres the mind in remembrance.',
    why: 'Easy to chant while walking, sitting, or after the main morning sequence.',
    benefits: ['Devotion', 'Focus', 'Joy'],
    source: 'Kali-Santarana Upanishad tradition',
    minutes: 3,
    tags: ['krishna', 'rama', 'mantra'],
  },
  {
    id: 'guru-stotram',
    title: 'Guru Stotram',
    deity: 'The Divine Guru',
    category: 'morning',
    lines: [
      'Gurur Brahma Gurur Vishnuh',
      'Gurur Devo Maheshvarah',
      'Guruh Sakshat Parabrahma',
      'Tasmai Shri Gurave Namah',
    ],
    meaning:
      'The Guru is Brahma (creator), Vishnu (preserver), and Maheshvara (transformer) — and the direct presence of the highest reality. I bow to that sacred teacher, within and without.',
    why: 'Honours teachers, parents, and the inner guide. A respectful morning offering.',
    benefits: ['Humility', 'Wisdom', 'Reverence'],
    source: 'Traditional Guru Stotram',
    minutes: 1,
    tags: ['guru', 'morning', 'knowledge'],
  },
  {
    id: 'asato-ma',
    title: 'Asato Ma — From Darkness to Light',
    deity: 'Universal Divine',
    category: 'evening',
    lines: [
      'Asato Ma Sadgamaya',
      'Tamaso Ma Jyotirgamaya',
      'Mrityor Ma Amritam Gamaya',
      'Om Shanti Shanti Shanti',
    ],
    meaning:
      'Lead me from the unreal to the Real. From darkness to light. From death to immortality. Peace, peace, peace.',
    why: 'A profound evening or closing prayer when you want truth more than comfort.',
    benefits: ['Truth', 'Inner light', 'Spiritual clarity'],
    source: 'Brihadaranyaka Upanishad 1.3.28',
    minutes: 1,
    tags: ['evening', 'peace', 'knowledge'],
  },
  {
    id: 'purnamadah',
    title: 'Purnamadah — Wholeness',
    deity: 'The Absolute',
    category: 'evening',
    lines: [
      'Om Purnamadah Purnamidam',
      'Purnat Purnamudachyate',
      'Purnasya Purnamadaya',
      'Purnamevavashishyate',
      'Om Shanti Shanti Shanti',
    ],
    meaning:
      'That is whole; this is whole. From wholeness, wholeness arises. When wholeness is taken from wholeness, wholeness alone remains. A contemplation of complete divine fullness.',
    why: 'Restores a sense that nothing essential is missing — a deep evening medicine for restlessness.',
    benefits: ['Contentment', 'Wholeness', 'Peace'],
    source: 'Isha Upanishad · invocation',
    minutes: 2,
    tags: ['evening', 'peace'],
  },
  {
    id: 'evening-shiva',
    title: 'Evening Peace',
    deity: 'Lord Shiva',
    category: 'evening',
    lines: [
      'Om Namah Shivaya',
      'I release the weight of this day.',
      'All that was done, all that was left undone,',
      'I surrender to the Divine.',
      'May peace fill my being as I rest in Your presence.',
    ],
    meaning:
      'An evening surrender to Shiva, the great transformer. Releases mental tension so the night can be peaceful.',
    why: 'Pair with the morning sequence for a full day of spiritual bookends.',
    benefits: ['Deep peace', 'Release of stress', 'Better rest'],
    minutes: 1,
    tags: ['evening', 'shiva', 'peace'],
  },
  {
    id: 'lunar-peace',
    title: 'Lunar Peace',
    deity: 'Chandra Deva',
    category: 'evening',
    lines: [
      'Om Chandraya Namah',
      'Gentle moon, ruler of tides and emotions,',
      'calm the waters of my mind.',
      'Let Your silvery light soothe every restless thought.',
      'In Your cool presence, I find stillness.',
    ],
    meaning:
      'Invokes the Moon’s calming influence on mind and emotion. Especially powerful on full-moon nights.',
    why: 'When the mind is busy at night, this softens the waves.',
    benefits: ['Emotional calm', 'Restful sleep', 'Stillness'],
    minutes: 1,
    tags: ['evening', 'moon', 'peace'],
  },
  {
    id: 'shani-grace',
    title: 'Shani’s Grace',
    deity: 'Lord Shani',
    category: 'devotional',
    lines: [
      'Om Sham Shanicharaya Namah',
      'Lord of karma, patient teacher,',
      'I honour the lessons You bring.',
      'Grant me strength to walk through difficulty with grace.',
      'May Your justice be tempered with mercy,',
      'and Your discipline become my freedom.',
    ],
    meaning:
      'A respectful prayer to Saturn’s energy — patience, honesty, and steady effort. Transforms hardship into wisdom rather than bitterness.',
    why: 'Especially supportive on Saturdays, or during long, testing periods of life.',
    benefits: ['Patience', 'Karmic healing', 'Steadiness'],
    minutes: 1,
    tags: ['shani', 'saturday', 'protection'],
  },
  {
    id: 'ancestral',
    title: 'Ancestral Blessing',
    deity: 'Pitrs (Ancestors)',
    category: 'devotional',
    lines: [
      'Om Pitrubhyam Namah',
      'Blessed ancestors, I honour your journey',
      'and the gift of life you passed to me.',
      'May your wisdom guide my path.',
      'May your blessings flow through our family.',
      'I carry you with love and gratitude.',
    ],
    meaning:
      'Connects you to lineage and gratitude for those who came before. Rooted, humble, and deeply South Indian in spirit during Pitru Paksha and beyond.',
    why: 'A short weekly or new-moon practice to keep family roots alive in the heart.',
    benefits: ['Rootedness', 'Gratitude', 'Lineage peace'],
    minutes: 1,
    tags: ['ancestors', 'family'],
  },
  {
    id: 'forgiveness',
    title: 'Forgiveness Practice',
    deity: 'Lord Vishnu',
    category: 'healing',
    lines: [
      'Om Namo Narayanaya',
      'Preserver of all worlds,',
      'I release resentment from my heart.',
      'I forgive myself for my mistakes.',
      'I forgive others for their unknowing.',
      'Let Your grace restore every bond within and without.',
    ],
    meaning:
      'A healing prayer for self-forgiveness and releasing others. Works with Vishnu’s preserving energy to restore harmony.',
    why: 'When the heart feels tight from conflict or regret, this softens the knot.',
    benefits: ['Emotional healing', 'Forgiveness', 'Inner peace'],
    minutes: 2,
    tags: ['healing', 'vishnu', 'peace'],
  },
  {
    id: 'healing-light',
    title: 'Healing Light',
    deity: 'Lord Dhanvantari',
    category: 'healing',
    lines: [
      'Om Dhanvantaraye Namah',
      'Divine physician of the cosmos,',
      'flow through every cell of my being.',
      'Restore what has been depleted.',
      'Heal what has been wounded.',
      'Renew my body, mind, and spirit.',
    ],
    meaning:
      'Invokes Dhanvantari, celestial healer and father of Ayurveda. Channels healing intention for body and mind.',
    why: 'Supportive during illness, recovery, or when energy is low.',
    benefits: ['Healing', 'Restoration', 'Emotional balance'],
    minutes: 1,
    tags: ['healing', 'health'],
  },
  {
    id: 'surrender',
    title: 'Surrender Prayer',
    deity: 'Universal Divine',
    category: 'closing',
    lines: [
      'Om',
      'I surrender all that I am,',
      'all that I have been,',
      'all that I will be.',
      'Not my will, but Thy will.',
      'I release control. I trust the unfolding.',
      'I am held in the arms of the Infinite.',
      'Om Shanti Shanti Shanti',
    ],
    meaning:
      'The ultimate prayer of surrender — releasing attachment to outcomes and trusting the divine plan. Brings deep peace and freedom from anxiety.',
    why: 'Use when worry is loud. Let the words be slow and complete.',
    benefits: ['Deep peace', 'Release of control', 'Trust'],
    minutes: 2,
    tags: ['closing', 'peace', 'surrender'],
  },
  {
    id: 'brahma-murari',
    title: 'Brahma Murari — Morning Guardians',
    deity: 'Trinity & Planetary Guardians',
    category: 'morning',
    lines: [
      'Brahma Murari Tripurantakari',
      'Bhanuh Shashi Bhumisuto Budhashcha',
      'Gurushcha Shukrah Shani Rahu Ketavah',
      'Kurvantu Sarve Mama Suprabhatam',
    ],
    meaning:
      'May Brahma, Vishnu, Shiva (slayer of the three cities), the Sun, Moon, Mars, Mercury, Jupiter, Venus, Saturn, Rahu, and Ketu — all grant me an auspicious morning.',
    why: 'A traditional South Indian morning verse asking the whole cosmic order for a blessed day.',
    benefits: ['Auspicious start', 'Protection', 'Morning rhythm'],
    source: 'Traditional Suprabhatam verse',
    minutes: 1,
    tags: ['morning', 'south-india'],
  },
  {
    id: 'rama-raksha',
    title: 'Rama — Steady Strength',
    deity: 'Lord Rama',
    category: 'protection',
    lines: [
      'Sri Rama Rama Rameti',
      'Rame Rame Manorame',
      'Sahasranama Tattulyam',
      'Rama Nama Varanane',
      'O Rama, let Your name be my shield today.',
      'Grant me truth in speech and courage in duty.',
    ],
    meaning:
      'The name of Rama is praised as equal to a thousand names of the Divine. It steadies the mind in dharma — right action with a pure heart.',
    why: 'A strong protective remembrance for honest work and family duty.',
    benefits: ['Protection', 'Dharma', 'Mental strength'],
    source: 'From Vishnu Sahasranama tradition',
    minutes: 1,
    tags: ['rama', 'protection'],
  },
  {
    id: 'tulasi-prayer',
    title: 'Tulasi Gratitude',
    deity: 'Goddess Tulasi',
    category: 'gratitude',
    lines: [
      'Om Tulasyai Namah',
      'Sacred Tulasi, beloved of Vishnu,',
      'I honour the life that grows quietly in our homes.',
      'May purity, health, and devotion take root in me',
      'as surely as you take root in the earth.',
    ],
    meaning:
      'A gentle prayer to Tulasi, the sacred plant of countless Telugu and Kannada courtyards. Symbol of purity, devotion, and daily care.',
    why: 'If you water a tulasi plant in the morning, recite this as you do.',
    benefits: ['Purity', 'Devotion', 'Home blessing'],
    minutes: 1,
    tags: ['tulasi', 'home', 'gratitude'],
  },
  {
    id: 'annapurna',
    title: 'Annapurna — Food as Blessing',
    deity: 'Goddess Annapurna',
    category: 'gratitude',
    lines: [
      'Om Annapurnayai Namah',
      'Mother who nourishes the world,',
      'I receive this food as Your grace.',
      'May it strengthen body and mind for dharma.',
      'May no one near me go hungry in body or spirit.',
    ],
    meaning:
      'Gratitude before meals — remembering food as divine gift, not mere fuel. Annapurna is the mother who feeds all beings.',
    why: 'A short prayer before breakfast completes the after-shower morning rhythm beautifully.',
    benefits: ['Gratitude', 'Mindful eating', 'Compassion'],
    minutes: 1,
    tags: ['food', 'gratitude', 'home'],
  },
  {
    id: 'ayyappa',
    title: 'Ayyappa Refuge',
    deity: 'Lord Ayyappa',
    category: 'devotional',
    lines: [
      'Swamiye Saranam Ayyappa',
      'Swamiye Saranam Ayyappa',
      'Lord of Dharma, son of Shiva and Mohini,',
      'I take refuge in Your discipline and grace.',
      'Keep my mind pure, my habits clean,',
      'and my heart firm in truth.',
    ],
    meaning:
      'A beloved South Indian call of refuge. Ayyappa represents disciplined devotion, purity, and the strength of a focused vow.',
    why: 'Meaningful for devotees and anyone who wants a cleaner, more disciplined life rhythm.',
    benefits: ['Discipline', 'Purity', 'Refuge'],
    minutes: 1,
    tags: ['ayyappa', 'south-india', 'devotion'],
  },
  {
    id: 'lalitha',
    title: 'Lalitha — Divine Mother',
    deity: 'Goddess Lalitha',
    category: 'devotional',
    lines: [
      'Om Aim Hreem Shreem',
      'Shri Lalitha Tripurasundaryai Namah',
      'Divine Mother, beauty of the three worlds,',
      'awaken grace, clarity, and love within me.',
      'Let every harsh edge soften in Your presence.',
    ],
    meaning:
      'A gentle invocation of Lalitha Tripurasundari — the radiant Divine Mother of Sri Vidya tradition, cherished in South India.',
    why: 'For days that need softness, beauty, and inner dignity.',
    benefits: ['Grace', 'Softness', 'Inner beauty'],
    minutes: 1,
    tags: ['lalitha', 'devotion', 'mother'],
  },
  {
    id: 'morning-gratitude-en',
    title: 'Simple Morning Gratitude',
    deity: 'Universal Divine',
    category: 'morning',
    lines: [
      'Thank You for this body, washed and ready.',
      'Thank You for this breath, steady and free.',
      'Thank You for this mind, able to choose kindness.',
      'Thank You for family, work, and the gift of another day.',
      'May I use this day well.',
      'Om Shanti Shanti Shanti',
    ],
    meaning:
      'A fully English prayer for anyone who wants sincerity without long Sanskrit. Perfect after a shower when the body feels renewed.',
    why: 'When you have only one minute, this still counts as true prayer.',
    benefits: ['Gratitude', 'Presence', 'Gentle start'],
    minutes: 1,
    tags: ['morning', 'english', 'easy'],
  },
]

export const prayers: Prayer[] = [...basePrayers, ...expandedPrayers]

export function getDeityMeta(prayer: Prayer): Deity {
  const explicit = prayer.deityId && DEITIES.find((deity) => deity.id === prayer.deityId)
  if (explicit) return explicit
  const tagged = DEITIES.find((deity) => prayer.tags.includes(deity.id))
  return tagged ?? DEITIES[DEITIES.length - 1]
}

export function getPrayersByDeity(deityId: DeityId | 'all'): Prayer[] {
  if (deityId === 'all') return prayers
  return prayers.filter((prayer) => getDeityMeta(prayer).id === deityId)
}

export function getFeaturedPrayers(): Prayer[] {
  return prayers.filter((prayer) => prayer.featured).slice(0, 12)
}

export function getWeekdayPrayers(day = new Date().getDay()): Prayer[] {
  const dayMatches = prayers.filter((prayer) => prayer.weekday?.includes(day))
  if (dayMatches.length) return dayMatches
  const fallback: Record<number, DeityId[]> = {
    0: ['surya'],
    1: ['shiva'],
    2: ['hanuman', 'subrahmanya'],
    3: ['ganesha'],
    4: ['guru', 'sai', 'vishnu'],
    5: ['lakshmi', 'durga'],
    6: ['venkateswara', 'navagraha', 'ayyappa'],
  }
  return prayers
    .filter((prayer) => fallback[day]?.includes(getDeityMeta(prayer).id))
    .slice(0, 6)
}

export function getMorningSequence(): Prayer[] {
  return prayers
    .filter((p) => p.morningSequence != null)
    .sort((a, b) => (a.morningSequence ?? 0) - (b.morningSequence ?? 0))
}

export function getPrayerById(id: string): Prayer | undefined {
  return prayers.find((p) => p.id === id)
}

export function getPrayersByCategory(category: PrayerCategory | 'all'): Prayer[] {
  if (category === 'all') return prayers
  return prayers.filter((p) => p.category === category)
}

export function searchPrayers(query: string): Prayer[] {
  const q = query.trim().toLowerCase()
  if (!q) return prayers
  return prayers.filter(
    (p) =>
      p.title.toLowerCase().includes(q) ||
      p.teluguTitle?.includes(q) ||
      p.deity.toLowerCase().includes(q) ||
      p.meaning.toLowerCase().includes(q) ||
      p.tags.some((t) => t.includes(q)) ||
      p.lines.some((l) => l.toLowerCase().includes(q)) ||
      p.teluguLines?.some((line) => line.includes(q)),
  )
}

export const MORNING_TOTAL_MINUTES = getMorningSequence().reduce((sum, p) => sum + p.minutes, 0)

export function validatePrayerCatalog(): string[] {
  const issues: string[] = []
  const ids = new Set<string>()
  const sequenceNumbers = new Set<number>()

  for (const prayer of prayers) {
    if (ids.has(prayer.id)) issues.push(`Duplicate prayer id: ${prayer.id}`)
    ids.add(prayer.id)
    if (!prayer.lines.length) issues.push(`Prayer has no lines: ${prayer.id}`)
    if (prayer.teluguLines && prayer.teluguLines.length !== prayer.lines.length) {
      issues.push(`Telugu/Roman verse count differs: ${prayer.id}`)
    }
    if (prayer.morningSequence != null) {
      if (sequenceNumbers.has(prayer.morningSequence)) {
        issues.push(`Duplicate morning sequence number: ${prayer.morningSequence}`)
      }
      sequenceNumbers.add(prayer.morningSequence)
    }
  }
  return issues
}
