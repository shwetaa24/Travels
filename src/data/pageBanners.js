// Unique real photographic hero banners, color palettes, trust highlights,
// and page-specific promo offers for every single tab/page on Raju Tours & Travels.

export const PAGE_BANNERS = {
  buses: {
    badge: 'MSRTC & STATE TRANSPORT • CBS PLATFORMS 1–6',
    title: 'ST & MSRTC Bus Booking from CBS Kolhapur',
    subtitle: 'Fixed government tariff, Shivneri Volvo AC, Shivshahi & Hirkani 2+2 pushback seaters with direct CBS platform departure.',
    image: 'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?w=1600&auto=format&fit=crop&q=80',
    overlay: 'from-rose-950/90 via-rose-900/75 to-slate-950/75',
    badgeBg: 'bg-rose-500/25 border-rose-300/40 text-rose-100',
    stats: ['Fixed Govt Tariff', '50% Women Concession', 'CBS Platforms 1–6'],
    offersTitle: 'ST & MSRTC Bus Offers',
    offersSubtitle: 'State transport passes, concession fares & instant CBS counter tickets',
    breadcrumb: 'ST / MSRTC Bus Booking',
    offers: [
      {
        id: 'bus-o1',
        badge: 'MSRTC Shivneri',
        title: 'Kolhapur CBS to Pune Swargate Non-Stop AC',
        validity: 'Hourly Volvo Shivneri departures from Platform 3',
        code: 'SHIVNERI50',
        image: 'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?w=500&auto=format&fit=crop&q=80'
      },
      {
        id: 'bus-o2',
        badge: 'Govt Concession',
        title: '50% Women & Senior Citizen Concession Support',
        validity: 'Valid on MSRTC Hirkani, Shivshahi & Express buses',
        code: 'MSRTC50',
        image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=500&auto=format&fit=crop&q=80'
      },
      {
        id: 'bus-o3',
        badge: 'Interstate ST',
        title: 'KSRTC Airavat & Kadamba Direct to Bengaluru & Goa',
        validity: 'Fixed interstate tariff with zero surge pricing',
        code: 'INTERSTATE',
        image: 'https://images.unsplash.com/photo-1494515843206-f3117d3f51b7?w=500&auto=format&fit=crop&q=80'
      },
      {
        id: 'bus-o4',
        badge: 'Round Trip',
        title: 'Save ₹100 on Confirmed Return ST Bus Tickets',
        validity: 'Applicable on Pune, Mumbai & Goa routes',
        code: 'STRETURN',
        image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=500&auto=format&fit=crop&q=80'
      }
    ]
  },

  travels: {
    badge: 'PRIVATE LUXURY TRAVELS • 2+1 AC SLEEPER COACHES',
    title: 'Private Luxury Sleeper Travels from Kolhapur',
    subtitle: 'Book Konduskar, VRL, Sanjay, Paulo & SRS Multi-Axle Volvo/Scania AC Sleepers with private CBS lounge & live GPS.',
    image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=1600&auto=format&fit=crop&q=80',
    overlay: 'from-indigo-950/92 via-blue-950/78 to-slate-950/78',
    badgeBg: 'bg-indigo-500/25 border-indigo-300/40 text-indigo-100',
    stats: ['2+1 Lower & Upper Berths', 'CBS AC Waiting Lounge', 'Live Bus GPS Tracking'],
    offersTitle: 'Private Luxury Travels Deals',
    offersSubtitle: 'Exclusive discounts on Konduskar, VRL, Sanjay, Paulo & SRS AC Sleepers',
    breadcrumb: 'Private Luxury Travels',
    offers: [
      {
        id: 'trv-o1',
        badge: 'New User Offer',
        title: 'Flat 12% OFF* on Konduskar & VRL AC Sleepers',
        validity: 'Valid on Volvo B11R & BharatBenz night coaches',
        code: 'SHREEFIRST',
        image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=500&auto=format&fit=crop&q=80'
      },
      {
        id: 'trv-o2',
        badge: 'Night Sleeper',
        title: 'Kolhapur to Mumbai & Pune Overnight Cashback',
        validity: 'Flat ₹150 instant off on 2+1 single sleeper berths',
        code: 'SLEEPER150',
        image: 'https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=500&auto=format&fit=crop&q=80'
      },
      {
        id: 'trv-o3',
        badge: '0% Interest EMI',
        title: 'Split Family Sleeper Tickets into 0% EMI',
        validity: 'HDFC, ICICI, SBI & Bajaj Finserv EMI Card',
        code: 'NOCOSTEMI',
        image: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=500&auto=format&fit=crop&q=80'
      },
      {
        id: 'trv-o4',
        badge: 'Goa Express',
        title: 'Paulo & Konduskar Direct Goa Weekend Sleepers',
        validity: 'Mapusa, Panaji & Madgaon highway drops',
        code: 'GOAEXPRESS',
        image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=500&auto=format&fit=crop&q=80'
      }
    ]
  },

  flights: {
    badge: 'IATA ACCREDITED DESK • DOMESTIC & INTERNATIONAL',
    title: 'Book Cheap Flights & Non-Stop Airfares',
    subtitle: 'Instant e-Tickets from Kolhapur (KLH), Mumbai (BOM), Pune (PNQ) & Delhi (DEL) with zero convenience fee.',
    image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=1600&auto=format&fit=crop&q=80',
    overlay: 'from-sky-950/90 via-[#004c99]/75 to-slate-950/75',
    badgeBg: 'bg-sky-400/25 border-sky-200/40 text-sky-100',
    stats: ['Zero Convenience Fee', 'Instant Web Check-In', '0% Cancellation Add-on'],
    offersTitle: 'Flight Ticket Booking Offers',
    offersSubtitle: 'Lowest airfare guarantee on IndiGo, Air India, Vistara, Emirates & Star Air',
    breadcrumb: 'Flights Booking',
    offers: [
      {
        id: 'flt-o1',
        badge: 'Domestic Air',
        title: 'Flat ₹1,200 OFF on Domestic Non-Stop Flights',
        validity: 'Valid on IndiGo, Air India & Akasa Air bookings',
        code: 'FLYSAVE',
        image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=500&auto=format&fit=crop&q=80'
      },
      {
        id: 'flt-o2',
        badge: 'Kolhapur Airport',
        title: 'Direct Star Air Flights from Kolhapur (KLH)',
        validity: 'Fast connections to Mumbai, Hyderabad & Tirupati',
        code: 'KLHDIRECT',
        image: 'https://images.unsplash.com/photo-1569154941061-e231b4725ef1?w=500&auto=format&fit=crop&q=80'
      },
      {
        id: 'flt-o3',
        badge: 'International',
        title: 'Up to ₹5,000 OFF on Dubai, Singapore & Europe',
        validity: 'Emirates, Qatar Airways & Singapore Airlines',
        code: 'INTLFLY5K',
        image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=500&auto=format&fit=crop&q=80'
      },
      {
        id: 'flt-o4',
        badge: 'Student Special',
        title: 'Extra 10kg Check-In Baggage + 10% Fare Off',
        validity: 'Valid with College / University Student ID',
        code: 'STUDENTFLY',
        image: 'https://images.unsplash.com/photo-1529074963764-98f45c47344b?w=500&auto=format&fit=crop&q=80'
      }
    ]
  },

  hotels: {
    badge: 'VERIFIED STAYS & 5-STAR RESORTS • BEST RATE GUARANTEE',
    title: 'Luxury Hotels, Resorts & Pilgrim Stays',
    subtitle: 'Handpicked beachfront resorts in Goa, luxury stays in Dubai & Paris, and family hotels near Mahalaxmi Temple Kolhapur.',
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1600&auto=format&fit=crop&q=80',
    overlay: 'from-slate-950/88 via-amber-950/68 to-slate-900/78',
    badgeBg: 'bg-amber-400/25 border-amber-200/40 text-amber-100',
    stats: ['Free Cancellation', 'Complimentary Breakfast', 'Pay at Hotel Available'],
    offersTitle: 'Hotel & Resort Stay Deals',
    offersSubtitle: 'Member-only prices on verified hotels, heritage villas & 5-star resorts',
    breadcrumb: 'Hotel Booking',
    offers: [
      {
        id: 'htl-o1',
        badge: 'Resort Deal',
        title: 'Up to 30% OFF on Goa & Bali Beach Resorts',
        validity: 'Includes complimentary buffet breakfast & pool',
        code: 'RESORT30',
        image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=500&auto=format&fit=crop&q=80'
      },
      {
        id: 'htl-o2',
        badge: 'Kolhapur Stays',
        title: 'AC Family Rooms Near Ambabai Temple from ₹1,299',
        validity: 'Walking distance from CBS & Mahalaxmi Temple',
        code: 'KOPSTAY',
        image: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=500&auto=format&fit=crop&q=80'
      },
      {
        id: 'htl-o3',
        badge: 'Luxury Villas',
        title: 'Free Room Upgrade on 3+ Nights Bookings',
        validity: 'Applicable on 4-Star & 5-Star partner properties',
        code: 'UPGRADE',
        image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=500&auto=format&fit=crop&q=80'
      },
      {
        id: 'htl-o4',
        badge: 'Zero Risk',
        title: 'Book Now with ₹0 Advance & Free Cancellation',
        validity: 'Cancel up to 24 hours before check-in',
        code: 'FLEXSTAY',
        image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=500&auto=format&fit=crop&q=80'
      }
    ]
  },

  trains: {
    badge: 'IRCTC AUTHORIZED PARTNER • KOP & PAN-INDIA RAIL',
    title: 'IRCTC Train Tickets & Vande Bharat Express',
    subtitle: 'Book Mahalaxmi Express, Koyna Express, Haripriya & Vande Bharat trains with live berth availability and ₹0 UPI fee.',
    image: 'https://images.unsplash.com/photo-1474487548417-781cb71495f3?w=1600&auto=format&fit=crop&q=80',
    overlay: 'from-orange-950/90 via-amber-900/72 to-slate-950/78',
    badgeBg: 'bg-orange-400/25 border-orange-200/40 text-orange-100',
    stats: ['₹0 UPI Payment Fee', 'Instant PNR Confirmation', 'Free Cancellation Shield'],
    offersTitle: 'IRCTC Railway Booking Offers',
    offersSubtitle: 'Zero payment gateway charges & instant refunds on train ticket cancellations',
    breadcrumb: 'Train Booking',
    offers: [
      {
        id: 'trn-o1',
        badge: 'Zero PG Fee',
        title: '₹0 Payment Gateway Charge on UPI Train Bookings',
        validity: 'Valid via GPay, PhonePe, Paytm & BHIM UPI',
        code: 'ZEROIRCTC',
        image: 'https://images.unsplash.com/photo-1474487548417-781cb71495f3?w=500&auto=format&fit=crop&q=80'
      },
      {
        id: 'trn-o2',
        badge: 'Kolhapur Rail',
        title: 'Mahalaxmi & Koyna Express Direct CSMT Tickets',
        validity: 'Daily departures from Chhatrapati Shahu Terminus',
        code: 'KOPRAIL',
        image: 'https://images.unsplash.com/photo-1532105956626-9569c03602f6?w=500&auto=format&fit=crop&q=80'
      },
      {
        id: 'trn-o3',
        badge: 'Vande Bharat',
        title: 'Executive Chair Car & AC Chair Car Instant Berths',
        validity: 'Includes onboard catering & express priority',
        code: 'VANDE100',
        image: 'https://images.unsplash.com/photo-1515165562839-978bbcf18277?w=500&auto=format&fit=crop&q=80'
      },
      {
        id: 'trn-o4',
        badge: 'Full Refund',
        title: 'Free Cancellation Guarantee on All Train Classes',
        validity: '100% base fare refund straight to bank/UPI',
        code: 'RAILSAFE',
        image: 'https://images.unsplash.com/photo-1488085061387-422e29b40080?w=500&auto=format&fit=crop&q=80'
      }
    ]
  },

  insurance: {
    badge: 'CASHLESS MEDICAL & TRIP PROTECTION • INSTANT POLICY',
    title: 'Travel Insurance for Bus, Flight & Overseas Trips',
    subtitle: 'Protect your family against medical emergencies, trip cancellations, baggage loss & delays with instant digital certificates.',
    image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=1600&auto=format&fit=crop&q=80',
    overlay: 'from-emerald-950/92 via-teal-900/76 to-slate-950/78',
    badgeBg: 'bg-emerald-400/25 border-emerald-200/40 text-emerald-100',
    stats: ['Starts at ₹49/Trip', 'Schengen & US Compliant', '24x7 Cashless Claims'],
    offersTitle: 'Travel Insurance Plans & Protection Deals',
    offersSubtitle: 'Zero-paperwork policies issued in 60 seconds with WhatsApp PDF copy',
    breadcrumb: 'Travel Insurance',
    offers: [
      {
        id: 'ins-o1',
        badge: 'Bus & Rail Cover',
        title: 'Kolhapur Express Trip Shield Starting at ₹49',
        validity: '₹3 Lakh accident cover + baggage & delay shield',
        code: 'SAFE49',
        image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=500&auto=format&fit=crop&q=80'
      },
      {
        id: 'ins-o2',
        badge: 'Visa Compliant',
        title: '$100,000 Schengen & US Medical Evacuation Cover',
        validity: 'Embassy-approved digital certificate in 1 min',
        code: 'VISACOVER',
        image: 'https://images.unsplash.com/photo-1526256262350-7da7584cf5eb?w=500&auto=format&fit=crop&q=80'
      },
      {
        id: 'ins-o3',
        badge: 'Family Savings',
        title: 'Flat 20% Family Discount on 3+ Travelers',
        validity: 'Single consolidated policy for parents & kids',
        code: 'FAMILY20',
        image: 'https://images.unsplash.com/photo-1511895426328-dc8714191300?w=500&auto=format&fit=crop&q=80'
      },
      {
        id: 'ins-o4',
        badge: 'Zero Deductible',
        title: 'Gold Elite Plan with 100% Cashless Hospitalization',
        validity: 'Accepted in 150+ countries worldwide',
        code: 'GOLDZERO',
        image: 'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?w=500&auto=format&fit=crop&q=80'
      }
    ]
  },

  holidays: {
    badge: 'ALL-INCLUSIVE CURATED VACATIONS • 0% EMI AVAILABLE',
    title: 'Dream Holiday, Honeymoon & Pilgrimage Packages',
    subtitle: 'Handcrafted itineraries to Goa, Kerala, Bali, Dubai & Europe with flights, resorts, private cabs & daily meals included.',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1600&auto=format&fit=crop&q=80',
    overlay: 'from-cyan-950/88 via-teal-900/68 to-slate-950/75',
    badgeBg: 'bg-cyan-400/25 border-cyan-200/40 text-cyan-100',
    stats: ['Flights + 4/5-Star Hotels', '0% No-Cost Monthly EMI', 'Dedicated Tour Manager'],
    offersTitle: 'Holiday & Honeymoon Package Deals',
    offersSubtitle: 'All-inclusive custom family tours with easy monthly EMI options',
    breadcrumb: 'Holiday Packages',
    offers: [
      {
        id: 'hol-o1',
        badge: 'International',
        title: 'Flat ₹5,000 OFF on Bali, Dubai & Europe Packages',
        validity: 'Includes return airfare, visa & 4-star resorts',
        code: 'HOLIDAY5K',
        image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=500&auto=format&fit=crop&q=80'
      },
      {
        id: 'hol-o2',
        badge: 'Weekend Escape',
        title: '3D/2N Kolhapur to Goa Beach Package from ₹6,999',
        validity: 'AC Sleeper + Resort + North/South Goa sightseeing',
        code: 'GOAESC',
        image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=500&auto=format&fit=crop&q=80'
      },
      {
        id: 'hol-o3',
        badge: 'Honeymoon',
        title: 'Complimentary Candlelight Dinner & Villa Decor',
        validity: 'Free upgrade for newlywed couple bookings',
        code: 'ROMANCE',
        image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=500&auto=format&fit=crop&q=80'
      },
      {
        id: 'hol-o4',
        badge: 'Pilgrimage',
        title: 'Kolhapur–Tirupati–Shirdi Special Group Tours',
        validity: 'VIP darshan passes & pure veg meals included',
        code: 'DARSHAN',
        image: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=500&auto=format&fit=crop&q=80'
      }
    ]
  },

  citytours: {
    badge: 'SKIP-THE-LINE PASSES • HERITAGE & PILGRIM TOURS',
    title: 'City Sightseeing, Heritage Forts & VIP Darshan',
    subtitle: 'Instant fast-track vouchers for Kolhapur Ambabai Temple, Panhala Fort, Burj Khalifa, Eiffel Tower & guided local tours.',
    image: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=1600&auto=format&fit=crop&q=80',
    overlay: 'from-purple-950/90 via-fuchsia-950/72 to-slate-950/78',
    badgeBg: 'bg-purple-400/25 border-purple-200/40 text-purple-100',
    stats: ['Skip-The-Line Entry', 'Verified Local Guides', 'Instant Mobile Voucher'],
    offersTitle: 'Activities, Darshan & Sightseeing Deals',
    offersSubtitle: 'Curated heritage day trips, temple VIP passes & iconic attractions',
    breadcrumb: 'Activities & City Tours',
    offers: [
      {
        id: 'act-o1',
        badge: 'Kolhapur Special',
        title: 'Shri Ambabai Mahalaxmi VIP Darshan + Prasad',
        validity: 'Guided temple entry with morning & evening slots',
        code: 'AMBABAI150',
        image: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=500&auto=format&fit=crop&q=80'
      },
      {
        id: 'act-o2',
        badge: 'Heritage Tour',
        title: 'Panhala Fort, Jyotiba & Rankala AC Cab Day Tour',
        validity: 'Full-day private AC vehicle with local guide',
        code: 'PANHALA',
        image: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=500&auto=format&fit=crop&q=80'
      },
      {
        id: 'act-o3',
        badge: 'Global Icons',
        title: 'Burj Khalifa 124th Floor + Desert Safari Combo',
        validity: 'Instant QR voucher with hotel pickup in Dubai',
        code: 'DUBAIEXP',
        image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=500&auto=format&fit=crop&q=80'
      },
      {
        id: 'act-o4',
        badge: 'Group Deal',
        title: 'Flat 15% OFF on 4+ Sightseeing Passes',
        validity: 'Applicable across all domestic & global tours',
        code: 'GROUP15',
        image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=500&auto=format&fit=crop&q=80'
      }
    ]
  },

  visa: {
    badge: 'AUTHORIZED VISA FACILITATOR • 99.4% APPROVAL RATE',
    title: 'Fast-Track Tourist Visa & Passport Assistance',
    subtitle: '48-hour Dubai eVisa, Schengen Europe documentation, US/UK interview prep & PSK Fresh/Tatkal Passport appointments.',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1600&auto=format&fit=crop&q=80',
    overlay: 'from-slate-950/92 via-indigo-950/80 to-blue-950/78',
    badgeBg: 'bg-blue-400/25 border-blue-200/40 text-blue-100',
    stats: ['99.4% Approval Rate', '48h Express Dubai eVisa', 'PSK Passport Support'],
    offersTitle: 'Visa & Passport Processing Offers',
    offersSubtitle: 'End-to-end document pre-audit & fast-track embassy appointment support',
    breadcrumb: 'Visa & Passport',
    offers: [
      {
        id: 'vis-o1',
        badge: 'Express 48h',
        title: 'Dubai 30-Day Tourist eVisa with OK-To-Board',
        validity: 'Digital delivery in 48 hours on WhatsApp',
        code: 'DUBAI48',
        image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=500&auto=format&fit=crop&q=80'
      },
      {
        id: 'vis-o2',
        badge: 'Europe & UK',
        title: 'Free Financial Document Pre-Audit for Schengen',
        validity: 'Itinerary, hotel & cover letter preparation included',
        code: 'EUROVISA',
        image: 'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=500&auto=format&fit=crop&q=80'
      },
      {
        id: 'vis-o3',
        badge: 'Passport Desk',
        title: 'Kolhapur PSK Fresh & Tatkal Passport Slot Booking',
        validity: 'Zero-error online form filling & checklist',
        code: 'PSKFAST',
        image: 'https://images.unsplash.com/photo-1544717305-2782549b5136?w=500&auto=format&fit=crop&q=80'
      },
      {
        id: 'vis-o4',
        badge: 'Family Visa',
        title: 'Flat ₹500 OFF per Applicant on Group Visas',
        validity: 'Valid for Thailand, Singapore, Vietnam & UAE',
        code: 'FAMILYVISA',
        image: 'https://images.unsplash.com/photo-1528127269322-539801943592?w=500&auto=format&fit=crop&q=80'
      }
    ]
  },

  emi: {
    badge: 'TRAVEL NOW, PAY LATER • 0% NO-COST EMI HUB',
    title: 'Book Trips Today & Pay in Easy Monthly EMIs',
    subtitle: 'Zero interest, zero down payment & 30-second instant eligibility check across HDFC, ICICI, SBI, Axis & Bajaj Finserv.',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1600&auto=format&fit=crop&q=80',
    overlay: 'from-slate-950/92 via-amber-950/76 to-slate-900/82',
    badgeBg: 'bg-amber-400/25 border-amber-200/40 text-amber-100',
    stats: ['0% Interest (3–6 Mos)', '30-Sec Instant Approval', '5+ Partner Banks'],
    offersTitle: '0% EMI & Bank Financing Deals',
    offersSubtitle: 'Convert any bus, flight, hotel or holiday package into easy monthly installments',
    breadcrumb: '0% EMI Hub',
    offers: [
      {
        id: 'emi-o1',
        badge: '0% Interest',
        title: 'Zero Cost EMI on 3 & 6 Month Travel Plans',
        validity: 'HDFC SmartEMI, ICICI, SBI & Axis Credit Cards',
        code: 'NOCOSTEMI',
        image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=500&auto=format&fit=crop&q=80'
      },
      {
        id: 'emi-o2',
        badge: 'Cardless EMI',
        title: 'Bajaj Finserv EMI Network Card — ₹0 Down Payment',
        validity: 'Instant approval up to ₹2,50,000 for holidays',
        code: 'BAJAJZERO',
        image: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=500&auto=format&fit=crop&q=80'
      },
      {
        id: 'emi-o3',
        badge: 'Bank Cashback',
        title: 'Extra ₹750 Instant Discount on HDFC & SBI EMI',
        validity: 'Minimum booking value ₹15,000',
        code: 'BANK750',
        image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=500&auto=format&fit=crop&q=80'
      },
      {
        id: 'emi-o4',
        badge: 'Pay Later',
        title: 'Book Now & Pay in 15 Days at 0% Interest',
        validity: 'Available for repeat Raju Tours & Travels customers',
        code: 'PAYLATER',
        image: 'https://images.unsplash.com/photo-1518458028785-8fbcd101ebb9?w=500&auto=format&fit=crop&q=80'
      }
    ]
  },

  contact: {
    badge: '24x7 KOLHAPUR SUPPORT • CBS STATION ROAD',
    title: 'Contact Raju Tours & Travels, Kolhapur',
    subtitle: 'Call, WhatsApp or visit our CBS Kolhapur counter for instant ticket booking, group quotes & refund support.',
    image: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?w=1600&auto=format&fit=crop&q=80',
    overlay: 'from-slate-950/90 via-[#004c99]/78 to-slate-900/78',
    badgeBg: 'bg-sky-400/25 border-sky-200/40 text-sky-100',
    stats: ['Helpline: 0231-2651234', 'WhatsApp: +91 98220 12345', 'Open All 7 Days'],
    offersTitle: 'Contact Support',
    offersSubtitle: 'Reach our Kolhapur travel experts anytime',
    breadcrumb: 'Contact Us',
    offers: []
  },

  home: {
    badge: 'TRUSTED CBS KOLHAPUR TRAVEL AGENCY • EST. 2008',
    title: 'Welcome to Raju Tours & Travels, Kolhapur',
    subtitle: 'Your one-stop authorized booking counter opposite Central Bus Stand (CBS) for ST Buses, Private Sleepers, Flights, Trains, Visa & Insurance.',
    image: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1600&auto=format&fit=crop&q=80',
    overlay: 'from-slate-950/90 via-[#004488]/78 to-orange-950/75',
    badgeBg: 'bg-orange-400/25 border-orange-200/40 text-orange-100',
    stats: ['50,000+ Happy Travelers', 'CBS Station Road Office', '24x7 Kolhapur Support'],
    offersTitle: 'Raju Tours & Travels Highlights',
    offersSubtitle: 'All travel services, verified operators & instant booking support under one roof',
    breadcrumb: 'About Raju Tours & Travels',
    offers: [
      {
        id: 'hm-o1',
        badge: 'Authorized Desk',
        title: 'Flat 12% OFF* on First Booking with Raju Tours & Travels',
        validity: 'Valid across ST Buses, Private Travels & Flights',
        code: 'SHREEFIRST',
        image: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=500&auto=format&fit=crop&q=80'
      },
      {
        id: 'hm-o2',
        badge: 'CBS Lounge',
        title: 'Free AC Waiting Lounge Opposite CBS Stand',
        validity: 'Shop No. 4 & 5, Mahalaxmi Chambers, Station Rd',
        code: 'CBSLOUNGE',
        image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=500&auto=format&fit=crop&q=80'
      },
      {
        id: 'hm-o3',
        badge: 'Trip Shield',
        title: 'Instant Travel Insurance Starting at ₹49',
        validity: 'Cashless medical & baggage cover on every trip',
        code: 'SAFE49',
        image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=500&auto=format&fit=crop&q=80'
      },
      {
        id: 'hm-o4',
        badge: '0% EMI',
        title: 'Zero Cost EMI on Holidays & Group Bookings',
        validity: 'Instant approval on 5+ major Indian banks',
        code: 'NOCOSTEMI',
        image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=500&auto=format&fit=crop&q=80'
      }
    ]
  }
};
