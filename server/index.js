import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5173;
const DB_PATH = path.join(__dirname, 'data', 'db.json');

app.use(cors());
app.use(express.json());
app.use('/api', (req, _res, next) => {
  console.log(`[API] ${req.method} ${req.originalUrl}`);
  next();
});

const DEFAULT_DB = {
  stats: {
    totalClipsShipped: 18420,
    organicViewsMillions: 142.6,
    activeIndianPods: 38,
    musicVideosPushed: 94,
    localBrandsScaled: 62,
  },
  testimonials: [
    {
      id: 't1',
      name: 'Kabir "K-Vibe" Malhotra',
      role: 'Indie Hip-Hop Artist',
      handle: '@kvibemumbai',
      city: 'Andheri West, Mumbai',
      category: 'Music & Labels',
      metric: '6.4M Organic Reel Views',
      quote:
        'Before HIGHPLUG Media, our music videos died after day three. Their clipping pods chopped our hook into 45 Hinglish street-reaction edits across Mumbai and Delhi meme pages—our track hit Spotify Viral 50 India without burning ₹1 on Meta ads.',
      rating: 5,
      fireCount: 148,
      verified: true,
      createdAt: '2026-11-18T10:30:00.000Z',
    },
    {
      id: 't2',
      name: 'Ananya Nair',
      role: 'Founder, Filter Kaapi & Co.',
      handle: '@filterkaapi.blr',
      city: 'Indiranagar, Bengaluru',
      category: 'Local Business',
      metric: '3.8x Weekend Walk-ins',
      quote:
        'We are a neighbourhood specialty coffee bar, not a corporate chain. HIGHPLUG shot vertical reels that felt like Bandra-meets-Indiranagar energy. Our 100 Feet Road outlet had a waiting queue every Saturday morning within five weeks.',
      rating: 5,
      fireCount: 112,
      verified: true,
      createdAt: '2026-11-29T14:15:00.000Z',
    },
    {
      id: 't3',
      name: 'Rohan Deshmukh',
      role: 'Tech & Culture Podcaster',
      handle: '@rohandeshmukh.in',
      city: 'Koregaon Park, Pune',
      category: 'Creators',
      metric: '+210K Subs in 90 Days',
      quote:
        'I only sit in front of the mic for two hours a week. HIGHPLUG Media handles my entire YouTube Shorts, Instagram Reels, kinetic Hinglish captions, and comment community. Every episode now spins off 25 high-retention clips automatically.',
      rating: 5,
      fireCount: 96,
      verified: true,
      createdAt: '2026-12-04T09:00:00.000Z',
    },
    {
      id: 't4',
      name: 'Meera Kapoor',
      role: 'Co-Founder, Zari & Clay Studio',
      handle: '@zariandclay',
      city: 'C-Scheme, Jaipur',
      category: 'D2C Brands',
      metric: '₹28L Organic Drop Revenue',
      quote:
        'Most agencies pitch boring studio templates. HIGHPLUG built a founder-led storytelling grid plus micro-creator seeding across Tier-1 and Tier-2 cities. Our festive handloom drop sold out organically in 48 hours.',
      rating: 5,
      fireCount: 84,
      verified: true,
      createdAt: '2026-12-10T16:45:00.000Z',
    },
    {
      id: 't5',
      name: 'Harpreet Singh Gill',
      role: 'Owner, Chawla Smash House',
      handle: '@chawlasmash',
      city: 'Sector 17, Chandigarh',
      category: 'Local Business',
      metric: '1.9M Local Reels Reach',
      quote:
        'They turned our midnight burger grill into a Chandigarh cult staple. From regional Punjabi audio hooks to hyper-local creator collabs, HIGHPLUG speaks the exact internet language of Indian Gen-Z.',
      rating: 5,
      fireCount: 73,
      verified: true,
      createdAt: '2026-12-15T12:20:00.000Z',
    },
    {
      id: 't6',
      name: 'Zoya Merchant',
      role: 'Fashion & Music Culture Creator',
      handle: '@zoyamerchant',
      city: 'Bandra, Mumbai',
      category: 'Creators',
      metric: '4.1x Brand Deal Inbound',
      quote:
        'HIGHPLUG took over my daily publishing cadence, visual hooks, and DM/collab pipeline while keeping my voice 100% raw. It feels like having an entire creative basement team in Mumbai on speed dial.',
      rating: 5,
      fireCount: 91,
      verified: true,
      createdAt: '2026-12-21T18:10:00.000Z',
    },
  ],
  campaigns: [
    {
      id: 'c1',
      title: 'Raat Ki Gali — Music Video Clipping Swarm',
      client: 'K-Vibe × Gully Frequency Records',
      city: 'Mumbai • Delhi NCR',
      category: 'Music Video Marketing',
      image: '/images/music-shoot.jpg',
      summary:
        'Sliced one 3-minute Hindi/English hip-hop music video into 64 micro-hooks, lyric kinetic edits, and creator POV challenges across 22 Indian music & meme clipping pages.',
      results: [
        { label: 'Organic Views', value: '6.4M' },
        { label: 'Reel Uses', value: '14.2K' },
        { label: 'Ad Spend', value: '₹0' },
      ],
    },
    {
      id: 'c2',
      title: 'Creator Podcast & Daily Social Takeover',
      client: 'Rohan Deshmukh Studio',
      city: 'Pune • Bengaluru',
      category: 'Creator Management',
      image: '/images/creator-studio.jpg',
      summary:
        'Full-stack social presence management: scripting cold opens, Hinglish kinetic subtitles, thumbnail A/B loops, and automated multi-platform clipping distribution.',
      results: [
        { label: 'Avg Retention', value: '78%' },
        { label: 'New Followers', value: '+210K' },
        { label: 'Clips / Month', value: '90' },
      ],
    },
    {
      id: 'c3',
      title: 'Filter Kaapi & Co. — Hyperlocal Reel Engine',
      client: 'Filter Kaapi & Co.',
      city: 'Indiranagar, Bengaluru',
      category: 'Local Business Growth',
      image: '/images/local-cafe.jpg',
      summary:
        'Turned daily espresso & filter coffee pours into tactile ASMR reels and neighbourhood creator stories that drove measurable offline weekend footfall.',
      results: [
        { label: 'Local Reach', value: '2.3M' },
        { label: 'Walk-in Lift', value: '3.8x' },
        { label: 'Saves Rate', value: '9.4%' },
      ],
    },
    {
      id: 'c4',
      title: 'HIGHPLUG War Room — 24/7 Culture Editing Pod',
      client: 'Multi-Brand Organic Collective',
      city: 'Pan-India Network',
      category: 'Organic Distribution',
      image: '/images/agency-team.jpg',
      summary:
        'Dedicated Mumbai & Bengaluru editors tracking Indian audio trends in real time—turning cultural moments into branded clips within 4 hours.',
      results: [
        { label: 'Turnaround', value: '4 hrs' },
        { label: 'Active Pods', value: '38' },
        { label: 'Total Views', value: '142M+' },
      ],
    },
  ],
  inquiries: [
    {
      ticketId: 'HP-2026-4108',
      name: 'Siddharth Rao',
      brandOrHandle: '@siddharthbeats',
      city: 'Mumbai',
      focus: 'Music Video Clipping',
      createdAt: '2026-12-29T07:15:00.000Z',
    },
    {
      ticketId: 'HP-2026-4109',
      name: 'Nandini Verma',
      brandOrHandle: 'Masala & Looms',
      city: 'Jaipur',
      focus: 'Social Media Management',
      createdAt: '2026-12-29T08:40:00.000Z',
    },
  ],
  simulationsCount: 312,
};

