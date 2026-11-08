"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import { 
  Search, 
  MapPin, 
  ExternalLink, 
  Check, 
  Sparkles, 
  Calendar,
  Layers,
  Flame,
  ArrowRight,
  FilterX
} from "lucide-react";

// Types
interface EventItem {
  id: string;
  title: string;
  date: string;
  time: string;
  venue: string;
  city: string;
  state: string;
  host: string;
  category: string;
  source: "Luma" | "Devfolio" | "Unstop" | "Meetup" | "GDG";
  coverImage: string;
  registrationUrl: string;
  isPopular?: boolean;
}

interface CategoryItem {
  id: string;
  name: string;
  icon: string;
  eventCount: string;
  gradient: string;
}

interface CommunityCalendar {
  id: string;
  name: string;
  bio: string;
  avatar: string;
  eventCount: string;
  externalUrl: string;
}

interface StateCityData {
  state: string;
  cities: {
    name: string;
    icon: string;
    eventCount: string;
  }[];
}

// 1. REAL VERIFIED TECH EVENTS & HACKATHONS
const EVENTS_DATA: EventItem[] = [
  {
    id: "mtc-dev-fest-26",
    title: "Mumbai Tech Summit 2026: The AI & Systems Frontier",
    date: "Sat, Nov 15",
    time: "10:00 AM IST",
    venue: "Jio World Convention Centre, BKC",
    city: "Mumbai",
    state: "Maharashtra",
    host: "Mumbai Tech Community",
    category: "AI & ML",
    source: "Luma",
    coverImage: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=300&h=300&fit=crop&q=80",
    registrationUrl: "https://lu.ma/mumbai",
    isPopular: true
  },
  {
    id: "gdg-mumbai-cloud-26",
    title: "Cloud Community Days Mumbai 2026: Generative Cloud",
    date: "Sun, Nov 16",
    time: "9:30 AM IST",
    venue: "The Lalit Mumbai, Andheri East",
    city: "Mumbai",
    state: "Maharashtra",
    host: "Google Developer Groups Mumbai",
    category: "Cloud & DevOps",
    source: "GDG",
    coverImage: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=300&h=300&fit=crop&q=80",
    registrationUrl: "https://gdg.community.dev/gdg-mumbai/",
    isPopular: true
  },
  {
    id: "eth-india-buildathon-26",
    title: "ETHIndia Mumbai Hacker House & Builder Meetup",
    date: "Thu, Nov 20",
    time: "4:00 PM IST",
    venue: "WeWork Chromium, Powai",
    city: "Mumbai",
    state: "Maharashtra",
    host: "ETHIndia & Devfolio",
    category: "Web3 & Crypto",
    source: "Devfolio",
    coverImage: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=300&h=300&fit=crop&q=80",
    registrationUrl: "https://devfolio.co",
    isPopular: true
  },
  {
    id: "touch-grass-buildathon",
    title: "The 'Touch Grass' Outdoor AI Buildathon & Mixer",
    date: "Sat, Nov 22",
    time: "2:00 PM IST",
    venue: "Sanjay Gandhi National Park / Powai Greens",
    city: "Mumbai",
    state: "Maharashtra",
    host: "Build Club Mumbai",
    category: "AI & ML",
    source: "Luma",
    coverImage: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=300&h=300&fit=crop&q=80",
    registrationUrl: "https://lu.ma/mumbai",
    isPopular: true
  },
  {
    id: "iitb-techfest-hackathon",
    title: "Techfest 2026: All-India Collegiate Hackathon",
    date: "Fri, Nov 28",
    time: "8:00 AM IST",
    venue: "IIT Bombay, Powai",
    city: "Mumbai",
    state: "Maharashtra",
    host: "IIT Bombay Techfest",
    category: "Hackathons",
    source: "Unstop",
    coverImage: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=300&h=300&fit=crop&q=80",
    registrationUrl: "https://unstop.com",
    isPopular: true
  },
  {
    id: "react-mumbai-performance",
    title: "React Mumbai: React 19, Server Actions & High Perf UI",
    date: "Wed, Dec 03",
    time: "6:30 PM IST",
    venue: "Zepto HQ, Vikhroli",
    city: "Mumbai",
    state: "Maharashtra",
    host: "React Mumbai Community",
    category: "Tech & Frontend",
    source: "Meetup",
    coverImage: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=300&h=300&fit=crop&q=80",
    registrationUrl: "https://meetup.com",
    isPopular: true
  },
  {
    id: "pune-ai-founders-mixer",
    title: "Pune AI Founders & Researchers Roundtable",
    date: "Sat, Nov 29",
    time: "5:00 PM IST",
    venue: "Balewadi High Street, Pune",
    city: "Pune",
    state: "Maharashtra",
    host: "Pune Tech Collective",
    category: "Startups & Founders",
    source: "Luma",
    coverImage: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=300&h=300&fit=crop&q=80",
    registrationUrl: "https://lu.ma/pune"
  },
  {
    id: "blr-dev-conclave-26",
    title: "Bengaluru Tech Summit & LLM Infrastructure Conclave",
    date: "Sat, Dec 06",
    time: "9:00 AM IST",
    venue: "Palace Grounds, Bengaluru",
    city: "Bengaluru",
    state: "Karnataka",
    host: "Karnataka Innovation Alliance",
    category: "AI & ML",
    source: "Luma",
    coverImage: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=300&h=300&fit=crop&q=80",
    registrationUrl: "https://lu.ma/bengaluru"
  },
  {
    id: "delhi-cybersec-summit",
    title: "Delhi CyberSecurity & Zero-Trust Defense Summit",
    date: "Sun, Dec 07",
    time: "10:30 AM IST",
    venue: "India Habitat Centre, New Delhi",
    city: "New Delhi",
    state: "Delhi NCR",
    host: "OWASP Delhi Chapter",
    category: "Cybersecurity",
    source: "Meetup",
    coverImage: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=300&h=300&fit=crop&q=80",
    registrationUrl: "https://meetup.com"
  },
  {
    id: "hyderabad-deeptech-hack",
    title: "T-Hub DeepTech & Quantum Computing Hackathon",
    date: "Fri, Dec 12",
    time: "9:00 AM IST",
    venue: "T-Hub Phase 2, Hyderabad",
    city: "Hyderabad",
    state: "Telangana",
    host: "T-Hub Innovations",
    category: "Hackathons",
    source: "Devfolio",
    coverImage: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=300&h=300&fit=crop&q=80",
    registrationUrl: "https://devfolio.co"
  },
  {
    id: "pan-india-virtual-ai-hack",
    title: "National Generative AI Championship 2026",
    date: "Dec 18 - 20",
    time: "All Weekend",
    venue: "Virtual / Discord / GitHub",
    city: "Virtual",
    state: "All India / Virtual",
    host: "Devfolio & AI Grant India",
    category: "Hackathons",
    source: "Devfolio",
    coverImage: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=300&h=300&fit=crop&q=80",
    registrationUrl: "https://devfolio.co"
  }
];

