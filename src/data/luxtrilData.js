// Official brand metadata, verified contacts, and verbatim preserved content
// sourced from https://www.luxtril.tech/ and the existing luxtril-salon React project.

export const BRAND = {
  name: 'LUXTRIL',
  legalName: 'Luxtril Technologies Pvt. Ltd.',
  tagline: 'GOOD HAIR. LOCAL HEART.',
  taglineSentence: 'Good hair. Local heart.',
  heroSubtitle: 'Book your chair. Skip the wait.',
  logo: '/assets/apple-touch-icon.png',
  logoSmall: '/assets/logo-64.png',
  city: 'Bhubaneswar',
  state: 'Odisha',
  country: 'India',
  locationLabel: 'Bhubaneswar, Odisha, India',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Bhubaneswar,+Odisha,+India',
  googleMapsFallbackEmbed:
    'https://maps.google.com/maps?q=Bhubaneswar,Odisha,India&hl=en&z=12&output=embed',
  images: {
    heroEditorial: 'https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=1400',
    heroBarberPhoto: '/assets/luxtril-hero-barber-photo.jpg',
    salonClassic: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=1000',
    salonStudio: 'https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?w=1000',
    localBarberIllustrated: '/assets/luxtril-hero-barbershop.jpg',
    appInterface: '/assets/luxtril-app-interface.png',
    localBarberPhoto: '/assets/figma-local-barber.webp',
    salonInterior: '/assets/figma-salon-owner.webp',
  },
  contacts: {
    officialEmail: 'luxtrilofficial@gmail.com',
    supportEmail: 'support@luxtril.com',
    privacyEmail: 'privacy@luxtril.com',
    phoneDisplay: '+91 83388 35173',
    whatsappNumber: '918338835173',
    whatsappUrl: 'https://wa.me/918338835173',
    whatsappChatUrl:
      'https://wa.me/918338835173?text=Hi%20LUXTRIL%2C%20I%20would%20like%20to%20know%20more%20about%20partnering%20%2F%20booking.',
    whatsappPartnerUrl:
      'https://wa.me/918338835173?text=Hi%20LUXTRIL%2C%20I%27d%20like%20to%20partner%20my%20salon',
  },
  socials: [
    { name: 'Instagram', handle: '@luxtril_', url: 'https://www.instagram.com/luxtril_' },
    { name: 'LinkedIn', handle: 'LUXTRIL', url: 'https://www.linkedin.com/company/luxtril/' },
    { name: 'X', handle: '@luxtrilofficial', url: 'https://x.com/luxtrilofficial' },
  ],
};

export const FORM_ENDPOINT =
  import.meta.env.VITE_FORM_ENDPOINT || '/api/submit.php';

export const AREAS = [
  'Bhubaneswar',
  'Saheed Nagar',
  'Patia',
  'Jaydev Vihar',
  'Chandrasekharpur',
  'Old Town',
];

// Existing sample salons from luxtril-salon React prototype (clearly disclaimed as demo/sample data)
export const SALONS = [
  {
    id: 1,
    name: "The Gentlemen's Room",
    area: 'Saheed Nagar',
    rating: '4.9',
    reviews: 328,
    distance: '1.2 km',
    price: '₹299',
    status: 'Available now',
    next: '10:30 AM',
    tags: ['Haircut', 'Beard', 'Styling'],
    image: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=900',
  },
  {
    id: 2,
    name: 'Urban Blade Studio',
    area: 'Patia',
    rating: '4.8',
    reviews: 214,
    distance: '2.4 km',
    price: '₹249',
    status: 'Available today',
    next: '11:00 AM',
    tags: ['Haircut', 'Beard', 'Grooming'],
    image: 'https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?w=900',
  },
  {
    id: 3,
    name: 'The Modern Man',
    area: 'Jaydev Vihar',
    rating: '4.9',
    reviews: 186,
    distance: '3.1 km',
    price: '₹349',
    status: 'Few slots left',
    next: '12:15 PM',
    tags: ['Fade', 'Styling', 'Hair Spa'],
    image: 'https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=900',
  },
];