function ensureDb() {
  const dir = path.dirname(DB_PATH);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  if (!fs.existsSync(DB_PATH)) {
    fs.writeFileSync(DB_PATH, JSON.stringify(DEFAULT_DB, null, 2), 'utf-8');
  }
}

function readDb() {
  ensureDb();
  try {
    const raw = fs.readFileSync(DB_PATH, 'utf-8');
    return JSON.parse(raw);
  } catch {
    return structuredClone(DEFAULT_DB);
  }
}

function writeDb(data) {
  ensureDb();
  fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2), 'utf-8');
}

app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    studio: 'HIGHPLUG Media India',
    cities: ['Mumbai', 'Bengaluru', 'Delhi NCR', 'Jaipur', 'Pune'],
    serverTimeIST: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
  });
});

app.get('/api/stats', (_req, res) => {
  const db = readDb();
  const recentActivity = [
    ...db.inquiries.slice(-4).reverse().map((inq) => ({
      type: 'booking',
      text: `${inq.brandOrHandle} (${inq.city}) plugged in for ${inq.focus}`,
      time: inq.createdAt,
    })),
    ...db.testimonials.slice(-2).reverse().map((t) => ({
      type: 'review',
      text: `${t.name} (${t.city}) posted a verified outcome: ${t.metric}`,
      time: t.createdAt,
    })),
  ];

  res.json({
    stats: db.stats,
    simulationsCount: db.simulationsCount,
    recentActivity,
  });
});

app.get('/api/campaigns', (_req, res) => {
  const db = readDb();
  res.json({ campaigns: db.campaigns });
});

