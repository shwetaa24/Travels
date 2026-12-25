import React, { useRef, useState } from 'react';
import {
  Bus, BedDouble, PhoneCall, MapPin, Mail, UserCheck,
  ShieldCheck, Sparkles, ArrowUpRight, Play, Pause, Film
} from 'lucide-react';
import RevealOnScroll from './RevealOnScroll';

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

const REEL_DESTINATIONS = [
  {
    name: 'Bali, Indonesia',
    tag: 'International Tour',
    tab: 'holidays',
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=600&auto=format&fit=crop&q=80'
  },
  {
    name: 'Kashmir Valley',
    tag: 'Domestic Tour',
    tab: 'holidays',
    image: 'https://images.unsplash.com/photo-1595815771614-ade9d652a65d?w=600&auto=format&fit=crop&q=80'
  },
  {
    name: 'Dubai, UAE',
    tag: 'Visa + Flights',
    tab: 'visa',
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=600&auto=format&fit=crop&q=80'
  },
  {
    name: 'Goa Beaches',
    tag: 'Direct Express',
    tab: 'travels',
    image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=600&auto=format&fit=crop&q=80'
  },
  {
    name: 'Maldives',
    tag: 'Luxury Resorts',
    tab: 'hotels',
    image: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=600&auto=format&fit=crop&q=80'
  },
  {
    name: 'Switzerland',
    tag: 'Europe Special',
    tab: 'holidays',
    image: 'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?w=600&auto=format&fit=crop&q=80'
  },
];

export default function HomePage({ onNavigate }) {
  const heroVideoRef = useRef(null);
  const [heroPlaying, setHeroPlaying] = useState(true);
  const [videoFailed, setVideoFailed] = useState(false);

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
            alt="Shree Travels Kolhapur"
            className="absolute inset-0 w-full h-full object-cover opacity-40 animate-ken-burns"
          />
        )}

        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-900/70 to-slate-950/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-slate-950/20" />

        {/* Subtle Video Play/Pause Control */}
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
            <div className="animate-fade-up stagger-1 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs font-medium text-blue-200">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>Rajarampuri, Kolhapur • Curated Journeys &amp; Instant Bookings</span>
            </div>

            <h1 className="animate-fade-up stagger-2 text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.12]">
              Your Complete Travel Partner in Kolhapur
            </h1>

            <p className="animate-fade-up stagger-3 text-sm sm:text-base text-slate-200 leading-relaxed">
              Book ST Buses, Private AC Sleeper Travels, Domestic &amp; International Flights, Special Tours, Visa, Passport, Foreign Exchange, and Travel Insurance—all in one place with instant e-tickets.
            </p>

            <div className="animate-fade-up stagger-4 flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('buses')}
                className="px-5 py-2.5 rounded-xl bg-[#0066cc] hover:bg-[#0052a3] text-white font-semibold text-sm shadow-lg shadow-blue-600/30 transition-all duration-300 hover:-translate-y-0.5 flex items-center gap-2 cursor-pointer"
              >
                <Bus className="w-4 h-4" />
                <span>Book ST Bus</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('travels')}
                className="px-5 py-2.5 rounded-xl bg-[#ef6614] hover:bg-[#d9550b] text-white font-semibold text-sm shadow-lg shadow-orange-600/30 transition-all duration-300 hover:-translate-y-0.5 flex items-center gap-2 cursor-pointer"
              >
                <BedDouble className="w-4 h-4" />
                <span>Private Travels</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('holidays')}
                className="px-5 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 backdrop-blur-md border border-white/25 text-white font-semibold text-sm transition-all duration-300 hover:-translate-y-0.5 cursor-pointer"
              >
                Explore Special Tours
              </button>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="px-4 py-2.5 rounded-xl text-slate-100 hover:text-white font-semibold text-sm flex items-center gap-1.5 transition cursor-pointer"
              >
                <PhoneCall className="w-4 h-4" />
                <span>09422425629</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Curated Travel Video Reels (30 Sundays editorial motion showcase) */}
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
              View Special Tours →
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

      {/* 3. Smooth Infinite Editorial Photo Marquee */}
      <section className="py-6 bg-white border-y border-slate-200/70 overflow-hidden mt-4">
        <div className="animate-marquee gap-4 px-4">
          {[...REEL_DESTINATIONS, ...REEL_DESTINATIONS].map((item, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => onNavigate(item.tab)}
              className="group relative w-64 sm:w-72 h-36 sm:h-40 rounded-2xl overflow-hidden shrink-0 border border-slate-200/80 shadow-xs text-left cursor-pointer"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent" />
              <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-white/90 backdrop-blur-xs text-[10px] font-bold text-slate-900">
                {item.tag}
              </span>
              <span className="absolute top-3 right-3 w-7 h-7 rounded-full bg-white/20 backdrop-blur-md text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <ArrowUpRight className="w-4 h-4" />
              </span>
              <div className="absolute bottom-3 left-3.5 right-3.5 text-white">
                <div className="text-sm font-bold tracking-tight">{item.name}</div>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 4. Scroll-Revealed About Our Company Section */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 py-10 sm:py-14">
        <RevealOnScroll>
          <div className="bg-white rounded-2xl border border-slate-200 shadow-2xs card-lift p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-4">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0066cc]">
                <ShieldCheck className="w-4 h-4" />
                About Shree Travels
              </span>
              <h2 className="text-xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                Trusted Travel &amp; Tour Agency in Kolhapur
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                <strong className="text-slate-900">Shree Travels</strong> is a full-service authorized travel agency based in Rajarampuri, Kolhapur. Led by <strong className="text-slate-900">Rajkumar Teli (M. A), Manager &amp; Director</strong>, we assist families, corporate travelers, and students with seamless end-to-end travel planning.
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                We offer authorized bookings for <strong>Flights, Domestic &amp; International Special Tours, Foreign Exchange (Forex), Visa &amp; Passport, Travel &amp; Health Insurance, Train Tickets, Hotels, Car Rentals, ST &amp; Private Bus Travels, Study Abroad, and Certificate Attestation</strong>.
              </p>
            </div>

            <div className="lg:col-span-5 bg-slate-50 rounded-xl border border-slate-200/80 p-5 sm:p-6 space-y-3.5 text-xs sm:text-sm text-slate-600">
              <div className="flex items-center gap-2.5 pb-3 border-b border-slate-200">
                <div className="w-9 h-9 rounded-lg bg-blue-50 text-[#0066cc] flex items-center justify-center shrink-0">
                  <UserCheck className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-bold text-slate-900">Rajkumar Teli (M. A)</div>
                  <div className="text-xs text-[#0066cc] font-semibold">Manager, Director — Shree Travels</div>
                </div>
              </div>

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
          </div>
        </RevealOnScroll>
      </section>
    </div>
  );
}