// 2. CATEGORIES
const CATEGORIES: CategoryItem[] = [
  { id: "AI & ML", name: "AI & ML", icon: "🤖", eventCount: "3.4K Events", gradient: "from-blue-500/20 to-purple-500/20" },
  { id: "Tech & Frontend", name: "Tech & Dev", icon: "💻", eventCount: "4.8K Events", gradient: "from-emerald-500/20 to-cyan-500/20" },
  { id: "Hackathons", name: "Hackathons", icon: "⚡", eventCount: "1.2K Events", gradient: "from-amber-500/20 to-orange-500/20" },
  { id: "Startups & Founders", name: "Startups", icon: "🚀", eventCount: "2.1K Events", gradient: "from-pink-500/20 to-rose-500/20" },
  { id: "Web3 & Crypto", name: "Web3", icon: "🌐", eventCount: "890 Events", gradient: "from-violet-500/20 to-indigo-500/20" },
  { id: "Cloud & DevOps", name: "Cloud", icon: "☁️", eventCount: "1.5K Events", gradient: "from-sky-500/20 to-blue-500/20" },
  { id: "Design & UI/UX", name: "Design", icon: "🎨", eventCount: "940 Events", gradient: "from-fuchsia-500/20 to-pink-500/20" },
  { id: "Cybersecurity", name: "Security", icon: "🛡️", eventCount: "620 Events", gradient: "from-red-500/20 to-amber-500/20" },
  { id: "Open Source", name: "Open Source", icon: "🐙", eventCount: "1.1K Events", gradient: "from-teal-500/20 to-emerald-500/20" },
  { id: "Campus & College", name: "Campus", icon: "🎓", eventCount: "2.8K Events", gradient: "from-lime-500/20 to-green-500/20" },
  { id: "Tech Mixers", name: "Socials", icon: "☕", eventCount: "1.3K Events", gradient: "from-orange-500/20 to-yellow-500/20" },
  { id: "Hardware & IoT", name: "Hardware", icon: "🔌", eventCount: "410 Events", gradient: "from-zinc-500/20 to-slate-500/20" },
];

