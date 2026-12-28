import React, { useRef, useState } from 'react';
import {
  Bus, BedDouble, PhoneCall, MapPin, Mail, UserCheck,
  ShieldCheck, Sparkles, ArrowUpRight, Play, Pause, Film,
  Star, CheckCircle2, Plus, Minus, Send, Calendar, Compass
} from 'lucide-react';
import RevealOnScroll from './RevealOnScroll';
import { apiFetch } from '../utils/api';

const VIDEO_REELS = [
  {
    title: 'Tropical Island Escapes',
    subtitle: 'Bali • Maldives • Goa',
    tag: 'Special Tours',
    tab: 'holidays',
    video: 'https://assets.mixkit.co/videos/1079/1079-720.mp4',
    poster: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=600&auto=format&fit=crop&q=80'
  },
  {
    title: 'Scenic Mountain Drives',
    subtitle: 'Kashmir • Leh • Switzerland',
    tag: 'Domestic & Intl',
    tab: 'holidays',
    video: 'https://assets.mixkit.co/videos/4144/4144-720.mp4',
    poster: 'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?w=600&auto=format&fit=crop&q=80'
  },
  {
    title: 'Luxury Coastal Stays',
    subtitle: 'Handpicked Resorts & Villas',
    tag: 'Hotels',
    tab: 'hotels',
    video: 'https://assets.mixkit.co/videos/44564/44564-720.mp4',
    poster: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=600&auto=format&fit=crop&q=80'
  },
  {
    title: 'Global Flights & Visa',
    subtitle: 'Dubai • Singapore • Europe',
    tag: 'Flights & Visa',
    tab: 'flights',
    video: 'https://assets.mixkit.co/videos/32960/32960-720.mp4',
    poster: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=600&auto=format&fit=crop&q=80'
  },
];

const CURATED_PLANS = [
  {
    name: 'Bali, Indonesia',
    duration: '6 Nights / 7 Days',
    split: '2N Seminyak • 1N Nusa Penida • 3N Ubud',
    tagline: 'Private pool villas, sunset cliffs & beach clubs',
    price: '₹48,999',
    badge: 'Best Seller',
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=600&auto=format&fit=crop&q=80'
  },
  {
    name: 'Thailand (Phuket & Krabi)',
    duration: '6 Nights / 7 Days',
    split: '2N Bangkok • 2N Krabi • 2N Phuket',
    tagline: 'Phi Phi island hopping, coral beaches & city nightlife',
    price: '₹39,500',
    badge: 'Couple Favorite',
    image: 'https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=600&auto=format&fit=crop&q=80'
  },
  {
    name: 'Vietnam Discovery',
    duration: '7 Nights / 8 Days',
    split: '2N Hanoi • 2N Da Nang • 2N Phu Quoc • 1N Ha Long',
    tagline: 'Lantern towns, bay cruises & mountain lodges',
    price: '₹44,900',
    badge: 'Trending',
    image: 'https://images.unsplash.com/photo-1528127269322-539801943592?w=600&auto=format&fit=crop&q=80'
  },
  {
    name: 'Maldives Luxury Escape',
    duration: '4 Nights / 5 Days',
    split: '4N Water Villa / Beach Resort • Speedboat Transfer',
    tagline: 'Candlelight dinners, snorkeling & turquoise lagoons',
    price: '₹62,000',
    badge: 'Honeymoon',
    image: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=600&auto=format&fit=crop&q=80'
  },
  {
    name: 'Dubai & Abu Dhabi',
    duration: '5 Nights / 6 Days',
    split: 'Burj Khalifa • Desert Safari • Marina Cruise + eVisa',
    tagline: 'Express 48h UAE visa, direct flights & 4-star stays',
    price: '₹38,500',
    badge: 'Visa Included',
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=600&auto=format&fit=crop&q=80'
  },
  {
    name: 'Kashmir Paradise',
    duration: '5 Nights / 6 Days',
    split: '2N Srinagar Houseboat • 2N Gulmarg • 1N Pahalgam',
    tagline: 'Shikara rides, snow peaks & Mughal gardens',
    price: '₹18,999',
    badge: 'Domestic Special',
    image: 'https://images.unsplash.com/photo-1595815771614-ade9d652a65d?w=600&auto=format&fit=crop&q=80'
  },
];

