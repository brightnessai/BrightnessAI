// All copy for the AI Creator & Digital Commerce Professional Program page.
// Edit text here — the page components only handle layout.

const aiCreatorProgram = {
  slug: 'aicourse',
  title: 'AI Creator & Digital Commerce Professional Program',
  shortTitle: 'AI Creator & Digital Commerce',
  poweredBy: 'AlmondAI Technologies',
  tagline: ['Create with AI.', 'Market with Strategy.', 'Sell with Confidence.'],
  summary:
    'A practical, industry-oriented 90-day program to master AI-powered creative production, video advertising, digital marketing, e-commerce and online product selling.',
  overview: [
    'The AI Creator & Digital Commerce Professional Program is a practical, industry-oriented 90-day training program designed to help students develop skills in AI-powered creative production, video advertising, digital marketing, e-commerce and online product selling.',
    'Students learn to create professional marketing content using AI tools, promote products through digital platforms, build an online store and execute a real-world product marketing campaign.',
  ],

  pricing: {
    original: 40000,
    discounted: 16000,
    discountPercent: 60,
    currency: 'INR',
    offerLabel: 'Special Discount Offer',
  },

  almondAI: {
    url: 'https://almondai.com/',
    name: 'AlmondAI',
    subtitle: 'AI Creative Studio',
    description:
      'Primary hands-on platform for AI image and video creation throughout the program. Students use AlmondAI to practise AI-powered creative production and create marketing assets for real-world applications.',
    usage: [
      { month: 'Month 1', text: 'AI images, product visuals, promotional creatives and brand assets.' },
      { month: 'Month 2', text: 'AI video clips, product promotional videos and advertising content.' },
      { month: 'Month 3', text: 'Use AI-generated images and videos in social media campaigns, product promotions and e-commerce listings.' },
    ],
  },

  stats: [
    { value: 90, suffix: '', label: 'Days of training' },
    { value: 36, suffix: '', label: 'Live training hours' },
    { value: 45, suffix: '', label: 'Minutes per live class' },
    { value: 70, suffix: '%', label: 'Practical learning' },
  ],

  details: [
    { key: 'duration', label: 'Duration', value: '90 Days' },
    { key: 'mode', label: 'Mode', value: '100% Online – Live Classes' },
    { key: 'eligibility', label: 'Eligibility', value: '12th Pass, Graduates, Freshers & Beginners' },
    { key: 'prior', label: 'Prior knowledge', value: 'Basic computer knowledge' },
    { key: 'class', label: 'Class duration', value: '45 minutes' },
    { key: 'schedule', label: 'Schedule', value: 'Monday to Thursday' },
    { key: 'live', label: 'Live training', value: '36 Hours' },
    { key: 'approach', label: 'Learning approach', value: '70% Practical, 30% Theory' },
    { key: 'platform', label: 'Training platform', value: 'AlmondAI & other industry tools' },
  ],

  learningFormat: [
    { key: 'live', title: 'Live instructor-led sessions' },
    { key: 'recorded', title: 'Recorded classes' },
    { key: 'assignments', title: 'Guided assignments' },
    { key: 'practice', title: 'Independent practice' },
    { key: 'projects', title: 'Weekly project submissions' },
    { key: 'feedback', title: 'Trainer feedback' },
    { key: 'support', title: 'Online doubt support' },
  ],
  practiceNote:
    'Friday, Saturday and Sunday are reserved for independent practice, assignments, project development and recorded revision. These are not scheduled live-class days.',

  months: [
    {
      id: 'm1',
      label: 'Month 1',
      weeks: 'Weeks 1–4',
      title: 'AI Image Generation & Creative Design',
      short: 'Create',
      color: '#6C63FF',
      description:
        'Learn to create professional AI images, product photography, advertising creatives and brand designs.',
      modules: [
        {
          week: 1,
          title: 'Generative AI & Prompt Engineering',
          topics: [
            'Introduction to Generative AI and AI image models',
            'Text-to-image and image-to-image generation',
            'Prompt engineering fundamentals',
            'Using ChatGPT and Google Gemini',
            'Lighting, composition and camera concepts',
          ],
        },
        {
          week: 2,
          title: 'AI Product Photography',
          topics: [
            'AI-powered product photography',
            'Background replacement and product enhancement',
            'Lifestyle product images',
            'Commercial and e-commerce photography',
          ],
        },
        {
          week: 3,
          title: 'AI Advertising & Creative Design',
          topics: [
            'Instagram and Facebook advertising creatives',
            'Posters, banners and YouTube thumbnails',
            'Typography and visual communication',
            'Branding and visual identity',
          ],
        },
        {
          week: 4,
          title: 'Professional Creative Production',
          topics: [
            'Packaging designs and product mockups',
            'Digital catalogues',
            'Brand guidelines',
            'Batch creative production and commercial workflows',
          ],
        },
      ],
      outcomes: [
        { count: 20, label: 'AI-generated images' },
        { count: 10, label: 'Product photographs' },
        { count: 10, label: 'Advertising creatives' },
        { count: 1, label: 'Product catalogue' },
        { count: 1, label: 'Brand identity project' },
      ],
    },
    {
      id: 'm2',
      label: 'Month 2',
      weeks: 'Weeks 5–8',
      title: 'AI Video Generation & Video Advertising',
      short: 'Produce',
      color: '#FF6584',
      description:
        'Learn to produce AI-powered promotional videos, product commercials, social media reels and video advertisements.',
      modules: [
        {
          week: 5,
          title: 'AI Video Generation Fundamentals',
          topics: [
            'Introduction to AI video generation',
            'Text-to-video and image-to-video',
            'Video prompting techniques',
            'Camera movements and scene creation',
            'Product and visual consistency',
          ],
        },
        {
          week: 6,
          title: 'Product Video Production',
          topics: [
            'AI product showcase videos',
            'Cinematic product commercials',
            'Product demonstrations',
            'Storyboarding and scene-by-scene production',
          ],
        },
        {
          week: 7,
          title: 'AI Voiceover & Video Editing',
          topics: [
            'AI voiceovers in Hindi and English',
            'Talking avatars and lip-sync',
            'Background music and sound effects',
            'Subtitles, captions and video editing',
          ],
        },
        {
          week: 8,
          title: 'Social Media Video Advertising',
          topics: [
            'UGC-style advertising videos',
            'Promotional videos and storytelling',
            'Instagram Reels and YouTube Shorts',
            'Creative variations and A/B testing',
          ],
        },
      ],
      outcomes: [
        { count: 10, label: 'AI video clips' },
        { count: 5, label: 'Social media reels' },
        { count: 3, label: 'Product promotional videos' },
        { count: 2, label: 'Voiceover advertisements' },
        { count: 1, label: 'Professional 30-second commercial' },
      ],
    },
    {
      id: 'm3',
      label: 'Month 3',
      weeks: 'Weeks 9–12',
      title: 'Digital Marketing, E-Commerce & Product Selling',
      short: 'Sell',
      color: '#2DD4BF',
      description:
        'Learn how to promote products, manage digital campaigns, build an online store and understand the complete product-selling process.',
      modules: [
        {
          week: 9,
          title: 'Digital Marketing Fundamentals',
          topics: [
            'Digital marketing fundamentals',
            'Customer personas and buyer behaviour',
            'Market and competitor research',
            'Product selection and pricing',
            'Profit margins and sales funnels',
          ],
        },
        {
          week: 10,
          title: 'Social Media & Organic Marketing',
          topics: [
            'Instagram business account setup',
            'Facebook business page',
            'Meta Business Suite',
            'Social media content calendar',
            'Organic marketing and social SEO',
            'WhatsApp Business and customer engagement',
          ],
        },
        {
          week: 11,
          title: 'Paid Advertising & Performance Marketing',
          topics: [
            'Meta Ads Manager',
            'Campaign objectives and audience targeting',
            'Custom and lookalike audiences',
            'Advertising budgets',
            'Google Ads and keyword research',
            'Conversion tracking and A/B testing',
            'Campaign optimization',
          ],
        },
        {
          week: 12,
          title: 'E-Commerce & Product Selling',
          topics: [
            'E-commerce business fundamentals',
            'Shopify store creation',
            'Product listings and descriptions',
            'Payment and order workflows',
            'Landing pages and lead generation',
            'Remarketing and customer retention',
            'ROAS, CTR, CPC and CAC',
            'Final product-selling campaign',
          ],
        },
      ],
      outcomes: [
        { count: null, label: 'Instagram business account' },
        { count: null, label: 'Facebook business page' },
        { count: null, label: 'WhatsApp Business setup' },
        { count: null, label: 'Demo e-commerce store' },
        { count: 5, label: 'Product listings' },
        { count: 1, label: 'Meta advertising campaign' },
        { count: 1, label: 'Google advertising campaign' },
        { count: 1, label: 'Product marketing & performance report' },
      ],
    },
  ],

  tools: [
    { category: 'Primary AI platform', items: ['AlmondAI'] },
    { category: 'AI assistants', items: ['ChatGPT', 'Google Gemini'] },
    { category: 'AI image & design', items: ['Adobe Firefly', 'Canva', 'Photoroom', 'Adobe Photoshop'] },
    { category: 'AI video generation', items: ['Google Veo', 'Kling', 'Runway'] },
    { category: 'Voice & editing', items: ['ElevenLabs', 'CapCut'] },
    { category: 'Digital marketing', items: ['Meta Ads Manager', 'Meta Business Suite', 'Google Ads'] },
    { category: 'Analytics', items: ['Google Analytics 4', 'Google Search Console'] },
    { category: 'E-commerce', items: ['Shopify', 'Google Sheets'] },
    { category: 'Customer communication', items: ['WhatsApp Business'] },
  ],
  toolsNote: 'Tools and subscriptions may be subject to availability and separate charges.',

  projects: [
    {
      title: 'AI Product Creative Studio',
      tasks: [
        'Create 10 product photographs.',
        'Design 5 advertising creatives.',
        'Create packaging mockups and a product catalogue.',
        'Develop a brand identity.',
      ],
    },
    {
      title: 'AI Video Advertisement Studio',
      tasks: [
        'Produce 3 promotional videos.',
        'Create 5 social media reels.',
        'Produce one commercial advertisement.',
        'Add AI voiceovers and advertising variations.',
      ],
    },
    {
      title: 'E-Commerce Business Launch',
      tasks: [
        'Build a demo online store.',
        'Create 5 product listings.',
        'Prepare product descriptions and images.',
        'Set up a customer enquiry workflow.',
      ],
    },
    {
      title: 'Real Product Marketing & Selling Campaign',
      capstone: true,
      tasks: [
        'Select a real product.',
        'Research target customers and competitors.',
        'Create AI-powered product advertisements.',
        'Execute Meta and Google advertising campaigns.',
        'Track enquiries, leads and campaign performance.',
        'Prepare a final marketing and selling report.',
      ],
    },
  ],

  assessment: [
    { label: 'AI Image Generation', weight: 15 },
    { label: 'AI Video Generation', weight: 20 },
    { label: 'Digital Marketing Strategy', weight: 10 },
    { label: 'Meta & Google Ads', weight: 20 },
    { label: 'E-Commerce & Product Selling', weight: 20 },
    { label: 'Final Presentation & Viva', weight: 10 },
    { label: 'Attendance & Participation', weight: 5 },
  ],
  eligibility: [
    'Minimum 80% attendance',
    'Minimum 60% overall score',
    'Completion of four major projects',
    'Successful capstone presentation and viva',
  ],
  certificateTitle: 'AI Creator & Digital Commerce Professional',
  badges: [
    'AI Image & Creative Generation',
    'AI Video Production & Advertising',
    'Digital Marketing & E-Commerce Sales',
  ],

  careers: {
    jobs: [
      'AI Content Creator',
      'AI Image Designer',
      'AI Video Creator',
      'Social Media Executive',
      'Digital Marketing Executive',
      'Performance Marketing Executive',
      'E-Commerce Executive',
    ],
    freelance: [
      'AI Creative Agency',
      'Social Media Marketing Agency',
      'Video Advertisement Services',
      'E-Commerce Consulting',
      'Online Product Business',
      'Freelance Digital Marketing Services',
    ],
    note: 'The program develops practical skills and portfolio projects. Employment, freelance assignments and business revenue are not guaranteed.',
  },

  schedule: [
    { day: 'Mon', full: 'Monday', session: 'Concepts and live demonstration', duration: '45 min', live: true },
    { day: 'Tue', full: 'Tuesday', session: 'AI tools and practical training', duration: '45 min', live: true },
    { day: 'Wed', full: 'Wednesday', session: 'Guided assignments and project work', duration: '45 min', live: true },
    { day: 'Thu', full: 'Thursday', session: 'Review, assessment and doubt clearing', duration: '45 min', live: true },
    { day: 'Fri', full: 'Friday', session: 'Independent practice and revision', duration: 'Self-paced', live: false },
    { day: 'Sat', full: 'Saturday', session: 'Independent practice and revision', duration: 'Self-paced', live: false },
    { day: 'Sun', full: 'Sunday', session: 'Independent practice and revision', duration: 'Self-paced', live: false },
  ],

  faqs: [
    {
      q: 'Who can join this program?',
      a: '12th pass students, graduates, freshers and complete beginners. You only need basic computer knowledge — no design, video or marketing experience is required.',
    },
    {
      q: 'Are the classes live or recorded?',
      a: 'Classes are 100% online and live, 45 minutes each, Monday to Thursday. Recorded classes are also provided for revision.',
    },
    {
      q: 'What do I do from Friday to Sunday?',
      a: 'Friday to Sunday are reserved for independent practice, assignments, project development and recorded revision. There are no scheduled live classes on these days.',
    },
    {
      q: 'What will I have built by the end?',
      a: 'A full portfolio: AI images, product photos, ad creatives, reels, promotional videos, a 30-second commercial, a demo e-commerce store, and a real product marketing campaign with a performance report.',
    },
    {
      q: 'How do I get certified?',
      a: 'You need at least 80% attendance, a 60% overall score, completion of all four major projects, and a successful capstone presentation and viva. You will receive the "AI Creator & Digital Commerce Professional" certificate and three skill badges.',
    },
    {
      q: 'Are tool subscriptions included in the fee?',
      a: 'AlmondAI is the primary hands-on platform. Some third-party tools and subscriptions may be subject to availability and separate charges.',
    },
    {
      q: 'Is a job guaranteed after the course?',
      a: 'No. The program builds practical skills and portfolio projects that support job, freelance and business opportunities, but employment, freelance assignments and business revenue are not guaranteed.',
    },
  ],
};

export default aiCreatorProgram;