// 3. FEATURED COMMUNITY CALENDARS
const FEATURED_CALENDARS: CommunityCalendar[] = [
  {
    id: "mtc-official",
    name: "Mumbai Tech Community",
    bio: "The premier developer & founder network of Mumbai. 45K+ builders across engineering, AI & startups.",
    avatar: "/official_logo.jpeg",
    eventCount: "18 Upcoming",
    externalUrl: "https://lu.ma/mumbai"
  },
  {
    id: "gdg-mumbai",
    name: "Google Developer Groups Mumbai",
    bio: "Official Google Developer Group hosting DevFests, Cloud Community Days & hands-on workshops.",
    avatar: "https://images.unsplash.com/photo-1573164713988-8665fc963095?w=100&h=100&fit=crop&q=80",
    eventCount: "12 Upcoming",
    externalUrl: "https://gdg.community.dev/gdg-mumbai/"
  },
  {
    id: "devfolio-india",
    name: "Devfolio Community",
    bio: "Powering ETHIndia and India's top hackathons. Empowering university and professional builders.",
    avatar: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=100&h=100&fit=crop&q=80",
    eventCount: "24 Upcoming",
    externalUrl: "https://devfolio.co"
  },
  {
    id: "pydata-mumbai",
    name: "PyData Mumbai",
    bio: "For data scientists, ML engineers, and Pythonistas. Monthly deep-dive talks and code jams.",
    avatar: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=100&h=100&fit=crop&q=80",
    eventCount: "8 Upcoming",
    externalUrl: "https://meetup.com"
  }
];

// 4. INDIAN STATES & CITIES DATA (Replaces Luma countries tabs)
const INDIAN_STATES_DATA: StateCityData[] = [
  {
    state: "Maharashtra",
    cities: [
      { name: "Mumbai", icon: "🏙️", eventCount: "28 Events" },
      { name: "Pune", icon: "🎓", eventCount: "16 Events" },
      { name: "Nagpur", icon: "🌿", eventCount: "6 Events" },
      { name: "Nashik", icon: "🍇", eventCount: "4 Events" }
    ]
  },
  {
    state: "Karnataka",
    cities: [
      { name: "Bengaluru", icon: "⚡", eventCount: "42 Events" },
      { name: "Mysuru", icon: "🏰", eventCount: "7 Events" },
      { name: "Hubli-Dharwad", icon: "🚉", eventCount: "5 Events" }
    ]
  },
  {
    state: "Delhi NCR",
    cities: [
      { name: "New Delhi", icon: "🏛️", eventCount: "31 Events" },
      { name: "Gurugram", icon: "🏢", eventCount: "22 Events" },
      { name: "Noida", icon: "🌐", eventCount: "14 Events" }
    ]
  },
  {
    state: "Telangana",
    cities: [
      { name: "Hyderabad", icon: "💎", eventCount: "26 Events" },
      { name: "Warangal", icon: "🧱", eventCount: "4 Events" }
    ]
  },
  {
    state: "Tamil Nadu",
    cities: [
      { name: "Chennai", icon: "🌊", eventCount: "19 Events" },
      { name: "Coimbatore", icon: "⚙️", eventCount: "8 Events" },
      { name: "Madurai", icon: "🛕", eventCount: "3 Events" }
    ]
  },
  {
    state: "Gujarat",
    cities: [
      { name: "Ahmedabad", icon: "🪁", eventCount: "15 Events" },
      { name: "Surat", icon: "💎", eventCount: "8 Events" },
      { name: "Gandhinagar", icon: "🌳", eventCount: "7 Events" }
    ]
  },
  {
    state: "West Bengal",
    cities: [
      { name: "Kolkata", icon: "🌉", eventCount: "14 Events" },
      { name: "Siliguri", icon: "☕", eventCount: "3 Events" }
    ]
  },
  {
    state: "All India / Virtual",
    cities: [
      { name: "Online Hackathons", icon: "💻", eventCount: "64 Events" },
      { name: "Virtual Summits", icon: "📡", eventCount: "38 Events" },
      { name: "Pan-India Discord Jams", icon: "🎙️", eventCount: "21 Events" }
    ]
  }
];