const FAQS = [
  {
    q: 'Are your Domestic & International tour packages customizable?',
    a: 'Yes! Every itinerary is 100% customizable—you can choose your preferred hotels, flight timings, number of nights, and sightseeing pace with full transparent cost split across Flights, Hotels, and Activities.'
  },
  {
    q: 'Do you handle Visa, Passport, Forex, and Travel Insurance together?',
    a: 'Yes. From our Kolhapur office, we manage tourist & student visas, fresh/Tatkal passports, RBI-compliant Foreign Exchange (currency notes & Forex cards), and cashless medical travel insurance under one roof.'
  },
  {
    q: 'Do you provide 24x7 support during the trip?',
    a: 'Absolutely. Every confirmed traveler receives instant e-tickets on Email & WhatsApp plus dedicated 24x7 phone and WhatsApp assistance from our Kolhapur team (09422425629 / 0231-2533099).'
  },
  {
    q: 'How are payments, cancellations, and refunds handled?',
    a: 'Payments are securely processed via Razorpay (UPI, Cards, Net Banking, 0% EMI). Approved cancellations are refunded directly to your original payment method within 5–7 business days as per our Cancellation & Refund Policy.'
  }
];

export default function HomePage({ onNavigate }) {
  const heroVideoRef = useRef(null);
  const [heroPlaying, setHeroPlaying] = useState(true);
  const [videoFailed, setVideoFailed] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  // Custom Trip Planner Form State
  const [planner, setPlanner] = useState({
    name: '',
    email: '',
    phone: '',
    destination: 'Bali',
    adults: '2',
    kids: '0',
    travelDate: '',
    nights: '5',
    departureCity: 'Kolhapur / Pune / Mumbai',
    flightsBooked: 'No',
    message: ''
  });
  const [plannerSubmitted, setPlannerSubmitted] = useState(false);
  const [plannerSubmitting, setPlannerSubmitting] = useState(false);

  const toggleHeroVideo = () => {
    const v = heroVideoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play().catch(() => {});
      setHeroPlaying(true);
    } else {
      v.pause();
      setHeroPlaying(false);
    }
  };

  const handlePlannerSubmit = async (e) => {
    e.preventDefault();
    setPlannerSubmitting(true);
    const fullMessage = `Destination: ${planner.destination} | Adults: ${planner.adults}, Kids: ${planner.kids} | Nights: ${planner.nights} | Travel Date: ${planner.travelDate || 'Flexible'} | From: ${planner.departureCity} | Flights Booked: ${planner.flightsBooked}${planner.message ? ` | Notes: ${planner.message}` : ''}`;
    try {
      await apiFetch('/api/inquiries', {
        method: 'POST',
        body: JSON.stringify({
          name: planner.name,
          email: planner.email,
          phone: planner.phone,
          category: `Custom Trip Plan (${planner.destination})`,
          message: fullMessage
        })
      }, 8000);
    } catch {
      // Offline fallback
    }
    setPlannerSubmitting(false);
    setPlannerSubmitted(true);
    setPlanner({
      name: '', email: '', phone: '', destination: 'Bali',
      adults: '2', kids: '0', travelDate: '', nights: '5',
      departureCity: 'Kolhapur / Pune / Mumbai', flightsBooked: 'No', message: ''
    });
  };

  return (
    <div>
      {/* 1. Full-Bleed Cinematic Looping Video Hero (30 Sundays style) */}
      <section className="relative bg-slate-950 text-white overflow-hidden min-h-[420px] sm:min-h-[480px] flex items-center">
        {!videoFailed ? (
          <video
            ref={heroVideoRef}
            autoPlay
            muted
            loop
            playsInline
            poster="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=1600&auto=format&fit=crop&q=80"
            onError={() => setVideoFailed(true)}
            className="absolute inset-0 w-full h-full object-cover opacity-55"
          >
            <source src="https://assets.mixkit.co/videos/4075/4075-720.mp4" type="video/mp4" />
          </video>
        ) : (
          <img
            src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=1600&auto=format&fit=crop&q=80"
            alt="Raju Tours & Travels Kolhapur"
            className="absolute inset-0 w-full h-full object-cover opacity-40 animate-ken-burns"
          />
        )}

        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-900/70 to-slate-950/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-slate-950/20" />

        {!videoFailed && (
          <button
            type="button"
            onClick={toggleHeroVideo}
            aria-label={heroPlaying ? 'Pause background video' : 'Play background video'}
            className="absolute bottom-4 right-4 z-20 px-3 py-1.5 rounded-full bg-black/45 hover:bg-black/65 backdrop-blur-md border border-white/20 text-[11px] font-semibold text-white/90 flex items-center gap-1.5 transition cursor-pointer"
          >
            {heroPlaying ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
            <span>{heroPlaying ? 'Pause Video' : 'Play Video'}</span>
          </button>
        )}

        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-14 sm:py-20 relative z-10 w-full">
          <div className="max-w-2xl space-y-4">
            <div className="animate-fade-up stagger-1 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs font-medium text-blue-200">
                <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                <span>Rajarampuri, Kolhapur • Curated Journeys</span>
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-xs font-semibold text-emerald-200">
                <Star className="w-3 h-3 fill-amber-300 text-amber-300" />
                <span>4.9/5 Google Reviews</span>
              </span>
            </div>

            <h1 className="animate-fade-up stagger-2 text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.12]">
              Your Complete Travel Partner in Kolhapur
            </h1>

            <p className="animate-fade-up stagger-3 text-sm sm:text-base text-slate-200 leading-relaxed">
              Handcrafted Couple &amp; Family Holiday Plans, Domestic &amp; International Flights, ST &amp; Private AC Sleeper Travels, Visa, Passport, Forex, and Travel Insurance—with full price transparency.
            </p>

            <div className="animate-fade-up stagger-4 flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('holidays')}
                className="px-5 py-2.5 rounded-xl bg-[#0066cc] hover:bg-[#0052a3] text-white font-semibold text-sm shadow-lg shadow-blue-600/30 transition-all duration-300 hover:-translate-y-0.5 flex items-center gap-2 cursor-pointer"
              >
                <Compass className="w-4 h-4" />
                <span>Explore Tour Plans</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('buses')}
                className="px-5 py-2.5 rounded-xl bg-[#ef6614] hover:bg-[#d9550b] text-white font-semibold text-sm shadow-lg shadow-orange-600/30 transition-all duration-300 hover:-translate-y-0.5 flex items-center gap-2 cursor-pointer"
              >
                <Bus className="w-4 h-4" />
                <span>Book ST Bus</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('travels')}
                className="px-5 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 backdrop-blur-md border border-white/25 text-white font-semibold text-sm transition-all duration-300 hover:-translate-y-0.5 flex items-center gap-2 cursor-pointer"
              >
                <BedDouble className="w-4 h-4" />
                <span>Private Travels</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Curated Travel Video Reels */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 pt-10 pb-6">
        <RevealOnScroll>
          <div className="flex flex-wrap items-end justify-between gap-2 mb-5">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0066cc]">
                <Film className="w-3.5 h-3.5" />
                Live Travel Moments
              </span>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight mt-0.5">
                Handpicked Journeys in Motion
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('holidays')}
              className="text-xs font-semibold text-[#0066cc] hover:underline cursor-pointer"
            >
              View All Packages →
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {VIDEO_REELS.map((reel, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => onNavigate(reel.tab)}
                className="group relative h-64 sm:h-72 rounded-2xl overflow-hidden bg-slate-900 border border-slate-200/80 shadow-sm card-lift text-left cursor-pointer"
              >
                <video
                  autoPlay
                  muted
                  loop
                  playsInline
                  poster={reel.poster}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                >
                  <source src={reel.video} type="video/mp4" />
                </video>
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent" />

                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-xs text-[10px] font-bold text-slate-900">
                  {reel.tag}
                </span>
                <span className="absolute top-3 right-3 w-7 h-7 rounded-full bg-white/20 backdrop-blur-md text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <ArrowUpRight className="w-4 h-4" />
                </span>

                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <h3 className="text-base font-bold leading-snug">{reel.title}</h3>
                  <p className="text-xs text-slate-200 mt-0.5">{reel.subtitle}</p>
                </div>
              </button>
            ))}
          </div>
        </RevealOnScroll>
      </section>

      {/* 3. Curated Destination Plans & Real Itineraries (30 Sundays inspired) */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 py-8">
        <RevealOnScroll>
          <div className="flex flex-wrap items-end justify-between gap-2 mb-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#0066cc]">
                Curated Plans &amp; Transparent Pricing
              </span>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight mt-0.5">
                Handpicked Couple &amp; Family Itineraries
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                Clear split of Flights, 8+ Rated Hotels, Transfers &amp; Activities—fully customizable to your pace.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('holidays')}
              className="px-4 py-2 rounded-lg bg-blue-50 hover:bg-blue-100 text-[#0066cc] text-xs font-semibold transition cursor-pointer"
            >
              Browse All Plans →
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {CURATED_PLANS.map((plan, idx) => (
              <div
                key={idx}
                onClick={() => onNavigate('holidays')}
                className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-2xs card-lift cursor-pointer flex flex-col"
              >
                <div className="relative h-48 overflow-hidden bg-slate-100">
                  <img
                    src={plan.image}
                    alt={plan.name}
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/15 to-transparent" />
                  <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-white/95 text-[10px] font-bold text-slate-900">
                    {plan.badge}
                  </span>
                  <span className="absolute top-3 right-3 px-2.5 py-0.5 rounded-full bg-slate-950/70 backdrop-blur-xs text-[10px] font-semibold text-white flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {plan.duration}
                  </span>
                  <div className="absolute bottom-3 left-4 right-4 text-white">
                    <h3 className="text-lg font-extrabold leading-tight">{plan.name}</h3>
                    <p className="text-[11px] text-blue-200 font-medium mt-0.5">{plan.split}</p>
                  </div>
                </div>

                <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                  <p className="text-xs text-slate-600 leading-relaxed">{plan.tagline}</p>
                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] text-slate-400 uppercase block">Starting From</span>
                      <span className="text-base font-extrabold text-slate-900">{plan.price}</span>
                      <span className="text-[11px] text-slate-500"> / person</span>
                    </div>
                    <span className="px-3.5 py-1.5 rounded-lg bg-[#0066cc] text-white text-xs font-semibold flex items-center gap-1">
                      View Itinerary <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </RevealOnScroll>
      </section>

      {/* 4. Interactive FAQs Accordion (30 Sundays style) */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 py-8">
        <RevealOnScroll>
          <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-2xs">
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight mb-5">
              Frequently Asked Questions
            </h2>
            <div className="divide-y divide-slate-200/80">
              {FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={idx} className="py-3.5 first:pt-0 last:pb-0">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      className="w-full flex items-center justify-between gap-4 text-left cursor-pointer"
                    >
                      <span className="text-sm font-bold text-slate-900">{faq.q}</span>
                      <span className="w-7 h-7 rounded-lg bg-slate-100 text-slate-600 flex items-center justify-center shrink-0">
                        {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                      </span>
                    </button>
                    {isOpen && (
                      <p className="text-xs sm:text-sm text-slate-600 mt-2.5 leading-relaxed pr-8">
                        {faq.a}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </RevealOnScroll>
      </section>

      {/* 5. Custom Trip Planner & About Raju Tours & Travels (30 Sundays lead form + Kolhapur Office) */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 pt-4 pb-12">
        <RevealOnScroll>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Custom Trip Planner Form */}
            <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 shadow-2xs p-6 sm:p-8">
              <div className="mb-5">
                <span className="text-xs font-bold uppercase tracking-wider text-[#0066cc]">
                  Custom Trip Planner
                </span>
                <h2 className="text-xl font-extrabold text-slate-900 mt-0.5">
                  Plan Your Customized Holiday or Group Trip
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Share your dates &amp; destination—our Kolhapur travel experts will send a personalized itinerary with transparent pricing.
                </p>
              </div>

              {plannerSubmitted ? (
                <div className="p-6 rounded-xl bg-emerald-50 border border-emerald-200 text-center space-y-2.5">
                  <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
                  <h3 className="text-base font-bold text-slate-900">Trip Request Received!</h3>
                  <p className="text-xs text-slate-600">
                    Thank you! Our team at Raju Tours & Travels (Rajarampuri, Kolhapur) will contact you shortly with custom options.
                  </p>
                  <button
                    type="button"
                    onClick={() => setPlannerSubmitted(false)}
                    className="px-4 py-2 rounded-lg bg-[#0066cc] text-white text-xs font-semibold cursor-pointer"
                  >
                    Plan Another Trip
                  </button>
                </div>
              ) : (
                <form onSubmit={handlePlannerSubmit} className="space-y-3.5">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <input
                      type="text"
                      required
                      placeholder="Your Name *"
                      value={planner.name}
                      onChange={(e) => setPlanner({ ...planner, name: e.target.value })}
                      className="px-3.5 py-2.5 rounded-lg border border-slate-200 text-xs font-medium focus:outline-hidden focus:border-[#0066cc]"
                    />
                    <input
                      type="email"
                      required
                      placeholder="Email Address *"
                      value={planner.email}
                      onChange={(e) => setPlanner({ ...planner, email: e.target.value })}
                      className="px-3.5 py-2.5 rounded-lg border border-slate-200 text-xs font-medium focus:outline-hidden focus:border-[#0066cc]"
                    />
                    <input
                      type="tel"
                      required
                      placeholder="Mobile / WhatsApp *"
                      value={planner.phone}
                      onChange={(e) => setPlanner({ ...planner, phone: e.target.value })}
                      className="px-3.5 py-2.5 rounded-lg border border-slate-200 text-xs font-medium focus:outline-hidden focus:border-[#0066cc]"
                    />
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    <select
                      value={planner.destination}
                      onChange={(e) => setPlanner({ ...planner, destination: e.target.value })}
                      className="px-3 py-2.5 rounded-lg border border-slate-200 text-xs font-semibold bg-white focus:outline-hidden focus:border-[#0066cc]"
                    >
                      {['Bali', 'Thailand', 'Vietnam', 'Maldives', 'Dubai', 'Switzerland', 'Kashmir', 'Goa', 'Kerala'].map((d) => (
                        <option key={d} value={d}>{d}</option>
                      ))}
                    </select>
                    <select
                      value={planner.adults}
                      onChange={(e) => setPlanner({ ...planner, adults: e.target.value })}
                      className="px-3 py-2.5 rounded-lg border border-slate-200 text-xs font-semibold bg-white focus:outline-hidden focus:border-[#0066cc]"
                    >
                      {['1', '2', '3', '4', '5', '6+'].map((n) => (
                        <option key={n} value={n}>{n} Adults</option>
                      ))}
                    </select>
                    <select
                      value={planner.nights}
                      onChange={(e) => setPlanner({ ...planner, nights: e.target.value })}
                      className="px-3 py-2.5 rounded-lg border border-slate-200 text-xs font-semibold bg-white focus:outline-hidden focus:border-[#0066cc]"
                    >
                      {['3', '4', '5', '6', '7', '8+'].map((n) => (
                        <option key={n} value={n}>{n} Nights</option>
                      ))}
                    </select>
                    <input
                      type="date"
                      value={planner.travelDate}
                      onChange={(e) => setPlanner({ ...planner, travelDate: e.target.value })}
                      className="px-3 py-2.5 rounded-lg border border-slate-200 text-xs font-medium focus:outline-hidden focus:border-[#0066cc]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      placeholder="Departure City"
                      value={planner.departureCity}
                      onChange={(e) => setPlanner({ ...planner, departureCity: e.target.value })}
                      className="px-3.5 py-2.5 rounded-lg border border-slate-200 text-xs font-medium focus:outline-hidden focus:border-[#0066cc]"
                    />
                    <div className="flex items-center justify-between px-3.5 py-2 rounded-lg border border-slate-200 text-xs">
                      <span className="text-slate-600 font-medium">Flights already booked?</span>
                      <div className="flex items-center gap-3 font-semibold">
                        <label className="flex items-center gap-1 cursor-pointer">
                          <input type="radio" name="flightsBooked" checked={planner.flightsBooked === 'Yes'} onChange={() => setPlanner({ ...planner, flightsBooked: 'Yes' })} />
                          Yes
                        </label>
                        <label className="flex items-center gap-1 cursor-pointer">
                          <input type="radio" name="flightsBooked" checked={planner.flightsBooked === 'No'} onChange={() => setPlanner({ ...planner, flightsBooked: 'No' })} />
                          No
                        </label>
                      </div>
                    </div>
                  </div>

                  <textarea
                    rows={2}
                    placeholder="Any special requests (honeymoon, vegetarian meals, visa/forex needed)..."
                    value={planner.message}
                    onChange={(e) => setPlanner({ ...planner, message: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-xs font-medium focus:outline-hidden focus:border-[#0066cc]"
                  />

                  <button
                    type="submit"
                    disabled={plannerSubmitting}
                    className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-[#0066cc] hover:bg-[#0052a3] text-white font-semibold text-xs shadow-sm transition flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>{plannerSubmitting ? 'Sending Request...' : 'Get Custom Itinerary & Quote'}</span>
                  </button>
                </form>
              )}
            </div>

            {/* Official Office Card */}
            <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 shadow-2xs p-6 sm:p-7 space-y-4">
              <div className="flex items-center gap-2.5 pb-3 border-b border-slate-100">
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#0066cc] flex items-center justify-center shrink-0">
                  <UserCheck className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-bold text-slate-900">Rajkumar Teli (M. A)</div>
                  <div className="text-xs text-[#0066cc] font-semibold">Manager, Director — Raju Tours & Travels</div>
                </div>
              </div>

              <div className="space-y-3 text-xs sm:text-sm text-slate-600">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#0066cc] shrink-0 mt-0.5" />
                  <span>
                    2019, Yashwant Park, Nr. Dattaji Park, 8th Lane,<br />
                    Rajarampuri, Kolhapur – Pin 416008
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <PhoneCall className="w-4 h-4 text-[#0066cc] shrink-0 mt-0.5" />
                  <span>
                    Mobile: <strong className="text-slate-800">09422425629, 9765720890</strong><br />
                    Tel: <strong className="text-slate-800">0231-2533099, 0231-2523499</strong>
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Mail className="w-4 h-4 text-[#0066cc] shrink-0 mt-0.5" />
                  <span>rajutravels09@gmail.com | rajutravelsklh39@gmail.com</span>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center gap-2 text-xs text-slate-500">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Flights • Holidays • Forex • Visa • Insurance • Study Abroad • Attestation</span>
              </div>
            </div>
          </div>
        </RevealOnScroll>
      </section>
    </div>
  );
}