// Existing service categories, names, descriptions and INR prices verbatim from luxtril-salon
export const SERVICE_GROUPS = [
  {
    id: 'haircut',
    filterKey: 'Haircut',
    title: 'Haircut Services',
    sub: 'Fresh cuts. Clean confidence.',
    iconKey: 'scissors',
    thumb: '/assets/luxtril-hero-barber-photo.jpg',
    services: [
      { name: 'Classic Haircut', price: '₹199' },
      { name: 'Fade Haircut', price: '₹299' },
      { name: 'Haircut & Wash', price: '₹349' },
      { name: 'Kids Haircut', price: '₹149' },
    ],
  },
  {
    id: 'beard',
    filterKey: 'Beard',
    title: 'Beard Care',
    sub: 'Sharp lines. Perfect finish.',
    iconKey: 'user',
    thumb: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=600',
    services: [
      { name: 'Beard Trim', price: '₹99' },
      { name: 'Beard Styling', price: '₹149' },
      { name: 'Hot Towel Shave', price: '₹199' },
      { name: 'Beard + Hair Combo', price: '₹399' },
    ],
  },
  {
    id: 'styling',
    filterKey: 'Styling',
    title: 'Hair Styling',
    sub: 'Make every look yours.',
    iconKey: 'sparkles',
    thumb: '/assets/figma-local-barber.webp',
    services: [
      { name: 'Hair Setting', price: '₹199' },
      { name: 'Hair Spa', price: '₹599' },
      { name: 'Smoothening', price: '₹1,499' },
      { name: 'Hair Colour', price: '₹799' },
    ],
  },
  {
    id: 'grooming',
    filterKey: 'Grooming',
    title: 'Everyday Grooming',
    sub: 'The little things that make a difference.',
    iconKey: 'heart',
    thumb: 'https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=600',
    services: [
      { name: 'Face Cleanup', price: '₹249' },
      { name: 'Head Massage', price: '₹199' },
      { name: 'Eyebrow Trim', price: '₹49' },
      { name: 'Detan Facial', price: '₹499' },
    ],
  },
];

export const ALL_SERVICES_FLAT = SERVICE_GROUPS.flatMap((group) =>
  group.services.map((svc) => ({
    ...svc,
    category: group.title,
  }))
);

export const TIME_SLOTS = [
  '10:30 AM',
  '11:00 AM',
  '12:15 PM',
  '01:00 PM',
  '03:30 PM',
  '05:00 PM',
];

export const BARBERS = [
  'Any available barber',
  'Arjun — Senior Stylist',
  'Rahul — Barber',
  'Book with first available',
];

// Customer reviews verbatim from live https://www.luxtril.tech/
export const LIVE_CUSTOMER_REVIEWS = [
  {
    quote: '“I booked a chair for 6pm and walked straight in. No token, no waiting.”',
    name: 'Riya',
    location: 'Bhubaneswar',
    rating: '5.0',
    group: 'customer',
    avatar: '/assets/avatars/woman-1.jpg?v=2',
  },
  {
    quote: '“Finally a simple way to see prices and times before leaving home.”',
    name: 'Ankit',
    location: 'Saheed Nagar',
    rating: '5.0',
    group: 'customer',
    avatar: '/assets/avatars/man-1.jpg?v=2',
  },
  {
    quote: '“My barber knows my name and now my slot too. Perfect.”',
    name: 'Suman',
    location: 'Old Town',
    rating: '5.0',
    group: 'customer',
    avatar: '/assets/avatars/man-2.jpg?v=2',
  },
];

// Customer reviews verbatim from existing luxtril-salon React prototype
export const PROTO_CUSTOMER_REVIEWS = [
  {
    quote: '“Booking was straightforward and I found a great barber just around the corner.”',
    name: 'Aarav P.',
    location: 'Bhubaneswar',
    rating: '5.0',
    group: 'customer',
    avatar: '/assets/avatars/man-3.jpg?v=2',
  },
  {
    quote: '“I could compare services and prices before choosing. Such a convenient idea.”',
    name: 'Sneha R.',
    location: 'Patia',
    rating: '5.0',
    group: 'customer',
    avatar: '/assets/avatars/woman-2.jpg?v=2',
  },
  {
    quote: '“A clean, simple way to find grooming services that fit my schedule.”',
    name: 'Rahul M.',
    location: 'Saheed Nagar',
    rating: '5.0',
    group: 'customer',
    avatar: '/assets/avatars/man-4.jpg?v=2',
  },
];

