// Configuration & initial live inventory for each Navigation Section's Dedicated Admin Panel
// Every service (ST Bus, Private Travels, Flights, Hotels, Trains, Insurance, Holidays, Activities, Visa, 0% EMI)
// has its own dedicated admin workspace, subdomain, KPIs, inventory controls & bookings desk.

export const ADMIN_DEPARTMENTS = {
  bus: {
    id: 'bus',
    label: 'ST Bus Admin',
    shortLabel: 'ST Bus',
    domain: 'bus.admin.rajutoursandtravels.com',
    path: '/admin/bus',
    bookingTypes: ['bus'],
    theme: 'from-rose-900 via-rose-700 to-rose-600',
    accentBg: 'bg-rose-600',
    accentSoft: 'bg-rose-50 text-rose-700 border-rose-200',
    title: 'ST / MSRTC Bus Operations Admin',
    subtitle: 'Manage CBS ST Stand Platforms (1–6), Shivneri/Shivshahi/Hirkani schedules, 2+2 seat quotas & govt concessions',
    inventoryTitle: 'CBS ST Bus Fleet & Platform Schedule',
    addLabel: '+ Add ST Bus Schedule',
    itemNameLabel: 'ST Bus Service & Route',
    itemMetaLabel: 'Platform & Departure',
    priceLabel: 'Govt Tariff (₹)',
    kpis: [
      { label: 'Active ST Schedules', value: '18 Daily', note: 'Platforms 1–6 CBS' },
      { label: 'Seats Booked Today', value: '214', note: '78% Occupancy' },
      { label: 'Concession Tickets', value: '62', note: 'Women 50% & Seniors' },
      { label: 'ST Counter Revenue', value: '₹1,12,450', note: 'Fixed Govt Fare' },
    ],
    initialInventory: [
      { id: 'ST-01', name: 'MSRTC Shivneri Volvo AC (CBS → Pune)', meta: 'Platform 3 • 06:30 AM • 2+2 Seater', price: 550, capacity: '24/40 left', status: 'ACTIVE' },
      { id: 'ST-02', name: 'MSRTC Shivshahi AC (CBS → Pune)', meta: 'Platform 2 • 09:00 AM • 2+2 Seater', price: 435, capacity: '28/42 left', status: 'ACTIVE' },
      { id: 'ST-03', name: 'MSRTC Hirkani Semi-Luxury (CBS → Pune)', meta: 'Platform 1 • 01:30 PM • Non-AC', price: 360, capacity: '31/44 left', status: 'ACTIVE' },
      { id: 'ST-04', name: 'MSRTC Ashwamedh Multi-Axle (CBS → Mumbai)', meta: 'Platform 3 • 07:00 AM • Volvo AC', price: 820, capacity: '20/40 left', status: 'ACTIVE' },
      { id: 'ST-05', name: 'KSRTC Airavat Club Class (CBS → Bengaluru)', meta: 'Platform 6 • 08:30 PM • Interstate', price: 1080, capacity: '18/40 left', status: 'ACTIVE' },
    ],
    seedBookings: [
      {
        id: 'ST-732194',
        passenger: { fullName: 'Sneha Deshmukh', phone: '9765432109' },
        item: { type: 'bus', title: 'MSRTC Shivneri: CBS Kolhapur → Pune', details: 'Platform 3 • 06:30 AM • Seat 1W' },
        pricing: { total: 550, paymentLabel: 'Pay at CBS Counter' },
        status: 'CONFIRMED'
      },
      {
        id: 'ST-732110',
        passenger: { fullName: 'Vijay Kulkarni', phone: '9822114455' },
        item: { type: 'bus', title: 'MSRTC Ashwamedh: CBS Kolhapur → Mumbai', details: 'Platform 3 • 07:00 AM • Seats 5W, 6A' },
        pricing: { total: 1640, paymentLabel: 'UPI / QR' },
        status: 'CONFIRMED'
      }
    ]
  },

  travels: {
    id: 'travels',
    label: 'Travels Admin',
    shortLabel: 'Travels',
    domain: 'travels.admin.rajutoursandtravels.com',
    path: '/admin/travels',
    bookingTypes: ['travels'],
    theme: 'from-indigo-950 via-indigo-800 to-[#0066cc]',
    accentBg: 'bg-indigo-600',
    accentSoft: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    title: 'Private Luxury Travels Admin Desk',
    subtitle: 'Manage Konduskar, VRL, Sanjay, Paulo & SRS 2+1 AC Sleeper coaches, berth pricing & highway pickup hubs',
    inventoryTitle: 'Private AC Sleeper Coaches & Night Departures',
    addLabel: '+ Add Sleeper Coach',
    itemNameLabel: 'Operator & Sleeper Coach',
    itemMetaLabel: 'Route & Departure',
    priceLabel: 'Sleeper Fare (₹)',
    kpis: [
      { label: 'Active Sleeper Coaches', value: '14 Coaches', note: '5 Partner Operators' },
      { label: 'Berths Sold Tonight', value: '168', note: 'Lower & Upper Deck' },
      { label: 'CBS Lounge Check-Ins', value: '84', note: 'Opp. CBS Stand' },
      { label: 'Travels Desk Sales', value: '₹1,64,900', note: 'Avg 10% Agency Comm.' },
    ],
    initialInventory: [
      { id: 'TRV-01', name: 'Konduskar Volvo B11R AC Sleeper (2+1)', meta: 'Kolhapur → Pune • 10:30 PM', price: 850, capacity: '16/30 berths', status: 'ACTIVE' },
      { id: 'TRV-02', name: 'VRL I-Shift Multi-Axle Sleeper (2+1)', meta: 'Kolhapur → Pune • 11:15 PM', price: 900, capacity: '14/30 berths', status: 'ACTIVE' },
      { id: 'TRV-03', name: 'Sanjay BharatBenz AC Sleeper (2+1)', meta: 'Kolhapur → Pune • 09:00 PM', price: 650, capacity: '19/30 berths', status: 'ACTIVE' },
      { id: 'TRV-04', name: 'Konduskar Volvo B11R Sleeper (2+1)', meta: 'Kolhapur → Mumbai • 09:30 PM', price: 999, capacity: '15/30 berths', status: 'ACTIVE' },
      { id: 'TRV-05', name: 'Paulo Scania Multi-Axle Sleeper', meta: 'Kolhapur → Goa • 01:45 AM', price: 750, capacity: '14/30 berths', status: 'ACTIVE' },
    ],
    seedBookings: [
      {
        id: 'TRV-849201',
        passenger: { fullName: 'Prathamesh Patil', phone: '9822012345' },
        item: { type: 'travels', title: 'Konduskar Travels: Kolhapur → Pune', details: '2+1 AC Sleeper • 22:30 • Berths L4, L5' },
        pricing: { total: 1700, paymentLabel: 'UPI / QR (GPay)' },
        status: 'CONFIRMED'
      }
    ]
  },

  flights: {
    id: 'flights',
    label: 'Flight Admin',
    shortLabel: 'Flights',
    domain: 'flight.admin.rajutoursandtravels.com',
    path: '/admin/flights',
    bookingTypes: ['flight'],
    theme: 'from-sky-950 via-[#0055aa] to-sky-600',
    accentBg: 'bg-sky-600',
    accentSoft: 'bg-sky-50 text-sky-700 border-sky-200',
    title: 'Flights & IATA Air Ticketing Admin',
    subtitle: 'Manage Kolhapur (KLH), Mumbai (BOM), Pune (PNQ) & International airfares, airline PNR issuance & web check-in',
    inventoryTitle: 'Live Airline Inventory & Special Agency Fares',
    addLabel: '+ Add Special Airfare',
    itemNameLabel: 'Airline & Route',
    itemMetaLabel: 'Flight No. & Timing',
    priceLabel: 'Base Airfare (₹)',
    kpis: [
      { label: 'Tickets Issued Today', value: '34', note: 'Domestic & Intl' },
      { label: 'KLH Airport Flights', value: '6 Daily', note: 'Star Air / IndiGo' },
      { label: 'Pending Web Check-Ins', value: '7', note: 'Auto-Dispatch Ready' },
      { label: 'Air Desk Revenue', value: '₹2,84,500', note: 'IATA Accredited' },
    ],
    initialInventory: [
      { id: 'FLT-01', name: 'Star Air S5-152 (Kolhapur KLH → Mumbai BOM)', meta: 'Non-Stop • 08:40 AM • 55m', price: 3250, capacity: '14 seats', status: 'ACTIVE' },
      { id: 'FLT-02', name: 'IndiGo 6E-2041 (Delhi DEL → Mumbai BOM)', meta: 'Non-Stop • 06:00 AM • 2h 15m', price: 4850, capacity: '22 seats', status: 'ACTIVE' },
      { id: 'FLT-03', name: 'Air India AI-805 (Mumbai BOM → Bengaluru BLR)', meta: 'Non-Stop • 11:20 AM • 1h 45m', price: 5190, capacity: '18 seats', status: 'ACTIVE' },
      { id: 'FLT-04', name: 'Emirates EK-507 (Mumbai BOM → Dubai DXB)', meta: 'Non-Stop • 03:45 PM • 3h 10m', price: 18900, capacity: '9 seats', status: 'ACTIVE' },
    ],
    seedBookings: [
      {
        id: 'FLT-558120',
        passenger: { fullName: 'Dr. Mahesh Joshi', phone: '9823011223' },
        item: { type: 'flight', title: 'Star Air KLH → BOM (Non-Stop)', details: 'Economy • 15kg Check-In • Web Check-In Done' },
        pricing: { total: 3250, paymentLabel: 'Credit / Debit Card' },
        status: 'CONFIRMED'
      }
    ]
  },

  hotels: {
    id: 'hotels',
    label: 'Hotel Admin',
    shortLabel: 'Hotels',
    domain: 'hotel.admin.rajutoursandtravels.com',
    path: '/admin/hotels',
    bookingTypes: ['hotel'],
    theme: 'from-amber-950 via-amber-800 to-orange-700',
    accentBg: 'bg-amber-600',
    accentSoft: 'bg-amber-50 text-amber-800 border-amber-200',
    title: 'Hotels, Resorts & Room Inventory Admin',
    subtitle: 'Manage Kolhapur pilgrim hotels, Goa beach resorts, room allotments, check-in rosters & breakfast vouchers',
    inventoryTitle: 'Partner Hotels & Room Night Tariffs',
    addLabel: '+ Add Partner Hotel',
    itemNameLabel: 'Property Name & City',
    itemMetaLabel: 'Room Category & Meal Plan',
    priceLabel: 'Per Night (₹)',
    kpis: [
      { label: 'Partner Properties', value: '28 Hotels', note: 'Kolhapur, Goa, Dubai' },
      { label: 'Active Check-Ins', value: '19 Rooms', note: 'Today Occupancy 82%' },
      { label: 'Pay-at-Hotel Vouchers', value: '11', note: 'Confirmed' },
      { label: 'Hotel Desk Revenue', value: '₹1,42,800', note: 'Free Breakfast Plans' },
    ],
    initialInventory: [
      { id: 'HTL-01', name: 'Hotel Sayaji Kolhapur (5-Star)', meta: 'Deluxe AC Room • Free Breakfast', price: 4800, capacity: '8 rooms', status: 'ACTIVE' },
      { id: 'HTL-02', name: 'Mahalaxmi Heritage Inn (Near Ambabai Temple)', meta: 'AC Family Room • 200m from Temple', price: 1499, capacity: '12 rooms', status: 'ACTIVE' },
      { id: 'HTL-03', name: 'Taj Fort Aguada Resort & Spa (Goa)', meta: 'Sea View Cottage • Buffet Breakfast', price: 14500, capacity: '4 rooms', status: 'ACTIVE' },
      { id: 'HTL-04', name: 'Atlantis The Palm (Dubai)', meta: 'Ocean King Room • Waterpark Access', price: 28900, capacity: '3 rooms', status: 'ACTIVE' },
    ],
    seedBookings: [
      {
        id: 'HTL-394012',
        passenger: { fullName: 'Kiran & Priya Sawant', phone: '9764002211' },
        item: { type: 'hotel', title: 'Hotel Sayaji Kolhapur — Deluxe AC', details: '2 Nights • 2 Adults • Breakfast Included' },
        pricing: { total: 9600, paymentLabel: '0% EMI (HDFC • 3 Mos)' },
        status: 'CONFIRMED'
      }
    ]
  },

  trains: {
    id: 'trains',
    label: 'Train Admin',
    shortLabel: 'Trains',
    domain: 'train.admin.rajutoursandtravels.com',
    path: '/admin/trains',
    bookingTypes: ['train'],
    theme: 'from-orange-950 via-orange-700 to-amber-600',
    accentBg: 'bg-orange-600',
    accentSoft: 'bg-orange-50 text-orange-800 border-orange-200',
    title: 'IRCTC Railway & KOP Terminus Admin',
    subtitle: 'Manage Mahalaxmi Exp, Koyna Exp, Haripriya & Vande Bharat bookings, Tatkal queue & instant PNR tracking',
    inventoryTitle: 'KOP Station & Express Train Desk',
    addLabel: '+ Add Train Route',
    itemNameLabel: 'Train Number & Name',
    itemMetaLabel: 'Route & Departure',
    priceLabel: 'AC / SL Fare (₹)',
    kpis: [
      { label: 'IRCTC PNRs Issued', value: '96 Today', note: '₹0 UPI PG Fee' },
      { label: 'Tatkal Queue Desk', value: '14 Active', note: '10:00 AM / 11:00 AM' },
      { label: 'Confirmed Berths', value: '94%', note: 'Live Prediction' },
      { label: 'Rail Desk Volume', value: '₹78,420', note: 'Authorized Partner' },
    ],
    initialInventory: [
      { id: 'TRN-01', name: '12116 Mahalaxmi Superfast Express', meta: 'Kolhapur (KOP) → Mumbai CSMT • 03:00 PM', price: 875, capacity: '3A Avl 42', status: 'ACTIVE' },
      { id: 'TRN-02', name: '11030 Koyna Day Express', meta: 'Kolhapur (KOP) → Mumbai CSMT • 08:15 AM', price: 680, capacity: 'CC Avl 36', status: 'ACTIVE' },
      { id: 'TRN-03', name: '17416 Haripriya Express', meta: 'Kolhapur (KOP) → Tirupati • 11:40 AM', price: 1120, capacity: '3A Avl 19', status: 'ACTIVE' },
      { id: 'TRN-04', name: '22436 Vande Bharat Express', meta: 'Pune → Mumbai CSMT • 07:10 AM', price: 1450, capacity: 'EC Avl 12', status: 'ACTIVE' },
    ],
    seedBookings: [
      {
        id: 'PNR-8241905512',
        passenger: { fullName: 'Sunil Gavaskar Patil', phone: '9850998877' },
        item: { type: 'train', title: '12116 Mahalaxmi Express (3A AC)', details: 'KOP → CSMT • Coach B2, Berth 24 (Lower)' },
        pricing: { total: 875, paymentLabel: 'UPI / QR' },
        status: 'CONFIRMED'
      }
    ]
  },

  insurance: {
    id: 'insurance',
    label: 'Insurance Admin',
    shortLabel: 'Insurance',
    domain: 'insurance.admin.rajutoursandtravels.com',
    path: '/admin/insurance',
    bookingTypes: ['insurance'],
    theme: 'from-emerald-950 via-emerald-800 to-teal-600',
    accentBg: 'bg-emerald-600',
    accentSoft: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    title: 'Travel Insurance & Claims Admin Desk',
    subtitle: 'Manage Bus & Rail Trip Shield (₹49), Domestic Protect, Schengen/US Visa Medical policies & cashless claims',
    inventoryTitle: 'Active Travel Insurance Policy Plans',
    addLabel: '+ Add Insurance Plan',
    itemNameLabel: 'Policy Plan Name',
    itemMetaLabel: 'Coverage & Sum Insured',
    priceLabel: 'Base Premium (₹)',
    kpis: [
      { label: 'Policies Issued', value: '128', note: 'Instant PDF Dispatch' },
      { label: 'Active Visa Policies', value: '31', note: 'Schengen & US Ready' },
      { label: 'Open Claims Desk', value: '2', note: '100% Cashless' },
      { label: 'Premium Collected', value: '₹46,920', note: 'Zero Deductible' },
    ],
    initialInventory: [
      { id: 'INS-01', name: 'Bus & Rail Trip Shield (Kolhapur Express)', meta: 'Domestic • ₹3 Lakh Cover • ₹29/day', price: 49, capacity: 'Instant Issue', status: 'ACTIVE' },
      { id: 'INS-02', name: 'India Domestic Travel Protect', meta: 'Domestic • ₹5 Lakh Medical & Baggage', price: 199, capacity: 'Instant Issue', status: 'ACTIVE' },
      { id: 'INS-03', name: 'International Travel Guard — Silver', meta: 'Schengen/US • $100,000 Cashless', price: 890, capacity: 'Embassy PDF', status: 'ACTIVE' },
      { id: 'INS-04', name: 'Worldwide Premier Elite — Gold', meta: 'Global • $500,000 Zero Deductible', price: 1650, capacity: 'Embassy PDF', status: 'ACTIVE' },
    ],
    seedBookings: [
      {
        id: 'POL-619480',
        passenger: { fullName: 'Amit Kulkarni', phone: '9850112233' },
        item: { type: 'insurance', title: 'Travel Insurance — Bus & Rail Trip Shield', details: '5 Days • 2 Travelers • ₹3 Lakh Cover' },
        pricing: { total: 388, paymentLabel: 'Credit / Debit Card' },
        status: 'CONFIRMED'
      }
    ]
  },

  holidays: {
    id: 'holidays',
    label: 'Holiday Admin',
    shortLabel: 'Holidays',
    domain: 'holiday.admin.rajutoursandtravels.com',
    path: '/admin/holidays',
    bookingTypes: ['holiday', 'package'],
    theme: 'from-cyan-950 via-teal-800 to-cyan-600',
    accentBg: 'bg-teal-600',
    accentSoft: 'bg-teal-50 text-teal-800 border-teal-200',
    title: 'Holiday & Group Tour Packages Admin',
    subtitle: 'Manage all-inclusive vacation itineraries, Goa/Bali/Dubai/Europe batches, tour managers & custom quotes',
    inventoryTitle: 'Curated Holiday & Honeymoon Packages',
    addLabel: '+ Add Holiday Package',
    itemNameLabel: 'Package Title',
    itemMetaLabel: 'Duration & Inclusions',
    priceLabel: 'Per Person (₹)',
    kpis: [
      { label: 'Active Packages', value: '12 Tours', note: 'Domestic & Global' },
      { label: 'Confirmed Group Pax', value: '48', note: 'Dec–Jan Batches' },
      { label: 'EMI Package Bookings', value: '64%', note: '0% No-Cost EMI' },
      { label: 'Holiday Desk GMV', value: '₹4,85,000', note: 'All-Inclusive' },
    ],
    initialInventory: [
      { id: 'HOL-01', name: 'Kolhapur to Goa Beach Weekend Escape', meta: '3D/2N • Sleeper + Resort + Sightseeing', price: 6999, capacity: '12 slots', status: 'ACTIVE' },
      { id: 'HOL-02', name: 'Magical Bali Island & Nusa Penida', meta: '6D/5N • Flights + 4★ Villa + Meals', price: 48999, capacity: '8 slots', status: 'ACTIVE' },
      { id: 'HOL-03', name: 'Dubai Luxury Desert & Burj Khalifa', meta: '5D/4N • Flights + Visa + 5★ Hotel', price: 54500, capacity: '6 slots', status: 'ACTIVE' },
      { id: 'HOL-04', name: 'Tirupati–Shirdi Pilgrim Family Special', meta: '4D/3N • AC Coach + VIP Darshan', price: 8499, capacity: '18 slots', status: 'ACTIVE' },
    ],
    seedBookings: [
      {
        id: 'HOL-992104',
        passenger: { fullName: 'Desai Family (4 Pax)', phone: '9822556677' },
        item: { type: 'holiday', title: 'Kolhapur to Goa Beach Weekend Escape', details: '3D/2N • 2 Deluxe Rooms + AC Sleeper' },
        pricing: { total: 27996, paymentLabel: '0% EMI (HDFC • 6 Mos)' },
        status: 'CONFIRMED'
      }
    ]
  },

  activities: {
    id: 'activities',
    label: 'Activities Admin',
    shortLabel: 'Activities',
    domain: 'activities.admin.rajutoursandtravels.com',
    path: '/admin/activities',
    bookingTypes: ['tour', 'activity'],
    theme: 'from-purple-950 via-purple-800 to-fuchsia-700',
    accentBg: 'bg-purple-600',
    accentSoft: 'bg-purple-50 text-purple-800 border-purple-200',
    title: 'City Tours, Darshan & Activities Admin',
    subtitle: 'Manage Shri Ambabai VIP Darshan passes, Panhala Fort guided tours, sightseeing slots & local cabs',
    inventoryTitle: 'Sightseeing Passes & Darshan Time Slots',
    addLabel: '+ Add Tour / Pass',
    itemNameLabel: 'Activity / Tour Title',
    itemMetaLabel: 'City & Duration',
    priceLabel: 'Pass Price (₹)',
    kpis: [
      { label: 'Darshan Passes Today', value: '54', note: 'Ambabai VIP Entry' },
      { label: 'Heritage Cab Tours', value: '11', note: 'Panhala & Jyotiba' },
      { label: 'Global QR Vouchers', value: '18', note: 'Instant Delivery' },
      { label: 'Activities Revenue', value: '₹52,400', note: 'Skip-The-Line' },
    ],
    initialInventory: [
      { id: 'ACT-01', name: 'Shri Ambabai Mahalaxmi VIP Darshan + Prasad', meta: 'Kolhapur • 09:30 AM / 04:30 PM', price: 499, capacity: '30 passes', status: 'ACTIVE' },
      { id: 'ACT-02', name: 'Panhala Fort, Jyotiba & Rankala AC Cab Tour', meta: 'Kolhapur • Full Day Private Cab', price: 2499, capacity: '6 cabs', status: 'ACTIVE' },
      { id: 'ACT-03', name: 'Burj Khalifa 124th Floor + Desert Safari', meta: 'Dubai • Sunset Fast-Track QR', price: 5499, capacity: '15 passes', status: 'ACTIVE' },
    ],
    seedBookings: [
      {
        id: 'ACT-412098',
        passenger: { fullName: 'Meera Gokhale', phone: '9860334455' },
        item: { type: 'tour', title: 'Shri Ambabai VIP Darshan + Prasad (3 Pax)', details: 'Kolhapur • 11:00 AM Guided Slot' },
        pricing: { total: 1497, paymentLabel: 'UPI / QR' },
        status: 'CONFIRMED'
      }
    ]
  },

  visa: {
    id: 'visa',
    label: 'Visa & PSK Admin',
    shortLabel: 'Visa',
    domain: 'visa.admin.rajutoursandtravels.com',
    path: '/admin/visa',
    bookingTypes: ['visa', 'passport'],
    theme: 'from-slate-950 via-blue-900 to-indigo-800',
    accentBg: 'bg-blue-700',
    accentSoft: 'bg-blue-50 text-blue-800 border-blue-200',
    title: 'Visa Facilitation & Passport Seva Admin',
    subtitle: 'Manage Dubai 48h eVisas, Schengen/UK document pre-audits, embassy status & Kolhapur PSK Tatkal slots',
    inventoryTitle: 'Visa Countries & Passport Service Desk',
    addLabel: '+ Add Visa Country',
    itemNameLabel: 'Country / Passport Service',
    itemMetaLabel: 'Processing Time & Validity',
    priceLabel: 'Total Fee (₹)',
    kpis: [
      { label: 'Active Applications', value: '27', note: '99.4% Approval Rate' },
      { label: 'Dubai 48h Express', value: '12', note: 'OK-To-Board Ready' },
      { label: 'PSK Passport Slots', value: '9', note: 'Kolhapur PSK Desk' },
      { label: 'Visa Desk Revenue', value: '₹1,88,600', note: 'Incl. Govt Fees' },
    ],
    initialInventory: [
      { id: 'VIS-01', name: 'Dubai (UAE) 30-Day Express Tourist eVisa', meta: '48 Hours • Digital PDF + OTB', price: 6999, capacity: 'Fast Track', status: 'ACTIVE' },
      { id: 'VIS-02', name: 'Schengen Europe Tourist Visa Assistance', meta: '12–15 Days • Full Doc Audit', price: 10999, capacity: 'VFS Slot', status: 'ACTIVE' },
      { id: 'VIS-03', name: 'Thailand / Singapore Tourist eVisa', meta: '3–4 Days • 90-Day Validity', price: 3499, capacity: 'Express', status: 'ACTIVE' },
      { id: 'VIS-04', name: 'Kolhapur PSK Tatkal Passport Assistance', meta: '1–3 Days • Priority Appointment', price: 3999, capacity: 'PSK Desk', status: 'ACTIVE' },
    ],
    seedBookings: [
      {
        id: 'VIS-771204',
        passenger: { fullName: 'Nikhil Chavan', phone: '9822990011' },
        item: { type: 'visa', title: 'Dubai 30-Day Express eVisa', details: 'Passport Verified • Processing 48h' },
        pricing: { total: 6999, paymentLabel: 'Net Banking (SBI)' },
        status: 'CONFIRMED'
      }
    ]
  },

  emi: {
    id: 'emi',
    label: '0% EMI Admin',
    shortLabel: '0% EMI',
    domain: 'emi.admin.rajutoursandtravels.com',
    path: '/admin/emi',
    bookingTypes: ['emi'],
    theme: 'from-slate-900 via-amber-900 to-amber-700',
    accentBg: 'bg-amber-600',
    accentSoft: 'bg-amber-50 text-amber-900 border-amber-200',
    title: '0% No-Cost EMI & Bank Financing Admin',
    subtitle: 'Manage HDFC, ICICI, SBI, Axis & Bajaj Finserv EMI approvals, interest-free tenures & partner bank payouts',
    inventoryTitle: 'Partner Bank EMI Schemes & Tenures',
    addLabel: '+ Add Bank EMI Plan',
    itemNameLabel: 'Bank / NBFC Partner',
    itemMetaLabel: 'No-Cost Tenures & Min Amount',
    priceLabel: 'Proc. Fee (₹)',
    kpis: [
      { label: 'EMI Approvals (Mo)', value: '42', note: '30-Sec Instant' },
      { label: 'Financed Volume', value: '₹6,40,000', note: 'Holidays & Flights' },
      { label: '0% Interest Share', value: '88%', note: '3 & 6 Month Plans' },
      { label: 'Partner Banks', value: '5 Active', note: 'HDFC, ICICI, SBI, Bajaj' },
    ],
    initialInventory: [
      { id: 'EMI-01', name: 'HDFC Bank SmartEMI (0% No-Cost)', meta: '3 & 6 Months 0% • Min ₹5,000', price: 0, capacity: 'Instant API', status: 'ACTIVE' },
      { id: 'EMI-02', name: 'Bajaj Finserv EMI Network Card', meta: '3, 6, 9 Months • ₹0 Down Payment', price: 0, capacity: 'Cardless', status: 'ACTIVE' },
      { id: 'EMI-03', name: 'ICICI Bank Instant PayLater / EMI', meta: '3 & 6 Months 0% • 15-Day PayLater', price: 0, capacity: 'Instant API', status: 'ACTIVE' },
      { id: 'EMI-04', name: 'SBI & Axis Credit Card EasyEMI', meta: '3, 6, 12 Months • Auto-Debit', price: 99, capacity: 'Verified', status: 'ACTIVE' },
    ],
    seedBookings: [
      {
        id: 'EMI-301944',
        passenger: { fullName: 'Suresh Mane', phone: '9823778899' },
        item: { type: 'emi', title: 'Bajaj Finserv 0% EMI — Dubai Holiday', details: '6 Months × ₹9,083/mo • Zero Interest' },
        pricing: { total: 54500, paymentLabel: '0% EMI (Bajaj Finserv)' },
        status: 'CONFIRMED'
      }
    ]
  }
};

export const ADMIN_DEPT_LIST = Object.values(ADMIN_DEPARTMENTS);