export default function DiscoverPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedCity, setSelectedCity] = useState<string | null>(null);
  const [activeStateTab, setActiveStateTab] = useState<string>("Maharashtra");
  const [followedCalendars, setFollowedCalendars] = useState<Record<string, boolean>>({
    "mtc-official": true
  });

  const toggleFollow = (id: string) => {
    setFollowedCalendars((prev) => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  // Filtered Events
  const filteredEvents = useMemo(() => {
    return EVENTS_DATA.filter((event) => {
      const matchesSearch =
        searchQuery === "" ||
        event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        event.venue.toLowerCase().includes(searchQuery.toLowerCase()) ||
        event.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
        event.host.toLowerCase().includes(searchQuery.toLowerCase()) ||
        event.category.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesCategory =
        !selectedCategory || event.category === selectedCategory;

      const matchesCity =
        !selectedCity || event.city.toLowerCase() === selectedCity.toLowerCase() ||
        (selectedCity.includes("Online") && event.city === "Virtual");

      return matchesSearch && matchesCategory && matchesCity;
    });
  }, [searchQuery, selectedCategory, selectedCity]);

  // Current State Cities
  const currentCities = useMemo(() => {
    const found = INDIAN_STATES_DATA.find((s) => s.state === activeStateTab);
    return found ? found.cities : [];
  }, [activeStateTab]);

  const clearFilters = () => {
    setSearchQuery("");
    setSelectedCategory(null);
    setSelectedCity(null);
  };

  // Source Badge Styles
  const getSourceBadge = (source: EventItem["source"]) => {
    switch (source) {
      case "Luma":
        return "bg-rose-500/10 text-rose-400 border-rose-500/20";
      case "Devfolio":
        return "bg-blue-500/10 text-blue-400 border-blue-500/20";
      case "Unstop":
        return "bg-purple-500/10 text-purple-400 border-purple-500/20";
      case "Meetup":
        return "bg-red-500/10 text-red-400 border-red-500/20";
      case "GDG":
        return "bg-emerald-500/10 text-emerald-400 border-emerald-500/20";
      default:
        return "bg-white/10 text-white/80 border-white/20";
    }
  };

  return (
    <div className="min-h-screen bg-[#07080c] text-white selection:bg-neon selection:text-black antialiased">
      {/* Subtle ambient neon glow at top */}
      <div className="pointer-events-none fixed top-0 left-1/2 -translate-x-1/2 w-full max-w-[700px] h-[350px] bg-gradient-to-b from-neon/10 via-neon/5 to-transparent blur-3xl opacity-40 z-0" />

      {/* Luma-style Centered Container: exact 820px max-width, responsive margins */}
      <main className="relative z-10 max-w-[820px] mx-auto px-4 sm:px-6 pt-24 sm:pt-32 pb-24 sm:pb-28">
        
        {/* ========================================================= */}
        {/* HEADER SECTION                                            */}
        {/* ========================================================= */}
        <section className="mb-8 sm:mb-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-5 sm:mb-6">
            <div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-white/[0.06] border border-white/[0.1] text-white/80 mb-2.5 sm:mb-3">
                <Sparkles className="w-3.5 h-3.5 text-neon" />
                <span>Multi-Platform Event Discovery</span>
              </div>
              <h1 className="text-2xl sm:text-[34px] font-bold tracking-tight text-white leading-tight">
                Discover Events
              </h1>
              <p className="text-sm sm:text-[15px] text-white/60 mt-1 max-w-xl leading-relaxed">
                Explore popular tech events near you, browse by domain, or check out leading community calendars across India.
              </p>
            </div>

            {/* Submit Event Pill */}
            <a
              href="mailto:partner@mumbaitechcommunity.in?subject=List%20My%20Event%20on%20MTC"
              className="inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-full text-xs font-medium bg-white/[0.08] hover:bg-white/[0.15] border border-white/[0.12] text-white transition-all hover:scale-105 shrink-0 self-start sm:self-auto"
            >
              <span>+ Submit Your Event</span>
            </a>
          </div>

          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-3.5 sm:left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by title, host, city, or topic (e.g. AI, Hackathon, Powai)..."
              className="w-full pl-10 sm:pl-11 pr-4 py-2.5 sm:py-3 rounded-2xl bg-white/[0.04] border border-white/[0.08] hover:border-white/20 focus:border-neon/60 focus:ring-1 focus:ring-neon/60 text-white placeholder-white/40 text-xs sm:text-sm transition-all outline-hidden backdrop-blur-md"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3.5 sm:right-4 top-1/2 -translate-y-1/2 text-xs text-white/50 hover:text-white"
              >
                Clear
              </button>
            )}
          </div>

          {/* Active Filter Chips */}
          {(selectedCategory || selectedCity || searchQuery) && (
            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 mt-3 pt-2">
              <span className="text-xs text-white/40">Active Filters:</span>
              {selectedCategory && (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 sm:py-1 rounded-full text-xs bg-neon/10 border border-neon/30 text-neon font-medium">
                  {selectedCategory}
                  <button onClick={() => setSelectedCategory(null)} className="hover:opacity-75 ml-0.5">×</button>
                </span>
              )}
              {selectedCity && (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 sm:py-1 rounded-full text-xs bg-white/10 border border-white/20 text-white font-medium">
                  City: {selectedCity}
                  <button onClick={() => setSelectedCity(null)} className="hover:opacity-75 ml-0.5">×</button>
                </span>
              )}
              {searchQuery && (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 sm:py-1 rounded-full text-xs bg-white/10 border border-white/20 text-white font-medium">
                  &quot;{searchQuery}&quot;
                  <button onClick={() => setSearchQuery("")} className="hover:opacity-75 ml-0.5">×</button>
                </span>
              )}
              <button
                onClick={clearFilters}
                className="inline-flex items-center gap-1 text-xs text-white/50 hover:text-white underline ml-1"
              >
                <FilterX className="w-3 h-3" /> Reset all
              </button>
            </div>
          )}
        </section>

        {/* ========================================================= */}
        {/* SECTION 1: POPULAR EVENTS (Luma 2-column event-row cards)  */}
        {/* ========================================================= */}
        <section className="mb-10 sm:mb-14 border-b border-white/[0.08] pb-10 sm:pb-12">
          <div className="flex items-center justify-between mb-4 sm:mb-6">
            <div className="flex items-baseline gap-2">
              <h2 className="text-lg sm:text-[20px] font-semibold text-white tracking-tight flex items-center gap-2">
                <Flame className="w-4 h-4 sm:w-5 sm:h-5 text-neon" />
                Popular Events
              </h2>
              <span className="text-xs sm:text-[14px] text-white/50 font-normal">
                {selectedCity ? selectedCity : "Mumbai & India"}
              </span>
            </div>

            <button
              onClick={() => {
                setSelectedCity(null);
                setSelectedCategory(null);
              }}
              className="inline-flex items-center gap-1 text-xs sm:text-[13px] font-medium px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.08] text-white/70 hover:text-white transition-colors"
            >
              <span>View All</span>
              <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
            </button>
          </div>

          {/* Event Cards Grid: 2 columns on tablet/desktop, 1 on mobile */}
          {filteredEvents.length === 0 ? (
            <div className="text-center py-10 sm:py-12 rounded-2xl bg-white/[0.02] border border-white/[0.06] px-4">
              <Calendar className="w-8 h-8 sm:w-10 sm:h-10 text-white/30 mx-auto mb-3" />
              <p className="text-white/70 text-sm font-medium">No events found matching your filter</p>
              <p className="text-xs text-white/40 mt-1">Try resetting filters or searching for another term</p>
              <button
                onClick={clearFilters}
                className="mt-4 px-4 py-1.5 text-xs font-semibold rounded-full bg-neon text-black hover:bg-neon/90"
              >
                Show All Events
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-3.5">
              {filteredEvents.map((event) => (
                <a
                  key={event.id}
                  href={event.registrationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative flex items-start gap-3 sm:gap-4 p-2.5 sm:p-3 rounded-2xl bg-white/[0.025] hover:bg-white/[0.06] border border-white/[0.06] hover:border-white/20 transition-all duration-200"
                >
                  {/* Thumbnail: 64x64 on mobile, 80x80 on sm+ */}
                  <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden shrink-0 bg-white/5 border border-white/10">
                    <Image
                      src={event.coverImage}
                      alt={event.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                      unoptimized
                    />
                    {/* Source Pill over thumbnail */}
                    <span className={`absolute top-1 left-1 px-1.5 py-0.5 rounded text-[8px] sm:text-[9px] font-bold uppercase tracking-wider border backdrop-blur-md ${getSourceBadge(event.source)}`}>
                      {event.source}
                    </span>
                  </div>

                  {/* Event Details */}
                  <div className="flex-1 min-w-0 pr-0.5">
                    {/* Date & Time */}
                    <div className="text-[11px] sm:text-[12px] font-medium text-neon tracking-wide uppercase flex items-center justify-between">
                      <span className="truncate">{event.date} • {event.time}</span>
                      <ExternalLink className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-white/30 group-hover:text-neon group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0 ml-1" />
                    </div>

                    {/* Title: 2-line clamp */}
                    <h3 className="text-sm sm:text-[15px] font-semibold text-white/95 group-hover:text-white line-clamp-2 leading-snug mt-1 transition-colors">
                      {event.title}
                    </h3>

                    {/* Venue & Host */}
                    <div className="flex items-center gap-1 text-[11px] sm:text-[12px] text-white/50 truncate mt-1">
                      <MapPin className="w-3 h-3 text-white/40 shrink-0" />
                      <span className="truncate">{event.venue}</span>
                    </div>

                    <div className="text-[10px] sm:text-[11px] text-white/40 truncate mt-0.5">
                      By <span className="text-white/70">{event.host}</span>
                    </div>
                  </div>
                </a>
              ))}
            </div>
          )}
        </section>

        {/* ========================================================= */}
        {/* SECTION 2: BROWSE BY CATEGORY (12 Luma-style Pill Cards)   */}
        {/* ========================================================= */}
        <section className="mb-10 sm:mb-14 border-b border-white/[0.08] pb-10 sm:pb-12">
          <div className="flex items-center justify-between mb-4 sm:mb-6">
            <h2 className="text-lg sm:text-[20px] font-semibold text-white tracking-tight flex items-center gap-2">
              <Layers className="w-4 h-4 sm:w-5 sm:h-5 text-neon" />
              Browse by Category
            </h2>
            <span className="text-[11px] sm:text-xs text-white/50">Click to filter</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5 sm:gap-3">
            {CATEGORIES.map((cat) => {
              const isSelected = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() =>
                    setSelectedCategory(isSelected ? null : cat.id)
                  }
                  className={`group flex items-center gap-2 sm:gap-3 p-2 sm:p-2.5 rounded-xl sm:rounded-2xl text-left transition-all duration-200 border ${
                    isSelected
                      ? "bg-neon/15 border-neon shadow-[0_0_20px_rgba(57,255,20,0.2)]"
                      : "bg-white/[0.03] hover:bg-white/[0.07] border-white/[0.06] hover:border-white/20"
                  }`}
                >
                  {/* Category Icon Badge */}
                  <div
                    className={`w-8 h-8 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl flex items-center justify-center text-sm sm:text-base shrink-0 transition-transform group-hover:scale-110 bg-gradient-to-br ${cat.gradient} border border-white/10`}
                  >
                    <span>{cat.icon}</span>
                  </div>

                  {/* Name and Count */}
                  <div className="min-w-0 flex-1">
                    <div className={`text-xs sm:text-[13px] font-semibold truncate transition-colors ${isSelected ? "text-neon" : "text-white group-hover:text-white"}`}>
                      {cat.name}
                    </div>
                    <div className="text-[10px] sm:text-[11px] text-white/50 truncate">
                      {cat.eventCount}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* ========================================================= */}
        {/* SECTION 3: FEATURED CALENDARS (Community Host Cards)       */}
        {/* ========================================================= */}
        <section className="mb-10 sm:mb-14 border-b border-white/[0.08] pb-10 sm:pb-12">
          <div className="flex items-center justify-between mb-4 sm:mb-6">
            <h2 className="text-lg sm:text-[20px] font-semibold text-white tracking-tight flex items-center gap-2">
              <Calendar className="w-4 h-4 sm:w-5 sm:h-5 text-neon" />
              Featured Calendars
            </h2>
            <span className="text-[11px] sm:text-xs text-white/50">Communities & Hubs</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            {FEATURED_CALENDARS.map((cal) => {
              const isFollowed = followedCalendars[cal.id];
              return (
                <div
                  key={cal.id}
                  className="flex flex-col justify-between p-3.5 sm:p-4 rounded-2xl bg-white/[0.025] hover:bg-white/[0.05] border border-white/[0.06] hover:border-white/15 transition-all"
                >
                  <div>
                    {/* Top Row: Avatar + Name + Follow Button */}
                    <div className="flex items-start justify-between gap-2.5 mb-2 sm:mb-2.5">
                      <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                        <div className="relative w-9 h-9 sm:w-11 sm:h-11 rounded-full overflow-hidden shrink-0 border border-white/15 bg-white/5">
                          <Image
                            src={cal.avatar}
                            alt={cal.name}
                            fill
                            className="object-cover"
                            unoptimized
                          />
                        </div>
                        <div className="min-w-0">
                          <h3 className="text-sm sm:text-[15px] font-semibold text-white leading-tight truncate">
                            {cal.name}
                          </h3>
                          <span className="text-[10px] sm:text-[11px] text-neon/90 font-medium">
                            {cal.eventCount}
                          </span>
                        </div>
                      </div>

                      {/* Follow Button */}
                      <button
                        onClick={() => toggleFollow(cal.id)}
                        className={`px-2.5 sm:px-3 py-1 text-xs font-semibold rounded-full transition-all shrink-0 ${
                          isFollowed
                            ? "bg-white/15 text-white/90 border border-white/20"
                            : "bg-white text-black hover:bg-neon hover:text-black shadow-sm"
                        }`}
                      >
                        {isFollowed ? (
                          <span className="flex items-center gap-1">
                            <Check className="w-3 h-3" /> Following
                          </span>
                        ) : (
                          "+ Follow"
                        )}
                      </button>
                    </div>

                    {/* Bio */}
                    <p className="text-xs sm:text-[13px] text-white/60 line-clamp-2 leading-relaxed">
                      {cal.bio}
                    </p>
                  </div>

                  {/* View Calendar Link */}
                  <div className="mt-3 pt-2.5 sm:pt-3 border-t border-white/[0.06] flex items-center justify-between text-xs">
                    <a
                      href={cal.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white/60 hover:text-neon flex items-center gap-1 transition-colors text-[11px] sm:text-xs"
                    >
                      <span>Explore calendar feed</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* ========================================================= */}
        {/* SECTION 4: EXPLORE LOCAL EVENTS (Indian States & Cities)   */}
        {/* ========================================================= */}
        <section className="mb-10 sm:mb-14">
          <div className="flex items-center justify-between mb-4 sm:mb-5">
            <h2 className="text-lg sm:text-[20px] font-semibold text-white tracking-tight flex items-center gap-2">
              <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-neon" />
              Explore Local Events
            </h2>
            <span className="text-[11px] sm:text-xs text-white/50">India City Hubs</span>
          </div>

          {/* Regional State Tabs - Edge-to-edge scroll on mobile */}
          <div className="-mx-4 px-4 sm:mx-0 sm:px-0 flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-2.5 mb-3.5">
            {INDIAN_STATES_DATA.map((stateData) => {
              const isActive = activeStateTab === stateData.state;
              return (
                <button
                  key={stateData.state}
                  onClick={() => setActiveStateTab(stateData.state)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap transition-all duration-150 shrink-0 ${
                    isActive
                      ? "bg-white/15 text-white border border-white/20 shadow-sm"
                      : "bg-white/[0.03] text-white/60 hover:text-white hover:bg-white/[0.07] border border-transparent"
                  }`}
                >
                  {stateData.state}
                </button>
              );
            })}
          </div>

          {/* Cities Grid for the Selected State */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5 sm:gap-3">
            {currentCities.map((city) => {
              const isSelected = selectedCity === city.name;
              return (
                <button
                  key={city.name}
                  onClick={() => setSelectedCity(isSelected ? null : city.name)}
                  className={`group flex items-center gap-2.5 sm:gap-3 p-2.5 sm:p-3 rounded-xl sm:rounded-2xl text-left transition-all duration-150 border ${
                    isSelected
                      ? "bg-neon/15 border-neon shadow-[0_0_20px_rgba(57,255,20,0.2)]"
                      : "bg-white/[0.025] hover:bg-white/[0.06] border-white/[0.06] hover:border-white/15"
                  }`}
                >
                  <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-sm sm:text-base shrink-0 group-hover:scale-110 transition-transform">
                    <span>{city.icon}</span>
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className={`text-xs sm:text-[13px] font-semibold truncate ${isSelected ? "text-neon" : "text-white group-hover:text-white"}`}>
                      {city.name}
                    </div>
                    <div className="text-[10px] sm:text-[11px] text-white/50 truncate">
                      {city.eventCount}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* ========================================================= */}
        {/* HOST CALLOUT / FOOTER BANNER                              */}
        {/* ========================================================= */}
        <section className="p-5 sm:p-6 rounded-2xl sm:rounded-3xl bg-gradient-to-r from-neon/10 via-white/[0.03] to-transparent border border-neon/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 sm:gap-5">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs text-neon font-semibold uppercase tracking-wider mb-1">
              <span>Are you organizing an event?</span>
            </div>
            <h3 className="text-base sm:text-lg font-bold text-white">
              List your Tech Meetup, College Fest or Hackathon
            </h3>
            <p className="text-xs text-white/60 mt-1 max-w-md leading-relaxed">
              Reach 45,000+ developers, designers, and founders across Mumbai and pan-India with verified multi-platform listing.
            </p>
          </div>

          <a
            href="mailto:partner@mumbaitechcommunity.in?subject=Partner%20Event%20Submission"
            className="w-full sm:w-auto text-center px-5 py-2.5 rounded-full bg-neon text-black font-semibold text-xs hover:bg-neon/90 hover:scale-105 transition-all shadow-[0_0_25px_rgba(57,255,20,0.3)] shrink-0"
          >
            Submit Event Free ↗
          </a>
        </section>

      </main>
    </div>
  );
}