// Partner testimonials verbatim from live https://www.luxtril.tech/for-salons.html
export const PARTNER_REVIEWS = [
  {
    quote:
      '“Customers finally book a time instead of asking how long the wait is. My evenings are calmer.”',
    name: 'Salon owner',
    location: 'Saheed Nagar',
    rating: '5.0',
    group: 'partner',
    avatar: '/assets/avatars/man-5.jpg?v=2',
  },
  {
    quote: '“The profile was easy to set up and the team explained everything in one call.”',
    name: 'Unisex salon',
    location: 'Unit-4',
    rating: '5.0',
    group: 'partner',
    avatar: '/assets/avatars/man-6.jpg?v=2',
  },
  {
    quote: '“New neighbours found us online in the first week. The WhatsApp button makes it easy.”',
    name: 'Barber shop',
    location: 'Old Town',
    rating: '5.0',
    group: 'partner',
    avatar: '/assets/avatars/man-7.jpg?v=2',
  },
];

// Salon owner benefits, problems, steps & FAQs verbatim from live for-salons.html
export const OWNER_TOOLS = [
  'Your own salon profile and story',
  'Your services, prices and team',
  'A clear way to manage booking requests',
  'Helpful support to get set up',
];

export const OWNER_HIGHLIGHTS = [
  'Build your online salon profile',
  'Display services and transparent pricing',
  'Manage appointment requests',
  'Promote your salon locally',
];

export const OWNER_BENEFITS = [
  {
    iconKey: 'arrow',
    title: 'More bookings',
    body: 'Get discovered by customers searching your neighbourhood for a haircut, beard trim or styling.',
  },
  {
    iconKey: 'clock',
    title: 'Fewer empty slots',
    body: 'Let customers book open times in advance so quiet hours become productive hours.',
  },
  {
    iconKey: 'rupee',
    title: 'You set the price',
    body: 'Publish your own services and prices. No hidden charges, no surprises for you or your customers.',
  },
  {
    iconKey: 'phone',
    title: 'Booking alerts',
    body: 'Receive new booking requests through a simple dashboard and WhatsApp-style updates.',
  },
  {
    iconKey: 'pin',
    title: 'Local by design',
    body: 'We prioritise your neighbourhood first, so nearby customers find you before anyone else.',
  },
  {
    iconKey: 'edit',
    title: 'Easy to manage',
    body: 'Update timings, services and holidays in one place—no technical knowledge required.',
  },
];

export const OWNER_PROBLEMS = [
  {
    title: 'Long waiting queues',
    body: 'Customers book a real time instead of crowding the shop for a serial number.',
  },
  {
    title: 'No-shows & confusion',
    body: 'Clear appointment confirmation and contact details keep everyone on the same page.',
  },
  {
    title: 'No online presence',
    body: 'A ready-made salon page turns word-of-mouth into an always-open shopfront.',
  },
  {
    title: 'Unclear pricing',
    body: 'Services and prices are shown up front, building trust before the first visit.',
  },
  {
    title: 'Missed new customers',
    body: 'Nearby people searching for grooming see your salon while they are deciding.',
  },
  {
    title: 'Too much admin',
    body: 'Bookings, timings and messages live in one simple place, not scattered notebooks.',
  },
];

export const PARTNERSHIP_STEPS = [
  {
    num: '01',
    title: 'Say hello',
    body: 'Message us on WhatsApp or send the form below with your salon name, neighbourhood and contact number.',
  },
  {
    num: '02',
    title: 'Quick verification',
    body: 'We confirm your details and have a short call to understand your services, team and ideal timings.',
  },
  {
    num: '03',
    title: 'Set up your page',
    body: 'Add photos, services, prices and your weekly schedule. We help at every step.',
  },
  {
    num: '04',
    title: 'Go live & get booked',
    body: 'Your salon appears to nearby customers and booking requests start arriving.',
  },
];

export const HOW_IT_WORKS_STEPS = [
  {
    num: '01',
    title: 'Discover',
    altTitle: 'Find your local',
    body: 'Explore trusted salons around your neighbourhood.',
    detail:
      'Browse independent salons by neighbourhood, services and the details that matter to you.',
  },
  {
    num: '02',
    title: 'Choose your slot',
    altTitle: 'Choose your service',
    body: 'Pick a service, professional and convenient time.',
    detail:
      'See what’s offered, meet the team and check clear example prices before you decide.',
  },
  {
    num: '03',
    title: 'Arrive & enjoy',
    altTitle: 'Pick a time',
    body: 'Show up on time and enjoy your grooming session.',
    detail:
      'Choose an available appointment time and book your seat. Arrive when it’s nearly your turn—no waiting around for a serial number.',
  },
];