app.get('/api/testimonials', (req, res) => {
  const db = readDb();
  const { category } = req.query;
  let items = [...db.testimonials].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
  if (category && category !== 'All') {
    items = items.filter((item) => item.category === category);
  }
  res.json({ testimonials: items, total: db.testimonials.length });
});

app.post('/api/testimonials', (req, res) => {
  const { name, role, handle, city, category, metric, quote, rating } = req.body || {};
  if (!name || !city || !quote) {
    return res.status(400).json({ error: 'Name, Indian city, and testimonial quote are required.' });
  }

  const db = readDb();
  const newTestimonial = {
    id: `t_${Date.now()}`,
    name: String(name).trim().slice(0, 60),
    role: String(role || 'Creator / Founder').trim().slice(0, 60),
    handle: String(handle || '@indiancreator').trim().slice(0, 40),
    city: String(city).trim().slice(0, 45),
    category: ['Creators', 'Music & Labels', 'D2C Brands', 'Local Business'].includes(category)
      ? category
      : 'Creators',
    metric: String(metric || 'Organic Growth Live').trim().slice(0, 45),
    quote: String(quote).trim().slice(0, 420),
    rating: Math.min(5, Math.max(1, Number(rating) || 5)),
    fireCount: 1,
    verified: true,
    createdAt: new Date().toISOString(),
  };

  db.testimonials.push(newTestimonial);
  writeDb(db);
  res.status(201).json({ testimonial: newTestimonial });
});

app.post('/api/testimonials/:id/react', (req, res) => {
  const { id } = req.params;
  const db = readDb();
  const target = db.testimonials.find((t) => t.id === id);
  if (!target) {
    return res.status(404).json({ error: 'Testimonial not found' });
  }
  target.fireCount = (target.fireCount || 0) + 1;
  writeDb(db);
  res.json({ id: target.id, fireCount: target.fireCount });
});

app.post('/api/clip-lab/simulate', (req, res) => {
  const { scenarioId = 'music-video', hookStyle = 'Beat-Drop Kinetic', regionalLang = 'Hinglish', clipCount = 30 } =
    req.body || {};

  const scenarios = {
    'music-video': {
      title: 'Indie Music Video — "Raat Ki Gali"',
      baseReachPerClip: 84000,
      pods: ['Mumbai Hip-Hop Pages', 'Delhi Audio Edits', 'Reels Trend Seeders', 'YouTube Shorts DJ Cuts'],
      sampleHooks: [
        '0:00–0:03 Bass drop + Mumbai rain alley transition',
        '0:04–0:11 Hinglish lyric pop-ups synced at 128 BPM',
        '0:12–0:18 POV hook prompt for Indian street dancers',
      ],
    },
    podcast: {
      title: 'Creator Podcast — Bengaluru Founders Raw',
      baseReachPerClip: 62000,
      pods: ['BLR Tech Clips', 'Creator Economy Reels', 'Shorts Debate Cuts', 'LinkedIn Native Vertical'],
      sampleHooks: [
        '0:00–0:02 Contrarian founder take with punch-in zoom',
        '0:03–0:14 Split-screen reaction + bold kinetic captions',
        '0:15–0:22 Cliffhanger CTA driving full episode clicks',
      ],
    },
    'local-cafe': {
      title: 'Local Business — Bandra & Indiranagar Cafe Launch',
      baseReachPerClip: 49000,
      pods: ['Mumbai Foodies Grid', 'BLR Weekend Walks', 'Local Micro-Creators', 'Geo-Tagged Reel Loops'],
      sampleHooks: [
        '0:00–0:02 Ice-clink ASMR pour macro shot',
        '0:03–0:10 "Hidden spot in Bandra under ₹299" hook',
        '0:11–0:16 Weekend crowd energy + Google Maps pin overlay',
      ],
    },
    'd2c-brand': {
      title: 'D2C Brand — Jaipur Streetwear & Craft Drop',
      baseReachPerClip: 71000,
      pods: ['Indian Streetwear Fits', 'Founder Behind-the-Scenes', 'Unboxing ASMR Network', 'Tier-1/2 Trend Pages'],
      sampleHooks: [
        '0:00–0:02 Fabric texture whip-pan + studio flash',
        '0:03–0:12 "Why we hand-dyed 300 jackets in Jaipur" story',
        '0:13–0:19 Limited drop countdown comment trigger',
      ],
    },
  };

  const chosen = scenarios[scenarioId] || scenarios['music-video'];
  const count = Math.min(120, Math.max(10, Number(clipCount) || 30));
  const langMultiplier = regionalLang === 'Hinglish + Regional' ? 1.32 : regionalLang === 'Hinglish' ? 1.18 : 1.0;
  const styleMultiplier = hookStyle === 'Beat-Drop Kinetic' ? 1.24 : hookStyle === 'Story-First Raw' ? 1.15 : 1.1;

  const projectedViews = Math.round(count * chosen.baseReachPerClip * langMultiplier * styleMultiplier);
  const projectedShares = Math.round(projectedViews * 0.034);
  const organicCpmSavedINR = Math.round((projectedViews / 1000) * 145);

  const db = readDb();
  db.simulationsCount = (db.simulationsCount || 0) + 1;
  db.stats.totalClipsShipped += 1;
  writeDb(db);

  res.json({
    simulationId: `SIM-${Date.now().toString().slice(-5)}`,
    title: chosen.title,
    clipCount: count,
    regionalLang,
    hookStyle,
    projectedViews,
    projectedShares,
    organicCpmSavedINR,
    podsActivated: chosen.pods,
    timelineCuts: chosen.sampleHooks,
    totalSimulations: db.simulationsCount,
  });
});