export const NO_SURPRISES = [
  {
    num: '01',
    title: 'Clear service details',
    body: 'Understand what’s included and how long a visit may take.',
  },
  {
    num: '02',
    title: 'Local people, real craft',
    body: 'Discover independent neighbourhood businesses and the people behind them.',
  },
  {
    num: '03',
    title: 'Support when you need it',
    body: 'Find answers or get in touch through our help centre.',
  },
];

export const PROFILE_FEATURES = [
  {
    iconKey: 'store',
    title: 'Salon details',
    body: 'Location, hours, photos and contact information in one place.',
  },
  {
    iconKey: 'scissors',
    title: 'Services & pricing',
    body: 'Explore haircut, beard care, styling and everyday grooming menus.',
  },
  {
    iconKey: 'calendar',
    title: 'Available time slots',
    body: 'Choose from the appointment times offered by the salon.',
  },
  {
    iconKey: 'user',
    title: 'Choose your barber',
    body: 'See available professionals and select your preferred barber when offered.',
  },
];

// Booking FAQs (from luxtril-salon + live index.html + live help.html)
export const BOOKING_FAQS = [
  {
    q: 'How do I book a salon appointment?',
    a: 'Choose a nearby salon, select a service, pick an available time slot and confirm your booking.',
  },
  {
    q: 'Can I book these salons right now?',
    a: 'This is a preview of LUXTRIL. The businesses, INR prices and available times shown are examples, not live listings or confirmed appointments.',
  },
  {
    q: 'Are the availability indicators live?',
    a: 'This demo shows sample availability. A production version can connect salon calendars and booking APIs for live slot updates.',
  },
  {
    q: 'Are the salons and times on this site live?',
    a: 'No. This is a design preview. Salon listings, prices, ratings and availability are illustrative examples only.',
  },
  {
    q: 'Can I choose my barber or stylist?',
    a: 'Yes. On a salon profile, you can choose an available professional where the salon has enabled team selection.',
  },
  {
    q: 'How do I choose a service or a barber?',
    a: 'Open a salon profile to compare services, prices, ratings and the team. Choose the service and time that suit you.',
  },
  {
    q: 'How can I find a particular service?',
    a: 'Booking opens with the public launch. Until then, you can see where we’re live and the cities coming next on our vision page.',
  },
  {
    q: 'How do payments and cancellations work?',
    a: 'Payment options and cancellation windows depend on each salon. They should be displayed before you confirm a real booking.',
  },
  {
    q: 'Where will I see payment and cancellation details?',
    a: 'Before confirming a booking, review the salon’s payment, deposit and cancellation terms. This preview does not process payments.',
  },
  {
    q: 'How do I change or cancel a booking?',
    a: 'For an actual visit, use the salon’s booking details and cancellation policy. This preview does not make or manage live appointments.',
  },
];

// Salon owner FAQs verbatim from live for-salons.html + luxtril-salon
export const OWNER_FAQS = [
  {
    q: 'How can I register my salon?',
    a: "Select 'Bring My Salon Online' and submit your salon details. The LUXTRIL team can then verify your listing.",
  },
  {
    q: 'Can I bring my neighbourhood salon to LUXTRIL?',
    a: 'Yes. Salon owners can tell us a little about their business on our salon page and our team will help with next steps.',
  },
  {
    q: 'I run a salon. How do I get listed?',
    a: 'Visit our salon owners page and use the interest form—we’ll receive your details directly and follow up.',
  },
  {
    q: 'What does it cost to list my salon?',
    a: 'Listing in this preview is free. Any future commission or subscription terms will always be explained clearly before you go live.',
  },
  {
    q: 'Do I need a smartphone to manage bookings?',
    a: 'Any modern phone or computer works. You can view and manage requests from a simple web dashboard.',
  },
  {
    q: 'Can I choose which services and times are shown?',
    a: 'Yes. You control your services, prices and weekly schedule. You can pause bookings whenever you need to.',
  },
  {
    q: 'Will LUXTRIL send me customers directly?',
    a: 'LUXTRIL helps nearby customers discover your salon and request appointment times. The final appointment is confirmed by you.',
  },
];

export const BOOKING_INFO_BLOCKS = [
  {
    iconKey: 'calendar',
    title: 'Booking information',
    body: 'Choose a salon, service, professional and available appointment slot. Review the booking details before confirming.',
  },
  {
    iconKey: 'card',
    title: 'Payments & cancellations',
    body: "Payment methods, deposits and cancellation policies may vary by salon. Always review the salon's terms before booking.",
  },
  {
    iconKey: 'help',
    title: 'Need help?',
    body: 'For booking assistance, salon listing questions or account support, contact our Help Centre.',
  },
];

// Roadmap verbatim from live https://www.luxtril.tech/our-vision.html
export const ROADMAP_PHASES = [
  {
    year: '2026',
    title: 'Phase 1 · Bhubaneswar live',
    body: 'Our first live service area: Saheed Nagar, Unit-4 and Old Town.',
    tags: ['Bhubaneswar · live', 'Cuttack', 'Puri', 'Khordha'],
    live: true,
  },
  {
    year: '2027',
    title: 'Phase 2 · Major Odisha cities',
    body: "Expanding to the state's biggest neighbourhoods and salon hubs.",
    tags: [
      'Cuttack',
      'Puri',
      'Sambalpur',
      'Rourkela',
      'Berhampur',
      'Balasore',
      'Bhadrak',
      'Baripada',
      'Jharsuguda',
      'Angul',
    ],
    live: false,
  },
  {
    year: 'Next',
    title: 'Phase 3 · Across India',
    body: 'Delhi NCR, Mumbai, Kolkata, Hyderabad, Bengaluru and Chennai follow.',
    tags: ['Delhi NCR', 'Mumbai', 'Kolkata', 'Hyderabad', 'Bengaluru', 'Chennai'],
    live: false,
  },
];

export const COMING_SOON_CITIES = [
  'Cuttack',
  'Puri',
  'Sambalpur',
  'Delhi NCR',
  'Mumbai',
  'Kolkata',
  'Hyderabad',
  'Bengaluru',
  'Chennai',
];

export const COMING_NEXT_CATEGORIES = [
  {
    badge: 'COMING SOON',
    title: 'Beauty parlour',
    items: [
      'Facials, threading and waxing',
      'Bridal and party packages',
      'Beautician profiles and portfolios',
      'Advance booking by service',
    ],
  },
  {
    badge: 'COMING SOON',
    title: 'Unisex salon',
    items: [
      'Haircuts, colour and styling for all',
      'Beard, shave and grooming',
      'Family and group appointments',
      'One profile, every service',
    ],
  },
  {
    badge: 'ON THE ROADMAP',
    title: 'Beyond the chair',
    items: [
      'Home and at-home grooming',
      'Bridal and event packages',
      'Loyalty and rebooking reminders',
      'More local wellness partners',
    ],
  },
];

export const PRIVACY_DATA_ROWS = [
  {
    category: 'Personal & account information',
    examples:
      'Name, email address, phone number, profile avatar — account authentication, booking reservations and support.',
    retention: 'Transmitted to secure cloud; retained until an account-deletion request.',
  },
  {
    category: 'Location data',
    examples:
      'Approximate or precise GPS, with permission — discovering nearby salon parlors, stylists and navigation.',
    retention: 'Used for the query; not retained as continuous location history. Ephemeral or session-only.',
  },
  {
    category: 'Financial & transaction information',
    examples:
      'Booking history, transaction amount and invoice ID — appointment confirmations, payments and tax compliance.',
    retention: 'Handled through PCI-DSS payment gateways; retained as required by statutory accounting rules.',
  },
  {
    category: 'Device & app diagnostics',
    examples:
      'OS version, device model, crash logs and performance metrics — stability, diagnostics, analytics and security.',
    retention: 'Processed through services such as Google Play Services or Crashlytics; retained in aggregate for 90–180 days.',
  },
  {
    category: 'Photos & media (optional)',
    examples:
      'Profile image or hairstyle reference — profile personalisation and style requests shared with stylists.',
    retention: 'Only transmitted when you upload it; retained until you remove it or close your account.',
  },
];