app.post('/api/estimate', (req, res) => {
  const { clientType = 'creator', goal = 'full-stack', clipsPerMonth = 40, regionMix = 'pan-india' } = req.body || {};

  const baseRates = {
    creator: 32000,
    musician: 38000,
    'local-business': 28000,
    'd2c-brand': 52000,
  };

  const goalAddons = {
    'social-mgmt': 12000,
    'clipping-swarm': 18000,
    'music-push': 24000,
    'full-stack': 32000,
  };

  const clips = Math.min(120, Math.max(15, Number(clipsPerMonth) || 40));
  const clipCost = Math.round(clips * 480);
  const regionAddon = regionMix === 'multi-regional' ? 9500 : 0;

  const monthlyINR = (baseRates[clientType] || 32000) + (goalAddons[goal] || 18000) + clipCost + regionAddon;
  const estOrganicViews = clips * (clientType === 'musician' ? 92000 : 65000) * (regionMix === 'multi-regional' ? 1.25 : 1);
  const podsAssigned = Math.max(4, Math.round(clips / 6));

  res.json({
    monthlyINR,
    estOrganicViews: Math.round(estOrganicViews),
    podsAssigned,
    turnaroundHours: clips > 60 ? 6 : 12,
    deliverables: [
      `${clips} bespoke 9:16 vertical cuts / month (Reels + Shorts)`,
      `${podsAssigned} curated Indian clipping & culture distribution pods`,
      clientType === 'local-business'
        ? 'On-ground shoot coordination + Google/Maps local reel hooks'
        : 'Daily grid, Stories, Hinglish captions & comment community ops',
      goal === 'music-push' || clientType === 'musician'
        ? 'Audio trend seeding + lyric kinetic edits + Spotify/YouTube funnel'
        : 'Weekly live retention telemetry & hook A/B iteration',
    ],
  });
});

app.post('/api/inquiries', (req, res) => {
  const { name, brandOrHandle, city, phoneOrWhatsapp, focus, budgetRange, brief } = req.body || {};
  if (!name || !brandOrHandle || !city) {
    return res.status(400).json({ error: 'Name, Instagram/Brand handle, and City are required.' });
  }

  const db = readDb();
  const ticketId = `HP-2026-${Math.floor(4200 + Math.random() * 5700)}`;
  const entry = {
    ticketId,
    name: String(name).trim().slice(0, 60),
    brandOrHandle: String(brandOrHandle).trim().slice(0, 60),
    city: String(city).trim().slice(0, 45),
    phoneOrWhatsapp: String(phoneOrWhatsapp || '').trim().slice(0, 25),
    focus: String(focus || 'Full-Stack Social + Clipping').trim().slice(0, 60),
    budgetRange: String(budgetRange || '₹45K - ₹90K/mo').trim().slice(0, 40),
    brief: String(brief || '').trim().slice(0, 500),
    createdAt: new Date().toISOString(),
  };

  db.inquiries.push(entry);
  writeDb(db);

  res.status(201).json({
    ok: true,
    ticketId,
    message: `Plugged in, ${entry.name}! Our ${entry.city} pod producer will ping ${entry.brandOrHandle} within 4 working hours.`,
    entry,
  });
});

async function startServer() {
  ensureDb();
  const distPath = path.resolve(__dirname, '..', 'dist');
  if (process.env.NODE_ENV === 'production') {
    app.use(express.static(distPath));
    app.use((req, res) => {
      if (req.path.startsWith('/api')) {
        return res.status(404).json({ error: 'API route not found' });
      }
      res.sendFile(path.join(distPath, 'index.html'));
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      root: path.resolve(__dirname, '..'),
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`HIGHPLUG Media server running on port ${PORT}`);
  });
}

startServer();
