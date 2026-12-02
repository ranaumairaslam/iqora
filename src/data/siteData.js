import {
  Layers, Sofa, LayoutGrid, Frame, BedDouble, Armchair, ShieldCheck, Blinds
} from 'lucide-react';

export const BRAND = {
  name: 'IQORA',
  fullName: 'IQORA Cleaning Services',
  tagline: 'Carpet, Upholstery & Tile Cleaning in North Hollywood and the San Fernando Valley',
  phone: '+1 (559) 824-0198',
  phoneHref: 'tel:+15598240198',
  whatsapp: '+1 (559) 824-0198',
  whatsappHref: 'https://wa.me/15598240198?text=Hello%20IQORA%20Cleaning%20Services%2C%20I%20would%20like%20to%20get%20a%20quote%20for%20your%20cleaning%20services.%20Please%20share%20your%20availability%20and%20pricing.',
  email: 'contact@iqoracleaningservices.com',
  supportEmail: 'contact@iqoracleaningservices.com',
  address: 'North Hollywood, CA 91601, United States',
  hours: {
    weekdays: '8:00 AM – 7:00 PM',
    saturday: '9:00 AM – 5:00 PM',
    sunday: 'Closed',
  },
  rating: '4.9',
  reviewCount: '320',
  legalName: 'IQORA Cleaning Services',
  footerBlurb: 'IQORA is a family-run cleaning company serving North Hollywood and the San Fernando Valley with expert carpet, upholstery, and tile & grout cleaning, eco-friendly products, honest pricing, and a satisfaction guarantee on every job. We speak English, Spanish, Hindi, and Punjabi.',
};

export const STATS = {
  projectsCompleted: '990+',
  squareFeetCleaned: '1.2M+',
  customerSatisfaction: '98%',
  hoursSpentCleaning: '18K+',
};

export const HOME_PAGE_META = {
  title: 'Carpet & Upholstery Cleaning in Greater Los Angeles | IQORA',
  description: 'IQORA cleans carpets, sofas, rugs, mattresses, and tile across Los Angeles, Orange County, and the Inland Empire. Upfront prices and same-day appointments.',
};

export const HOME_FAQS = [
  {
    q: 'How much does carpet cleaning cost in Los Angeles?',
    a: 'Carpet cleaning with IQORA costs $40 per room, with a $120 minimum per visit. Hallways run $30 to $40 and stairs are $5 per step. Your price is confirmed before any work starts, so the amount you agree to is exactly the amount you pay at the end.',
  },
  {
    q: 'How long does carpet take to dry after cleaning?',
    a: 'Most carpets dry in about 6 to 12 hours after hot water extraction. Thick carpet, humid weather, and closed-up rooms can stretch that time. Running fans, opening a few windows, or turning on the AC helps your carpet dry faster and smell fresh sooner.',
  },
  {
    q: 'What cleaning method does IQORA use?',
    a: 'We use professional hot water extraction, often called steam cleaning. A cleaning solution loosens soil deep in the carpet fibers, then strong suction pulls the dirt and moisture back out, leaving far less sticky residue behind than rental machines do.',
  },
  {
    q: 'Can you remove pet stains and odors?',
    a: 'Yes. We apply an enzyme treatment to pet urine that breaks down the source of the odor, then clean the carpet, rug, or upholstery. Fresh accidents usually come out completely, while older urine that has soaked into the padding may fade without fully disappearing.',
  },
  {
    q: 'Are your cleaning products safe for kids and pets?',
    a: 'We choose eco-friendly cleaning products with kids and pets in mind, and extraction rinses most of the solution back out of the fibers. We suggest keeping everyone off damp carpet until it dries, mainly so fresh dirt isn\'t tracked onto clean floors.',
  },
  {
    q: 'Which areas does IQORA serve?',
    a: 'We\'re based in Los Angeles and serve 20 cities across Los Angeles County, Orange County, the Inland Empire, and Thousand Oaks, including Long Beach, Pasadena, Anaheim, Irvine, and Riverside, all at the same prices with no travel fees.',
  },
  {
    q: 'Do I need to move furniture before you arrive?',
    a: 'Please clear small items, breakables, and anything sitting on the floor before we arrive. Tell us about beds, dressers, or other heavy pieces when you book, and we\'ll explain how we\'ll clean around them so no part of the room gets left out.',
  },
  {
    q: 'Can you clean couches and sectionals?',
    a: 'Yes. Fabric sofas are $29 per seat, loveseats are $149, and U-shaped sectionals are $200. We check each fabric\'s cleaning code before we start so the method suits the material. Leather couches get a separate leather-safe cleaning at $40 per seat.',
  },
  {
    q: 'When can I book a cleaning?',
    a: 'We\'re open Monday through Friday, 9 AM to 5 PM, and same-day appointments are often available when you call early in the day. Calling or sending a WhatsApp message is the quickest way to find the next open time for an urgent spill or a move-out deadline.',
  },
  {
    q: 'How often should carpets be professionally cleaned?',
    a: 'Most homes do well with professional carpet cleaning every 12 to 18 months. Homes with pets, young kids, allergies, or heavy foot traffic benefit from cleaning every 6 to 12 months, with regular vacuuming in between visits to keep fibers in good shape.',
  },
];

export const CITIES = [
  {
    slug: 'santa-ana',
    name: 'Santa Ana',
    note: 'From downtown lofts to family homes near the Flower Streets, Santa Ana residents count on IQORA for fast-drying carpet, upholstery, and tile cleaning.',
  },
  {
    slug: 'irvine',
    name: 'Irvine',
    note: 'Irvine’s master-planned communities and corporate offices book us for eco-certified carpet and tile cleaning with same-week scheduling.',
  },
  {
    slug: 'riverside',
    name: 'Riverside',
    note: 'Serving Riverside homes and businesses — from Canyon Crest to downtown — with deep-steam carpet cleaning and heritage-safe tile care.',
  },
  {
    slug: 'san-bernardino',
    name: 'San Bernardino',
    note: 'San Bernardino families and offices rely on our truck-mounted extraction for carpets, upholstery, and tile at honest, upfront prices.',
  },
  {
    slug: 'ontario',
    name: 'Ontario',
    note: 'From Ontario Ranch homes to business parks near the airport, we keep carpets and tile floors clean with fast-drying, low-moisture methods.',
  },
  {
    slug: 'pomona',
    name: 'Pomona',
    note: 'From Victorian homes in Lincoln Park to student apartments near Cal Poly and family houses in Phillips Ranch, Pomona residents count on IQORA for carpet, upholstery, and tile cleaning.',
  },
  {
    slug: 'anaheim',
    name: 'Anaheim',
    note: 'From family homes in Anaheim Hills to the historic Colony District and condos in the Platinum Triangle, Anaheim residents count on IQORA for carpet, upholstery, and tile cleaning at LA prices.',
  },
  {
    slug: 'huntington-beach',
    name: 'Huntington Beach',
    note: 'Coastal living means sand and salt — our Huntington Beach crews specialize in deep carpet extraction and tile & grout cleaning that stands up to beach traffic.',
  },
  {
    slug: 'long-beach',
    name: 'Long Beach',
    note: 'From California Heights bungalows to Belmont Shore cottages and Alamitos Beach apartments, Long Beach residents count on IQORA for carpet, upholstery, and tile cleaning done in their homes.',
  },
  {
    slug: 'torrance',
    name: 'Torrance',
    note: 'From ranch homes in Southwood to two-story houses in North Torrance and townhomes near Del Amo, Torrance families count on IQORA for pet-friendly carpet, upholstery, and tile cleaning.',
  },
  {
    slug: 'santa-monica',
    name: 'Santa Monica',
    note: 'From Ocean Park cottages to North of Montana family homes and Downtown condos, Santa Monica residents count on IQORA to clear sand, salt, and mildew from carpet, upholstery, and tile.',
  },
  {
    slug: 'los-angeles',
    name: 'Los Angeles',
    isParent: true,
    note: 'From Silver Lake bungalows to Valley family homes and Koreatown apartments, Los Angeles residents count on IQORA for carpet, upholstery, and tile cleaning done right in their homes.',
  },
  {
    slug: 'pasadena',
    name: 'Pasadena',
    note: 'From Craftsman bungalows in Bungalow Heaven to Old Pasadena lofts and foothill homes in Hastings Ranch, Pasadena residents count on IQORA for careful carpet, upholstery, and tile cleaning.',
  },
  {
    slug: 'santa-clarita',
    name: 'Santa Clarita',
    note: 'From Valencia family homes to Saugus, Newhall, and Canyon Country, Santa Clarita residents count on IQORA for carpet, upholstery, and tile cleaning at the same prices as Los Angeles.',
  },
  {
    slug: 'thousand-oaks',
    name: 'Thousand Oaks',
    note: 'From North Ranch and Lynn Ranch to Newbury Park and Dos Vientos, Conejo Valley homeowners count on IQORA for carpet, upholstery, and tile cleaning at the same prices as Los Angeles.',
  },
  {
    slug: 'beverly-hills',
    name: 'Beverly Hills',
    note: 'From homes in the Flats to Trousdale Estates and apartments south of Wilshire, Beverly Hills residents count on IQORA for discreet, fabric-tested cleaning of carpet, upholstery, stone, and fine rugs.',
  },
  {
    slug: 'west-hollywood',
    name: 'West Hollywood',
    note: 'From Norma Triangle apartments to Sunset Strip condos and Design District lofts, West Hollywood residents count on IQORA for pet-friendly carpet, upholstery, and tile cleaning.',
  },
  {
    slug: 'culver-city',
    name: 'Culver City',
    note: 'From family homes in Carlson Park and Sunkist Park to condos near Downtown Culver City, residents count on IQORA for kid-friendly carpet, upholstery, and tile cleaning.',
  },
  {
    slug: 'glendale',
    name: 'Glendale',
    note: 'From Spanish-style homes in Rossmoyne to Downtown Glendale high-rises and foothill homes in Verdugo Woodlands, Glendale residents count on IQORA for careful carpet, upholstery, and tile cleaning.',
  },
  {
    slug: 'burbank',
    name: 'Burbank',
    note: 'From mid-century ranch homes in Magnolia Park to hillside houses and Media District condos, Burbank residents count on IQORA for carpet, upholstery, and tile cleaning just minutes from our base.',
  },
];

export const AREAS_WE_SERVE_PAGE = {
  title: 'Carpet & Upholstery Cleaning Service Areas in SoCal | IQORA',
  description:
    'Find IQORA carpet, upholstery, and tile cleaning in your city. We serve 20 cities across Los Angeles, Orange County, the Inland Empire, and in Thousand Oaks.',
  heroBadge: 'Service area',
  heroHeading: 'Carpet & Upholstery Cleaning Service Areas',
  heroIntro:
    'IQORA Cleaning Services is based in Los Angeles and serves 20 cities across Los Angeles County, Orange County, the Inland Empire, and Thousand Oaks. Find your city below for carpet, upholstery, and tile and grout cleaning with local details for your area.',
  citiesBadge: 'Find your city',
  citiesHeading: 'Our 20 Service Areas Across Southern California',
  citiesIntro:
    'Each city below has its own page for carpet, upholstery, and tile and grout cleaning, written around the homes and cleaning needs in that area. Area rugs, mattresses, leather couches, curtains, and Scotchgard protection are available in every city as well, and they can be combined with any of our carpet, upholstery, and specialty cleaning services in a single visit.',
  regions: [
    {
      label: 'Los Angeles County',
      cities: [
        {
          slug: 'los-angeles',
          name: 'Los Angeles',
          badge: 'Home base',
          description:
            'Los Angeles is our home base, and its homes cover nearly every cleaning challenge in one city: apartments with years-old carpet, 1920s bungalows with original tile, and hillside houses where sofas and rugs take daily wear. Being local also makes Los Angeles the easiest city for us to schedule.',
        },
        {
          slug: 'burbank',
          name: 'Burbank',
          description:
            'Burbank’s neighborhoods, from Magnolia Park to the Rancho, are full of mid-century ranch homes and bungalows, many with wall-to-wall carpet that has outlasted several owners. Deep extraction often revives that older carpet enough to put off replacing it, and Burbank is one of the closest cities to our base.',
        },
        {
          slug: 'glendale',
          name: 'Glendale',
          description:
            'Glendale mixes large apartment complexes with older Spanish-style homes in the hills. Renters here often need carpet cleaned before a move-out inspection, while older homes commonly have original tile and grout in kitchens and bathrooms that responds well to a deep cleaning.',
        },
        {
          slug: 'pasadena',
          name: 'Pasadena',
          description:
            'Pasadena’s Craftsman bungalows and historic homes often pair hardwood floors with area rugs, and older kitchens and baths with original tile. Wool rugs and vintage grout both need a gentler, material-specific approach than standard carpet, which is how we handle them.',
        },
        {
          slug: 'west-hollywood',
          name: 'West Hollywood',
          description:
            'Most West Hollywood residents live in apartments and condos, often on upper floors with limited street parking. Our portable extraction equipment comes right up to your unit, making carpet and sofa cleaning simple in buildings where truck-mounted systems can’t reach.',
        },
        {
          slug: 'beverly-hills',
          name: 'Beverly Hills',
          description:
            'Beverly Hills homes often feature designer upholstery, silk and wool rugs, and fine tile throughout. Those materials leave no room for guesswork, so we check fabric cleaning codes and fiber types before any cleaning solution touches them.',
        },
        {
          slug: 'santa-monica',
          name: 'Santa Monica',
          description:
            'Santa Monica’s coastal apartments and condos deal with sand tracked in from the beach and humid ocean air that can slow drying. Regular deep cleaning pulls abrasive sand out of carpet fibers before it wears them down, and running fans or AC helps rooms dry faster afterward.',
        },
        {
          slug: 'culver-city',
          name: 'Culver City',
          description:
            'Culver City blends 1940s bungalows with newer condos and townhomes around downtown and the Arts District. That mix means everything from older carpet that needs reviving to newer upholstery worth protecting with Scotchgard right after its first professional cleaning.',
        },
        {
          slug: 'torrance',
          name: 'Torrance',
          description:
            'Torrance is a South Bay city of single-family homes, many with carpeted bedrooms, tiled kitchens, and family rooms built around a big sectional. Booking carpet, tile, and upholstery cleaning together in one visit makes the most of our bundle pricing.',
        },
        {
          slug: 'long-beach',
          name: 'Long Beach',
          description:
            'Long Beach homes range from historic Craftsman houses in Bixby Knolls and Belmont Heights to apartments near the shoreline. Sand, sea air, and busy households all take a toll on carpet and upholstery, and older tile often hides years of grime in its grout lines.',
        },
        {
          slug: 'santa-clarita',
          name: 'Santa Clarita',
          description:
            'Santa Clarita’s family neighborhoods in Valencia, Saugus, and Canyon Country are mostly newer tract homes with carpeted bedrooms and busy living rooms. Dry, dusty air from the surrounding hills settles into fibers, so many families benefit from a deep cleaning every 6 to 12 months.',
        },
        {
          slug: 'pomona',
          name: 'Pomona',
          description:
            'Pomona has some of the Pomona Valley’s oldest neighborhoods, including historic homes around Lincoln Park, alongside apartments and family houses across the city. Older carpet and original tile respond well to deep cleaning, and inland dust makes regular cleaning worth scheduling.',
        },
      ],
    },
    {
      label: 'Ventura County',
      cities: [
        {
          slug: 'thousand-oaks',
          name: 'Thousand Oaks',
          description:
            'Thousand Oaks, in the Conejo Valley, is known for spacious suburban homes with several carpeted rooms, large area rugs, and family sofas that get daily use. It sits at the western edge of our service area, so visits here are scheduled ahead for a clear arrival window.',
        },
      ],
    },
    {
      label: 'Orange County',
      cities: [
        {
          slug: 'anaheim',
          name: 'Anaheim',
          description:
            'Anaheim’s neighborhoods, from the historic Colony district to Anaheim Hills, include everything from 1920s homes to newer hillside houses. Busy households, rental properties, and tiled entryways mean carpet, upholstery, and grout all see heavy wear across the city.',
        },
        {
          slug: 'santa-ana',
          name: 'Santa Ana',
          description:
            'Santa Ana’s historic neighborhoods, like Floral Park and French Park, sit alongside downtown lofts and busy family homes. Older houses often have original tile and well-used carpet, and larger households put extra wear on sofas and sectionals.',
        },
        {
          slug: 'irvine',
          name: 'Irvine',
          description:
            'Irvine’s master-planned villages are full of newer homes and condos, many with tiled kitchens and entryways alongside carpeted bedrooms. Renters make up a large share of residents, and many need a professional carpet cleaning before a move-out inspection.',
        },
        {
          slug: 'huntington-beach',
          name: 'Huntington Beach',
          description:
            'Huntington Beach homes see a steady stream of sand tracked in from the beach, plus salty, humid air near the coast. Tiled entryways and carpeted living areas both collect that grit, and deep cleaning keeps it from grinding down fibers and dulling grout.',
        },
      ],
    },
    {
      label: 'Inland Empire',
      cities: [
        {
          slug: 'riverside',
          name: 'Riverside',
          description:
            'Riverside’s larger single-family homes often have several carpeted rooms, and the hot, dry inland climate carries fine dust indoors. Riverside sits farther from our Los Angeles base, so visits are scheduled in advance, and bundling rooms and furniture into one trip saves the most.',
        },
        {
          slug: 'san-bernardino',
          name: 'San Bernardino',
          description:
            'San Bernardino homes deal with dry winds and inland dust that settle deep into carpet, rugs, and upholstery, and hard water can leave a dull film on tile floors. Visits here are scheduled ahead, so booking a few days early gives you the widest choice of times.',
        },
        {
          slug: 'ontario',
          name: 'Ontario',
          description:
            'Ontario is growing fast, with new homes in Ontario Ranch alongside established neighborhoods near downtown. New carpet stays looking new longer when it’s cleaned before dirt builds up, and freshly cleaned sofas are ideal candidates for Scotchgard protection.',
        },
      ],
    },
  ],
  coverageHeading: 'Not Sure If We Reach Your Address?',
  coverageIntro:
    'If you live near the edge of our service area or just outside one of our 20 cities, give us a call. We’ll check your address and tell you honestly whether we can schedule a visit.',
  faqs: [
    {
      q: 'Which areas does IQORA serve?',
      a: 'We serve 20 cities across four counties: 12 in Los Angeles County, 4 in Orange County, 3 in the Inland Empire, and Thousand Oaks in Ventura County. Each city has its own page for carpet, upholstery, and tile and grout cleaning with local details.',
    },
    {
      q: 'What if my city isn’t listed?',
      a: 'Call or message us with your address before booking. Nearby neighborhoods can often be added when the schedule allows, and we’ll tell you honestly if your location is outside the area we can reach reliably, rather than booking a visit we can’t keep.',
    },
    {
      q: 'Are all services available in every city?',
      a: 'Yes. Carpet, upholstery, and tile and grout cleaning are available in all 20 cities, and so are our specialty services: area rugs, mattresses, leather couches, curtains, and Scotchgard protection. You can combine several of them in a single visit to save.',
    },
    {
      q: 'Do you clean apartments and condos?',
      a: 'Yes. Our hot water extraction equipment is portable, so it goes right up to your unit instead of relying on hoses run from a truck on the street. That makes upper-floor apartments and condos in cities like West Hollywood and Santa Monica simple to clean.',
    },
    {
      q: 'How does scheduling work for cities farther away?',
      a: 'Visits to cities farther from our Los Angeles base, like Riverside, San Bernardino, and Huntington Beach, are scheduled in advance so you get a clear arrival window. Booking a few days ahead gives you the widest choice of times, especially on weekends.',
    },
    {
      q: 'Does carpet dry differently near the coast than inland?',
      a: 'Yes, a little. Most carpets dry in about 6 to 12 hours, but coastal humidity in Santa Monica, Long Beach, and Huntington Beach can slow drying, while dry inland air in Riverside and San Bernardino often speeds it up. Fans and AC help anywhere.',
    },
    {
      q: 'Do homes in inland cities need carpet cleaned more often?',
      a: 'Usually, yes. Dry inland air and wind carry fine dust into carpets and upholstery in cities like Riverside, San Bernardino, Ontario, and Santa Clarita. Homes there, especially with pets or kids, often do best with a professional cleaning every 6 to 12 months.',
    },
    {
      q: 'Does beach sand damage carpet?',
      a: 'Over time, yes. Sand is sharp and abrasive, and when it’s tracked indoors it settles deep in carpet fibers and wears them down with every step. Regular vacuuming near entryways plus periodic deep cleaning helps carpet in beach cities last much longer.',
    },
    {
      q: 'Does hard water affect tile and grout?',
      a: 'It can. Much of Southern California has hard water, and the minerals leave a dull film on tile and settle into grout lines when floors are mopped. Tile and grout cleaning lifts that buildup along with everyday grime, restoring a cleaner, brighter look.',
    },
    {
      q: 'Can you clean homes in gated communities?',
      a: 'Yes. Just let us know about gate codes, parking passes, guest registration, or elevator reservations when you book. Having access details sorted ahead of time keeps the visit on schedule and avoids delays at the gate or in the building lobby for everyone.',
    },
  ],
  ctaTitle: 'Ready for Cleaner Carpets and Furniture?',
  ctaIntro:
    'Tell us your city and what needs cleaning, and we’ll confirm your exact price before any work begins, with no hidden fees. You can also reach us directly through IQORA’s phone, WhatsApp, and email contact options.',
  ctaTrustBadges: ['Upfront, posted prices', 'No hidden fees', '20 cities served'],
};

export const AREA_CITY_PAGES = {
  'los-angeles': {
    title: 'Cleaning Services in Los Angeles, CA | Carpet & Sofa | IQORA',
    description:
      'IQORA cleans carpet, sofas, tile, rugs, mattresses, and curtains across Los Angeles and the Valley. Upfront prices, same-day appointments, and no travel fees',
    heroBadge: 'Local service area',
    heroHeading: 'Professional Cleaning Services in Los Angeles',
    heroIntro:
      'From Silver Lake bungalows to Valley family homes and Koreatown apartments, Los Angeles residents count on IQORA for carpet, upholstery, and tile cleaning done right in their homes.',
    servicesBadge: 'Available in Los Angeles',
    servicesHeading: 'Our Cleaning Services in Los Angeles',
    servicesIntro:
      'IQORA is a Los Angeles company, and every service below is done in your home with portable equipment, priced up front, and backed by our 7-day re-treat guarantee.',
    serviceDescriptions: {
      'carpet-cleaning':
        'Hot water extraction that lifts traffic lanes and pet odors from apartments and family homes, with carpet cleaning in Los Angeles starting at $40 per room.',
      'upholstery-cleaning':
        'Fabric-tested upholstery cleaning in Los Angeles for sofas, sectionals, and dining chairs, from $29 per seat.',
      'tile-and-grout-cleaning':
        'From vintage 1920s bathrooms to Saltillo floors, tile and grout cleaning in Los Angeles brings gray grout back to life at $5 per sq ft.',
      'area-rug-cleaning':
        'Wool, synthetic, and silk rugs are cleaned in your home, and area rug cleaning starts at $100 for a 5×8.',
      'mattress-cleaning':
        'Sweat, dust, and stains come out of the bed you sleep on every night with mattress cleaning, from $89 for a single.',
      'leather-couch-cleaning':
        'Leather couch cleaning at $40 per seat cleans and conditions leather so it stays soft in dry LA heat.',
      'scotchgard-protection':
        'Fresh carpet and fabric stay cleaner for longer with Scotchgard protection, applied right after cleaning.',
      'curtain-cleaning':
        'Drapes are cleaned while they’re still hanging, so nothing comes down, with curtain cleaning from $80 per window.',
    },
    whyHeading: 'Why Los Angeles Chooses IQORA',
    whyCards: [
      {
        title: 'Owner-Led Service',
        text: 'Owner Gurbaj Singh has spent 5 years cleaning Southern California homes, and IQORA has cleaned over 1,000 of them.',
      },
      {
        title: 'Local Experts',
        text: 'We know LA homes, from fragile 1920s grout to walk-up apartments without elevators and Valley homes in summer heat.',
      },
      {
        title: '7-Day Re-Treat Guarantee',
        text: 'If a stain returns within 7 days of service, we come back and re-treat the area free of charge.',
      },
    ],
    localHeading: 'Cleaning Homes in Los Angeles',
    localParagraphs: [
      [
        {
          text: 'Los Angeles homes come in every shape, and each one needs something a little different. Spanish Revival houses in Los Feliz and Hancock Park have original tile and older fabrics that need gentle products, while apartments in Koreatown and Downtown usually call for move-out carpet and bathroom cleaning on a deadline. In the Valley, family homes in Sherman Oaks and Van Nuys deal with summer dust, pets, and well-used sectionals.',
        },
      ],
      [
        {
          text: 'Whatever the home, pricing works the same way: carpet is $40 per room with a $120 minimum, sofas are $29 per seat, and tile is $5 per sq ft, all listed on our ',
        },
        {
          linkText: 'cleaning prices for carpet, upholstery, and tile',
          href: '/cleaning-services-pricing',
          textAfter: '. You get one confirmed total before work starts, and nothing is charged by the hour.',
        },
      ],
    ],
    faqHeading: 'Los Angeles Cleaning Services FAQs',
    faqs: [
      {
        q: 'Is IQORA based in Los Angeles?',
        a: 'Yes. IQORA Cleaning Services is a Los Angeles company based in North Hollywood and run by owner Gurbaj Singh. We come to you, so there’s no shop to visit. Every job is done in your home with portable equipment we carry in by hand.',
      },
      {
        q: 'Do you serve the San Fernando Valley as well as central LA?',
        a: 'Yes. We clean homes across central Los Angeles, the Westside, the Eastside, and the Valley, including Sherman Oaks, Studio City, Van Nuys, and North Hollywood. Prices are the same everywhere in the city, with no travel fees for any neighborhood.',
      },
      {
        q: 'Which cleaning services can I book in Los Angeles?',
        a: 'You can book carpet, upholstery, tile and grout, area rug, mattress, leather couch, and curtain cleaning, plus Scotchgard protection for carpet and fabric. Each one is done in your home, and any of them can be combined in a single visit.',
      },
      {
        q: 'Can I book several cleaning services in one visit?',
        a: 'Yes. Many customers book carpet, sofa, and tile cleaning together. Each service is priced on its own, and we add them up and confirm one total with you before starting. One visit also means less disruption to your day than separate appointments.',
      },
      {
        q: 'How quickly can you come to a home in Los Angeles?',
        a: 'Same-day appointments are often available, and next-day is usually easy to arrange. We work Monday to Friday, 9 AM to 5 PM. Message us in the morning with what needs cleaning, and we’ll tell you the earliest time we can be there.',
      },
      {
        q: 'Do you charge for travel or parking in Los Angeles?',
        a: 'We never charge travel fees. In neighborhoods with permit or metered parking, it helps to tell us when booking so we can plan, and a driveway spot or guest pass is always welcome. Parking never changes the price we quote you.',
      },
      {
        q: 'Can you clean a whole apartment before I move out?',
        a: 'Yes. A typical move-out visit covers carpet in the bedrooms, tile and grout in the kitchen and bathroom, and sometimes a mattress or sofa. Book a few days before your inspection so everything is dry, and we’ll confirm the full price up front.',
      },
      {
        q: 'What languages do you speak?',
        a: 'We speak English, Spanish, Hindi, and Punjabi, so you can book, ask questions, and walk through the job in the language you’re most comfortable with. Just let us know your preference when you message or call us.',
      },
      {
        q: 'How do I get a price for my home?',
        a: 'Send photos and a short description on WhatsApp, or call us. For most jobs, we can give you a clear price from the photos. Either way, we confirm your exact total in person before any cleaning starts, so there are no surprises.',
      },
      {
        q: 'Which areas outside Los Angeles do you serve?',
        a: 'Besides Los Angeles, we serve 19 other cities, including Burbank, Glendale, Pasadena, Santa Monica, and Long Beach, plus Thousand Oaks, Orange County cities like Irvine and Anaheim, and the Inland Empire, including Riverside and Ontario.',
      },
    ],
    servingHeading: 'Proudly Serving Los Angeles',
    servingSegments: [
      {
        text: 'From Echo Park apartments to Westwood condos and Valley family homes, we clean across the whole city. Just over the hills, mid-century homes are covered by our ',
      },
      {
        linkText: 'cleaning services in Burbank',
        href: '/cleaning-services-in-burbank',
        textAfter: ', and to the northeast, Spanish-style homes and high-rise condos are covered by our ',
      },
      {
        linkText: 'cleaning services in Glendale',
        href: '/cleaning-services-in-glendale',
        textAfter: '.',
      },
    ],
  },
  burbank: {
    title: 'Cleaning Services in Burbank, CA | Carpet & Sofa | IQORA',
    description:
      'IQORA cleans carpet, sofas, tile, rugs, mattresses, and curtains in Burbank homes, from mid-century ranches to condos. Upfront prices and same-day appointments',
    heroBadge: 'Local service area',
    heroHeading: 'Professional Cleaning Services in Burbank',
    heroIntro:
      'From mid-century ranch homes in Magnolia Park to hillside houses and Media District condos, Burbank residents count on IQORA for carpet, upholstery, and tile cleaning just minutes from our base.',
    servicesBadge: 'Available in Burbank',
    servicesHeading: 'Our Cleaning Services in Burbank',
    servicesIntro:
      'IQORA is based next door in North Hollywood, so Burbank homes get quick appointments for every service below, all done in your home and priced before we start.',
    serviceDescriptions: {
      'carpet-cleaning':
        'Bedroom and family room carpet in Burbank’s ranch homes is refreshed with carpet cleaning in Burbank, from $40 per room.',
      'upholstery-cleaning':
        'Mid-century sofas and well-used family sectionals are cleaned with upholstery cleaning in Burbank at $29 per seat.',
      'tile-and-grout-cleaning':
        'Original 1950s countertops, mosaic showers, and hard water spots are handled by tile and grout cleaning in Burbank.',
      'area-rug-cleaning':
        'Rugs over hardwood and tile are cleaned in place, and area rug cleaning is $120 for an 8×10.',
      'mattress-cleaning':
        'Hot valley summers mean more sweat in the bed, which mattress cleaning removes from $89 per mattress.',
      'leather-couch-cleaning':
        'Dry heat cracks untreated leather, so leather couch cleaning includes conditioning at $40 per seat.',
      'scotchgard-protection':
        'Busy family rooms stay cleaner between visits with Scotchgard protection on carpet and fabric.',
      'curtain-cleaning':
        'Valley dust settles into drapes, which curtain cleaning removes without taking them down, from $80 per window.',
    },
    whyHeading: 'Why Burbank Chooses IQORA',
    whyCards: [
      {
        title: 'Minutes Away',
        text: 'We’re based in neighboring North Hollywood, so same-day appointments in Burbank are often available.',
      },
      {
        title: 'Local Experts',
        text: 'We know mid-century tile, hillside access, and how quickly carpet dries in a Burbank summer.',
      },
      {
        title: '7-Day Re-Treat Guarantee',
        text: 'If a stain returns within 7 days of service, we come back and re-treat the area free of charge.',
      },
    ],
    localHeading: 'Cleaning Homes in Burbank',
    localParagraphs: [
      [
        {
          text: 'Many Burbank homes were built in the 1940s and 1950s, and they still have the details that come with that age: original tile countertops, small mosaic shower floors, and carpet laid over hardwood. Newer condos in the Media District and Downtown Burbank add light carpet and modern sofas, while homes in the Rancho area deal with dust and tracked-in dirt from horse trails.',
        },
      ],
      [
        {
          text: 'Burbank homes pay exactly the same as Los Angeles, with no travel fees, and every price comes from our ',
        },
        {
          linkText: 'published rates for carpet, upholstery, and tile cleaning',
          href: '/cleaning-services-pricing',
          textAfter:
            '. You get one confirmed total before work begins and pay only after you’ve seen the results.',
        },
      ],
    ],
    faqHeading: 'Burbank Cleaning Services FAQs',
    faqs: [
      {
        q: 'How close is IQORA to Burbank?',
        a: 'Very close. IQORA is based in neighboring North Hollywood, so Burbank is one of the quickest trips we make. That’s why same-day appointments in Burbank are often available, even when you message us later in the morning.',
      },
      {
        q: 'What cleaning services are available in Burbank?',
        a: 'In Burbank, we offer carpet, upholstery, tile and grout, area rug, mattress, leather couch, and curtain cleaning, along with Scotchgard protection. All of them are done in your home, and you can book one service or several together.',
      },
      {
        q: 'Which service should I start with if my whole home needs cleaning?',
        a: 'Start with the surfaces your family uses most, which is usually carpet and the main sofa. If the budget allows, add kitchen and bathroom tile. We can look at everything during one visit and help you choose what makes the biggest difference.',
      },
      {
        q: 'Can you work around my work-from-home schedule?',
        a: 'Yes. Let us know which rooms you need to stay in and when your calls are, and we’ll plan the order of work around them. Our equipment runs in short stretches, so we can pause the noisiest steps during important meetings.',
      },
      {
        q: 'Are your Burbank prices the same as in Los Angeles?',
        a: 'Yes. Every city we serve pays the same prices, so a Burbank home pays the same per room, per seat, or per square foot as a home anywhere in Los Angeles. There are no travel fees, and your total is confirmed before we start.',
      },
      {
        q: 'What should I clean before selling a Burbank home?',
        a: 'Carpet and tile make the biggest difference in listing photos and showings, followed by any sofa or rug that’s being staged. Book a few days before photos so everything is fully dry, and any grout sealing has time to cure.',
      },
      {
        q: 'Do you require a deposit to book?',
        a: 'No. There’s no deposit to book an appointment. You pay after the cleaning is finished and you’ve seen the results, by cash, card, Zelle, or Venmo. Your total is always confirmed with you before any work begins.',
      },
      {
        q: 'Can you reach homes in the Burbank Hills?',
        a: 'Yes. Hillside homes with steep driveways or long stairways are no problem, since our portable equipment is carried in by hand. Let us know about any parking limits on narrow hillside streets, so we can plan where to park.',
      },
      {
        q: 'Is there a minimum charge?',
        a: 'Carpet cleaning has a $120 minimum, which covers up to three rooms. Other services are priced by the piece or the area, such as $29 per sofa seat or $225 per shower. We’ll tell you the exact total before we start working.',
      },
      {
        q: 'How often should a Burbank home get a full deep clean?',
        a: 'Most homes do well with carpet and upholstery cleaned every 12 to 18 months, and tile and grout every 12 to 24 months. Homes with pets, young kids, or allergies may benefit from cleaning more often, especially carpet.',
      },
    ],
    servingHeading: 'Proudly Serving Burbank',
    servingSegments: [
      {
        text: 'From Magnolia Park to the Burbank Hills, we clean homes across the whole city. Just to the east, Spanish-style houses and marble-floored condos are covered by our ',
      },
      {
        linkText: 'cleaning services in Glendale',
        href: '/cleaning-services-in-glendale',
        textAfter: ', and to the south, apartments and Valley homes are covered by our ',
      },
      {
        linkText: 'cleaning services in Los Angeles',
        href: '/cleaning-services-in-los-angeles',
        textAfter: '.',
      },
    ],
  },
  glendale: {
    title: 'Cleaning Services in Glendale, CA | Carpet & Sofa | IQORA',
    description:
      'IQORA cleans carpet, sofas, tile, rugs, mattresses, and curtains in Glendale homes and high-rise condos. Free quotes, upfront prices, and same-day appointments',
    heroBadge: 'Local service area',
    heroHeading: 'Professional Cleaning Services in Glendale',
    heroIntro:
      'From Spanish-style homes in Rossmoyne to Downtown Glendale high-rises and foothill homes in Verdugo Woodlands, Glendale residents count on IQORA for careful carpet, upholstery, and tile cleaning.',
    servicesBadge: 'Available in Glendale',
    servicesHeading: 'Our Cleaning Services in Glendale',
    servicesIntro:
      'Whether it’s a single sofa or a whole home before a family gathering, every service below is done in your home or condo, with the price confirmed before we begin.',
    serviceDescriptions: {
      'carpet-cleaning':
        'Bedrooms in family homes and condos are refreshed with carpet cleaning in Glendale, from $40 per room.',
      'upholstery-cleaning':
        'Inherited chairs, formal sofas, and family sectionals are spot-tested first with upholstery cleaning in Glendale.',
      'tile-and-grout-cleaning':
        'Marble, travertine, and porcelain get pH-neutral care through tile and grout cleaning in Glendale.',
      'area-rug-cleaning':
        'Rugs in formal living rooms are cleaned in place, and area rug cleaning is $60 when added to another service.',
      'mattress-cleaning':
        'Guest beds get freshened before relatives arrive with mattress cleaning, from $99 for a queen.',
      'leather-couch-cleaning':
        'Leather sofas and recliners are cleaned and conditioned through leather couch cleaning, with a loveseat at $80.',
      'scotchgard-protection':
        'Light formal sofas stay brighter after cleaning with Scotchgard protection at $30 per seat.',
      'curtain-cleaning':
        'Lined and blackout drapes are cleaned while hanging with curtain cleaning, from $135 per window for lined panels.',
    },
    whyHeading: 'Why Glendale Chooses IQORA',
    whyCards: [
      {
        title: 'Free, Honest Quotes',
        text: 'Send photos for a free quote, and we confirm your exact total before any work begins.',
      },
      {
        title: 'Local Experts',
        text: 'We know Glendale’s marble entries, older Spanish-style tile, and high-rise building rules.',
      },
      {
        title: '7-Day Re-Treat Guarantee',
        text: 'If a stain returns within 7 days of service, we come back and re-treat the area free of charge.',
      },
    ],
    localHeading: 'Cleaning Homes in Glendale',
    localParagraphs: [
      [
        {
          text: 'Glendale homes often hold more than one generation of furniture and flooring. Houses in Adams Hill and Rossmoyne pair original tile with marble from later remodels and inherited chairs that need careful testing, while Downtown Glendale condos have light carpet and large-format porcelain. Many families also book a whole-home cleaning before holidays and gatherings, so we often handle carpet, sofas, rugs, and tile in one visit.',
        },
      ],
      [
        {
          text: 'A typical whole-home visit with three carpeted rooms, a sofa, and a shower comes to $432, using the same figures listed on our ',
        },
        {
          linkText: 'carpet, upholstery, and tile cleaning prices',
          href: '/cleaning-services-pricing',
          textAfter:
            '. Your total is confirmed before work begins, and you pay only after you’ve seen the results.',
        },
      ],
    ],
    faqHeading: 'Glendale Cleaning Services FAQs',
    faqs: [
      {
        q: 'What cleaning services do you offer in Glendale?',
        a: 'In Glendale, we offer carpet, upholstery, tile and grout, area rug, mattress, leather couch, and curtain cleaning, plus Scotchgard protection. Every service is done in your home or condo, and you can combine them in one visit.',
      },
      {
        q: 'Can you get my home ready before a big family gathering?',
        a: 'Yes. Before holidays or family events, many customers book carpet, sofa, and dining chair cleaning together, plus tile in the kitchen. Book a few days ahead so everything is dry and ready before your guests arrive.',
      },
      {
        q: 'How do you price a whole-home cleaning?',
        a: 'Each service is priced on its own and added together. For example, three carpeted rooms at $120, a three-seat sofa at $87, and one shower at $225 come to $432. We confirm your full total with you before any cleaning begins.',
      },
      {
        q: 'What does your satisfaction guarantee cover?',
        a: 'If a spot we treated reappears within 7 days of your cleaning, we come back and re-treat it free. Some stains wick back up as carpet or fabric dries, and the guarantee covers that. Just send us a photo and we’ll schedule a visit.',
      },
      {
        q: 'Can I book cleaning for my parents’ home in Glendale?',
        a: 'Yes. Many customers book cleaning for parents or relatives. You can send photos, confirm the price, and arrange access by message, and we’ll keep you updated. Payment can be made by you after the job, even if you aren’t there.',
      },
      {
        q: 'How long does a visit with several services take?',
        a: 'It depends on the size of the home. A few carpeted rooms, a sofa, and a bathroom usually take about three to four hours. We’ll give you a time estimate when you book and let you know if anything will take longer.',
      },
      {
        q: 'Which do you clean first, carpet, furniture, or tile?',
        a: 'We usually clean upholstery and tile first, then carpet last, so nothing gets tracked across freshly cleaned carpet. On a multi-service visit, we plan the order so you can keep using part of the home while each area dries.',
      },
      {
        q: 'Can you remove pet odors from the whole house?',
        a: 'In most homes, yes. Pet odors usually live in several places, including the carpet, sofa cushions, rugs, and grout. We use enzyme treatment on each one, which breaks down the source of the smell instead of covering it up.',
      },
      {
        q: 'Can you clean only part of my home?',
        a: 'Yes. You don’t need to book the whole home. We’re happy to clean a single room of carpet, one sofa, one shower, or a single rug. Carpet has a $120 minimum, and every other service is priced by the piece or the area.',
      },
      {
        q: 'Do you offer free estimates?',
        a: 'Yes. Quotes are always free. Send photos on WhatsApp for a quick price, or ask for an on-site estimate. Either way, we confirm your exact total in person before any cleaning starts, and you’re never charged for a visit you didn’t book.',
      },
    ],
    servingHeading: 'Proudly Serving Glendale',
    servingSegments: [
      {
        text: 'From Kenneth Village to Sparr Heights, we clean homes and condos across Glendale. Just east, Craftsman homes and antique furniture are covered by our ',
      },
      {
        linkText: 'cleaning services in Pasadena',
        href: '/cleaning-services-in-pasadena',
        textAfter: ', and just west, mid-century ranch homes are covered by our ',
      },
      {
        linkText: 'cleaning services in Burbank',
        href: '/cleaning-services-in-burbank',
        textAfter: '.',
      },
    ],
  },
  pasadena: {
    title: 'Cleaning Services in Pasadena, CA | Carpet & Sofa | IQORA',
    description:
      'IQORA cleans carpet, sofas, tile, rugs, mattresses, and curtains in Pasadena’s historic homes and condos. Careful methods, upfront prices, same-day visits.',
    heroBadge: 'Local service area',
    heroHeading: 'Professional Cleaning Services in Pasadena',
    heroIntro:
      'From Craftsman bungalows in Bungalow Heaven to Old Pasadena lofts and foothill homes in Hastings Ranch, Pasadena residents count on IQORA for careful carpet, upholstery, and tile cleaning.',
    servicesBadge: 'Available in Pasadena',
    servicesHeading: 'Our Cleaning Services in Pasadena',
    servicesIntro:
      'Pasadena homes often hold original tile, antique furniture, and wool rugs, so every service below starts with testing and is done in your home with the price confirmed first.',
    serviceDescriptions: {
      'carpet-cleaning':
        'Bedrooms and stairs in older homes are refreshed with carpet cleaning in Pasadena, keeping moisture off original woodwork.',
      'upholstery-cleaning':
        'Mission chairs, antique pieces, and family sofas get gentle, low-moisture upholstery cleaning in Pasadena.',
      'tile-and-grout-cleaning':
        'Batchelder fireplaces and hex-tile bathrooms are handled carefully through tile and grout cleaning in Pasadena.',
      'area-rug-cleaning':
        'Wool rugs over original hardwood are cleaned in place, and area rug cleaning is $60 when added to another service.',
      'mattress-cleaning':
        'Guest beds get a fresh start before visitors arrive with mattress cleaning, from $99 for a queen.',
      'leather-couch-cleaning':
        'Vintage club chairs and leather sofas are cleaned and conditioned through leather couch cleaning at $40 per seat.',
      'scotchgard-protection':
        'Freshly cleaned carpet and fabric resist new spills with Scotchgard protection, applied in the same visit.',
      'curtain-cleaning':
        'Heavy drapes in older homes hold dust and musty odors, which curtain cleaning removes while they hang.',
    },
    whyHeading: 'Why Pasadena Chooses IQORA',
    whyCards: [
      {
        title: 'Test Before We Clean',
        text: 'Antique fabrics, art tile, and wool are tested in a hidden spot before any product is used.',
      },
      {
        title: 'Local Experts',
        text: 'We know Pasadena’s Craftsman homes, original wood finishes, and the fragile grout that comes with them.',
      },
      {
        title: '7-Day Re-Treat Guarantee',
        text: 'If a stain returns within 7 days of service, we come back and re-treat the area free of charge.',
      },
    ],
    localHeading: 'Cleaning Homes in Pasadena',
    localParagraphs: [
      [
        {
          text: 'Pasadena is full of homes where the details matter. Craftsman bungalows in Bungalow Heaven and Madison Heights have original wood trim, Batchelder tile, and furniture as old as the house, while condos in Old Pasadena and family homes in Hastings Ranch need everyday stain and pet odor removal. Some homes near the foothills also want help with lingering smoke odor and fine ash after wildfire seasons.',
        },
      ],
      [
        {
          text: 'Prices are the same as everywhere we work: carpet at $40 per room with a $120 minimum, sofas at $29 per seat, and tile at $5 per sq ft, as shown in our ',
        },
        {
          linkText: 'price list for carpet, upholstery, and tile cleaning',
          href: '/cleaning-services-pricing',
          textAfter: '. Your total is confirmed before work begins, with no travel fees.',
        },
      ],
    ],
    faqHeading: 'Pasadena Cleaning Services FAQs',
    faqs: [
      {
        q: 'What cleaning services do you offer in Pasadena?',
        a: 'In Pasadena, we offer carpet, upholstery, tile and grout, area rug, mattress, leather couch, and curtain cleaning, plus Scotchgard protection. Every service is done in your home, and you can book one or several in the same visit.',
      },
      {
        q: 'Do you have experience cleaning historic Pasadena homes?',
        a: 'Yes. Many of the homes we clean in Pasadena are Craftsman and older houses with original tile, wood trim, and antique furniture. We test before cleaning, keep moisture away from wood finishes, and point out anything fragile before we begin.',
      },
      {
        q: 'Can you help with smoke odor after a nearby wildfire?',
        a: 'Often, yes. Light smoke odor and fine ash in carpet, sofas, rugs, and curtains usually improve a lot with deep cleaning. Heavy smoke damage that has reached walls, ducts, or insulation needs a fire restoration company first, and we’ll tell you honestly.',
      },
      {
        q: 'Should I book cleaning before or after a renovation?',
        a: 'After. Sanding, drywall, and painting create fine dust that settles into carpet, upholstery, and grout. Cover furniture and floors during the work, then book cleaning once the dust has settled, so everything is cleaned only once.',
      },
      {
        q: 'Can I book a cleaning as a gift?',
        a: 'Yes. A cleaning makes a thoughtful gift for parents, new homeowners, or a friend with a new baby. You can arrange the booking and payment, and we’ll contact the recipient to schedule a time that suits them and confirm what needs cleaning.',
      },
      {
        q: 'How should I prepare my home for a visit with several services?',
        a: 'Clear small items off the floors, remove blankets and pillows from the sofa, and take toiletries out of the shower. Keep pets in a separate room. We’ll handle the rest and let you know when each area is ready to use again.',
      },
      {
        q: 'Will cleaning remove the musty smell of an older home?',
        a: 'It usually helps a lot. Older homes often smell musty because dust, body oils, and moisture build up in carpet, drapes, rugs, and upholstery. Cleaning those surfaces removes much of the source. If damp walls or crawl spaces are the cause, those need checking.',
      },
      {
        q: 'What happens if you find damage before cleaning?',
        a: 'We’ll point it out before we start. Worn carpet, loose seams, faded fabric, or cracked grout are noted with you, so you know what cleaning can and can’t change. If cleaning could make damage worse, we’ll explain the risk and let you decide.',
      },
      {
        q: 'Can I see examples of your work?',
        a: 'Yes. Our portfolio page shows before-and-after photos from real homes, and our reviews page has feedback from customers across Southern California. You’re also welcome to send us photos of your own home, and we’ll tell you what to expect.',
      },
      {
        q: 'Is winter a good time to clean carpet and upholstery?',
        a: 'Yes. Winter is a good time to clean, especially before or after holiday guests. Drying can take a little longer on cool, damp days, so running the heater or a fan helps. We use controlled moisture so carpet and fabric still dry the same day.',
      },
    ],
    servingHeading: 'Proudly Serving Pasadena',
    servingSegments: [
      {
        text: 'From Linda Vista to Hastings Ranch, we clean homes across Pasadena. Just west, Spanish-style homes and marble-floored condos are covered by our ',
      },
      {
        linkText: 'cleaning services in Glendale',
        href: '/cleaning-services-in-glendale',
        textAfter: ', and further southwest, apartments, bungalows, and Valley homes are covered by our ',
      },
      {
        linkText: 'cleaning services in Los Angeles',
        href: '/cleaning-services-in-los-angeles',
        textAfter: '.',
      },
    ],
  },
  'west-hollywood': {
    title: 'Cleaning Services in West Hollywood | Carpet & Sofa | IQORA',
    description:
      'IQORA cleans carpet, sofas, tile, rugs, mattresses, and curtains in West Hollywood apartments and condos. Pet-friendly, upfront prices, same-day appointments.',
    heroBadge: 'Local service area',
    heroHeading: 'Professional Cleaning Services in West Hollywood',
    heroIntro:
      'From Norma Triangle apartments to Sunset Strip condos and Design District lofts, West Hollywood residents count on IQORA for pet-friendly carpet, upholstery, and tile cleaning.',
    servicesBadge: 'Available in West Hollywood',
    servicesHeading: 'Our Cleaning Services in West Hollywood',
    servicesIntro:
      'Most West Hollywood homes are apartments and condos, so every service below is carried in by hand, works in tight spaces, and can be done while you’re home or away.',
    serviceDescriptions: {
      'carpet-cleaning':
        'Pet stains and move-out carpet are handled with carpet cleaning in West Hollywood, from the $120 minimum for up to three rooms.',
      'upholstery-cleaning':
        'Designer sofas and the couch your dog has claimed are both cleaned with upholstery cleaning in West Hollywood.',
      'tile-and-grout-cleaning':
        'Subway tile showers and apartment bathrooms come clean with tile and grout cleaning in West Hollywood.',
      'area-rug-cleaning':
        'Rugs over apartment hardwood are cleaned on a protective barrier, and area rug cleaning is $100 for a 5×8.',
      'mattress-cleaning':
        'Pets sleeping on the bed leave dander and odors that mattress cleaning removes, from $99 for a queen.',
      'leather-couch-cleaning':
        'Leather sofas are cleaned and conditioned through leather couch cleaning, with a loveseat at $80.',
      'scotchgard-protection':
        'White and cream sofas stay brighter with Scotchgard protection at $30 per seat.',
      'curtain-cleaning':
        'Tall loft drapes are cleaned without coming down through curtain cleaning, from $120 per standard window.',
    },
    whyHeading: 'Why West Hollywood Chooses IQORA',
    whyCards: [
      {
        title: 'Pet-Friendly Cleaning',
        text: 'Enzyme treatment breaks down pet urine and odors at the source, in carpet, sofas, and rugs.',
      },
      {
        title: 'Local Experts',
        text: 'We know walk-up apartments, tight parking, and building rules across West Hollywood.',
      },
      {
        title: '7-Day Re-Treat Guarantee',
        text: 'If a stain returns within 7 days of service, we come back and re-treat the area free of charge.',
      },
    ],
    localHeading: 'Cleaning Homes in West Hollywood',
    localParagraphs: [
      [
        {
          text: 'West Hollywood living usually means a smaller space that works hard. Studios and one-bedrooms in the Norma Triangle and West Hollywood West often hold one sofa, one rug, and a dog who uses both, while condos along the Sunset Strip and lofts in the Design District add designer furniture and tall windows. With so many renters, cleaning often happens right before a move-out inspection or a photo shoot at home.',
        },
      ],
      [
        {
          text: 'A typical studio with carpet, a loveseat, and a bathroom comes to $669, using the figures on our ',
        },
        {
          linkText: 'carpet, upholstery, and tile price list',
          href: '/cleaning-services-pricing',
          textAfter:
            '. Walk-ups cost nothing extra, and your total is confirmed before any cleaning begins.',
        },
      ],
    ],
    faqHeading: 'West Hollywood Cleaning Services FAQs',
    faqs: [
      {
        q: 'What cleaning services do you offer in West Hollywood?',
        a: 'In West Hollywood, we offer carpet, upholstery, tile and grout, area rug, mattress, leather couch, and curtain cleaning, plus Scotchgard protection. Each service is done in your apartment or home, and they can all be combined in one visit.',
      },
      {
        q: 'How much does it cost to clean a studio apartment?',
        a: 'A typical studio with one carpeted room at the $120 minimum, a loveseat at $149, a 35 sq ft bathroom floor at $175, and a shower at $225 comes to $669. Your exact price depends on what you choose, and it’s confirmed before we start.',
      },
      {
        q: 'Can you clean my apartment while I’m away?',
        a: 'Yes. Many customers arrange access through a key, a lockbox, or a building concierge. Send us photos and confirm the price ahead of time, and we’ll send photos of the finished work. You can pay after the job, even if you aren’t home.',
      },
      {
        q: 'Can my dog stay home during the cleaning?',
        a: 'Yes, as long as they can stay in a separate room or crate while we work. Our equipment and hoses can startle pets, and wet areas need time to dry before paws walk on them. We’ll tell you when each area is ready for your pet again.',
      },
      {
        q: 'How long does it take to clean a studio apartment?',
        a: 'A studio with carpet, a sofa, and a bathroom usually takes about two to three hours. Carpet and upholstery then need 2 to 6 hours to dry. We’ll give you a time estimate when you book, so you can plan your day around it.',
      },
      {
        q: 'Which services matter most in a small apartment with a dog?',
        a: 'Usually the sofa and the carpet or rug, since that’s where dogs nap and odors build up. Enzyme treatment handles urine and drool at the source. Scotchgard on the sofa helps future accidents wipe up before they soak in.',
      },
      {
        q: 'Can you clean a rug that sits on hardwood floors?',
        a: 'Yes. We clean area rugs in your apartment and place protective barriers underneath, so moisture never reaches the hardwood. Rugs are cleaned with controlled moisture and left to dry flat, and we’ll let you know when to put furniture back.',
      },
      {
        q: 'Can you clean tall curtains in a loft?',
        a: 'Yes. Curtains are cleaned while they’re still hanging, so even tall panels in lofts and high-ceiling apartments don’t need to come down. Let us know the height of your windows when booking, so we bring the right equipment.',
      },
      {
        q: 'Can you clean my home before a photo shoot or filming?',
        a: 'Yes. Clean carpet, sofas, and tile make a big difference on camera. Book at least a day before the shoot so everything is fully dry, and tell us which rooms will be in frame so we can focus on the areas that matter most.',
      },
      {
        q: 'How should I describe stains so you can quote accurately?',
        a: 'Tell us what caused the stain if you know, how old it is, and anything you’ve already tried on it. Photos taken in daylight, both close up and from a distance, help most. That lets us price the job accurately and bring the right products.',
      },
    ],
    servingHeading: 'Proudly Serving West Hollywood',
    servingSegments: [
      {
        text: 'From the Rainbow District to West Hollywood North, we clean apartments and homes across the city. Just west, formal living rooms and stone floors are covered by our ',
      },
      {
        linkText: 'cleaning services in Beverly Hills',
        href: '/cleaning-services-in-beverly-hills',
        textAfter: ', and to the east, homes and apartments across the city are covered by our ',
      },
      {
        linkText: 'cleaning services in Los Angeles',
        href: '/cleaning-services-in-los-angeles',
        textAfter: '.',
      },
    ],
  },
  'beverly-hills': {
    title: 'Cleaning Services in Beverly Hills, CA | IQORA Cleaning',
    description:
      'IQORA cleans carpet, fine upholstery, stone, silk rugs, mattresses, and drapes in Beverly Hills homes. Discreet, fabric-tested care with prices set upfront.',
    heroBadge: 'Local service area',
    heroHeading: 'Professional Cleaning Services in Beverly Hills',
    heroIntro:
      'From homes in the Flats to Trousdale Estates and apartments south of Wilshire, Beverly Hills residents count on IQORA for discreet, fabric-tested cleaning of carpet, upholstery, stone, and fine rugs.',
    servicesBadge: 'Available in Beverly Hills',
    servicesHeading: 'Our Cleaning Services in Beverly Hills',
    servicesIntro:
      'Fine fabrics, natural stone, and silk rugs each need a different approach, so every service below starts with testing and is done in your home with discretion.',
    serviceTitles: {
      'tile-and-grout-cleaning': 'Tile & Stone Cleaning',
    },
    serviceDescriptions: {
      'carpet-cleaning':
        'Wool and natural-fiber carpet gets lower heat and wool-safe products through carpet cleaning in Beverly Hills.',
      'upholstery-cleaning':
        'Mohair, linen, and designer pieces are tested fiber by fiber with upholstery cleaning in Beverly Hills.',
      'tile-and-grout-cleaning':
        'Marble foyers, limestone baths, and stone showers get pH-neutral care through tile and grout cleaning in Beverly Hills.',
      'area-rug-cleaning':
        'Silk rugs at $5.85 per sq ft and fine wool rugs are tested first with area rug cleaning.',
      'mattress-cleaning':
        'King and Cal King mattresses are freshened at $119 each with mattress cleaning.',
      'leather-couch-cleaning':
        'Designer leather is cleaned and conditioned through leather couch cleaning, kept separate from any fabric on the same piece.',
      'scotchgard-protection':
        'Light formal sofas and wool carpet stay cleaner with Scotchgard protection after cleaning.',
      'curtain-cleaning':
        'Pleated and delicate drapes are cleaned in place with curtain cleaning, from $155 per window for pleated panels.',
    },
    whyHeading: 'Why Beverly Hills Chooses IQORA',
    whyCards: [
      {
        title: 'Discreet Service',
        text: 'We work only in the rooms you choose and never photograph your home without permission.',
      },
      {
        title: 'Local Experts',
        text: 'We know marble, mohair, silk, and the care each one needs in Beverly Hills homes.',
      },
      {
        title: '7-Day Re-Treat Guarantee',
        text: 'If a stain returns within 7 days of service, we come back and re-treat the area free of charge.',
      },
    ],
    localHeading: 'Cleaning Homes in Beverly Hills',
    localParagraphs: [
      [
        {
          text: 'Homes in Beverly Hills often combine materials that each need their own care. Formal living rooms in the Flats pair mohair and linen sofas with silk rugs and marble floors, while estates in Trousdale and the Post Office area have media rooms, guest houses, and several floors of wool carpet. Many homes are coordinated by a house manager, and larger visits can be spread over more than one day.',
        },
      ],
      [
        {
          text: 'Pricing stays simple and is the same as in every city we serve, as shown on our ',
        },
        {
          linkText: 'carpet, upholstery, and tile cleaning rates',
          href: '/cleaning-services-pricing',
          textAfter:
            '. A larger home costs more only because there’s more to clean, and every total is confirmed before work begins.',
        },
      ],
    ],
    faqHeading: 'Beverly Hills Cleaning Services FAQs',
    faqs: [
      {
        q: 'What cleaning services do you offer in Beverly Hills?',
        a: 'In Beverly Hills, we offer carpet, upholstery, tile and stone, area rug, mattress, leather couch, and curtain cleaning, plus Scotchgard protection. Every service is done in your home, from a single room to several floors in one visit.',
      },
      {
        q: 'How do you protect our privacy in the home?',
        a: 'We treat every home with discretion. We only work in the rooms you’ve asked us to clean, and we never photograph your home or share where we’ve worked without your permission. If you need to approve our visit details in advance, just tell us.',
      },
      {
        q: 'Can you clean a large estate over more than one day?',
        a: 'Yes. For large homes, we can split the work over consecutive days, room by room or floor by floor, so parts of the home stay usable. We’ll plan the schedule with you or your house manager and confirm the full price before starting.',
      },
      {
        q: 'Can you clean silk and antique rugs?',
        a: 'Yes, with testing first. Silk rugs are cleaned at $5.85 per sq ft, using low moisture and products made for delicate fibers. Antique rugs are checked for loose dyes and weak areas, and if one can’t be cleaned safely in the home, we’ll tell you.',
      },
      {
        q: 'Do you charge more for larger or luxury homes?',
        a: 'No. Pricing is the same in every home and every city we serve, based on rooms, seats, or square feet. A larger home costs more only because there’s more to clean, and your total is always confirmed before any work begins.',
      },
      {
        q: 'How should I care for fine fabrics and rugs between cleanings?',
        a: 'Vacuum gently and regularly, rotate rugs and cushions to spread wear, and keep fine fabrics out of strong direct sun. Blot spills right away rather than rubbing, and avoid home spot cleaners on silk, mohair, or wool, which can leave rings.',
      },
      {
        q: 'What if a piece can’t be cleaned safely?',
        a: 'We’ll tell you before we start. Some fabrics, dyes, or antique pieces can be damaged by any in-home cleaning. In that case, we explain the risk, suggest a specialist if one is better suited, and never clean a piece you haven’t approved.',
      },
      {
        q: 'Can you clean a second home or a rental property I own?',
        a: 'Yes. We clean second homes, guest houses, and rental properties across all the cities we serve. You can arrange access and approve the price remotely, and we’ll send photos of the finished work if you’re not there.',
      },
      {
        q: 'Do you clean wall tapestries or textile art?',
        a: 'No. Hanging tapestries, framed textiles, and fabric artwork need a textile conservator, since cleaning them in place can damage fibers and dyes. We’re happy to clean the rugs, furniture, and drapes in the same room instead.',
      },
      {
        q: 'Can you work in gated homes and communities?',
        a: 'Yes. Share any gate codes, guard check-in details, or parking instructions when you book, and we’ll arrive prepared. If your community requires visitor registration in advance, we can send our arrival time and vehicle details.',
      },
    ],
    servingHeading: 'Proudly Serving Beverly Hills',
    servingSegments: [
      {
        text: 'From Roxbury Park to the hills above Sunset, we clean homes across Beverly Hills. Just east, apartments with pets and designer sofas are covered by our ',
      },
      {
        linkText: 'cleaning services in West Hollywood',
        href: '/cleaning-services-in-west-hollywood',
        textAfter: ', and toward the coast, beach condos and family homes are covered by our ',
      },
      {
        linkText: 'cleaning services in Santa Monica',
        href: '/cleaning-services-in-santa-monica',
        textAfter: '.',
      },
    ],
  },
  'santa-monica': {
    title: 'Cleaning Services in Santa Monica | Carpet & Sofa | IQORA',
    description:
      'IQORA cleans carpet, sofas, tile, rugs, mattresses, and curtains in Santa Monica homes and beach condos. Sand and mildew handled, upfront prices, fast visits.',
    heroBadge: 'Local service area',
    heroHeading: 'Professional Cleaning Services in Santa Monica',
    heroIntro:
      'From Ocean Park cottages to North of Montana family homes and Downtown condos, Santa Monica residents count on IQORA to clear sand, salt, and mildew from carpet, upholstery, and tile.',
    servicesBadge: 'Available in Santa Monica',
    servicesHeading: 'Our Cleaning Services in Santa Monica',
    servicesIntro:
      'Beach sand, salty air, and coastal humidity shape how Santa Monica homes need cleaning, and every service below is built around them, done in your home with the price confirmed first.',
    serviceDescriptions: {
      'carpet-cleaning':
        'Sand is vacuumed out before washing with carpet cleaning in Santa Monica, so it isn’t ground deeper into the pile.',
      'upholstery-cleaning':
        'Linen sofas, salt marks, and musty cushions are handled with upholstery cleaning in Santa Monica.',
      'tile-and-grout-cleaning':
        'Mildew-prone shower grout and cement tile come clean with tile and grout cleaning in Santa Monica.',
      'area-rug-cleaning':
        'Entry and patio-door rugs hold the most sand, and area rug cleaning lifts it out from $100 for a 5×8.',
      'mattress-cleaning':
        'Sand and sunscreen reach the bed too, and mattress cleaning removes them from $89 per mattress.',
      'leather-couch-cleaning':
        'Salt air dries leather over time, so leather couch cleaning includes conditioning at $40 per seat.',
      'scotchgard-protection':
        'Freshly cleaned carpet resists sand and spills better with Scotchgard protection at $27 per room.',
      'curtain-cleaning':
        'Damp ocean air leaves drapes smelling stale, which curtain cleaning fixes without taking them down.',
    },
    whyHeading: 'Why Santa Monica Chooses IQORA',
    whyCards: [
      {
        title: 'Built for Coastal Homes',
        text: 'We remove sand first and use low moisture, so carpet and fabric dry well even on gray days.',
      },
      {
        title: 'Local Experts',
        text: 'We know Santa Monica condos, elevator rules, and how marine air affects mildew and drying.',
      },
      {
        title: '7-Day Re-Treat Guarantee',
        text: 'If a stain returns within 7 days of service, we come back and re-treat the area free of charge.',
      },
    ],
    localHeading: 'Cleaning Homes in Santa Monica',
    localParagraphs: [
      [
        {
          text: 'Being close to the ocean changes how a home gets dirty. Sand travels from beach bags into carpet, sofas, rugs, and even mattresses, and damp marine air keeps condos in Ocean Park and Mid-City humid enough for mildew to grow in shower grout. North of Montana homes and Downtown condos also tend to have light fabrics and cement tile, which need gentle products.',
        },
      ],
      [
        {
          text: 'A two-bedroom condo with carpet, a sofa, two bathroom floors, and a shower comes to $832, using the figures on our ',
        },
        {
          linkText: 'carpet, upholstery, and tile cleaning price list',
          href: '/cleaning-services-pricing',
          textAfter:
            '. There are no travel or parking fees, and every total is confirmed before work begins.',
        },
      ],
    ],
    faqHeading: 'Santa Monica Cleaning Services FAQs',
    faqs: [
      {
        q: 'What cleaning services do you offer in Santa Monica?',
        a: 'In Santa Monica, we offer carpet, upholstery, tile and grout, area rug, mattress, leather couch, and curtain cleaning, plus Scotchgard protection. Every service is done in your home or condo, and they can all be booked together.',
      },
      {
        q: 'Which services matter most in a home near the beach?',
        a: 'Carpet and upholstery usually come first, since sand and salt grind into fibers and wear them down. Shower tile is next, because damp coastal air helps mildew grow in grout. Sealing grout and protecting fabrics help both stay cleaner longer.',
      },
      {
        q: 'How much does it cost to clean a two-bedroom condo?',
        a: 'Two carpeted bedrooms fall under the $120 minimum, a three-seat sofa is $87, two 40 sq ft bathroom floors are $400, and one shower is $225, for a total of $832. Your price depends on what you choose and is confirmed before we start.',
      },
      {
        q: 'Do you serve Brentwood and Pacific Palisades?',
        a: 'Yes. Brentwood, Pacific Palisades, and the rest of the Westside are part of our Los Angeles service area, with the same prices and no travel fees. Send us your address, and we’ll confirm the earliest appointment we can offer.',
      },
      {
        q: 'Do I need to reserve my building’s elevator?',
        a: 'It’s a good idea if your building requires it. Our equipment is portable, but some condos ask service providers to use a freight elevator or book a time slot. Check with your building manager, and let us know any rules when you book.',
      },
      {
        q: 'Can you clean a home with visible mold?',
        a: 'Not until the mold is dealt with. Visible mold on walls, under carpet, or in furniture needs a mold remediation company to remove it and fix the moisture source. Once that’s done, we can clean carpet, upholstery, and tile throughout the home.',
      },
      {
        q: 'Can I give you my own cleaning products to use?',
        a: 'We use our own products, because we know how each one reacts with different fabrics, fibers, and stone, and we test them before cleaning. If you have a concern about a specific ingredient or allergy, let us know and we’ll discuss options.',
      },
      {
        q: 'Do you clean windows or walls?',
        a: 'No. We specialize in carpet, upholstery, rugs, mattresses, curtains, and tile and grout. Window washing and wall cleaning aren’t part of our services, though we’re careful to protect walls and baseboards while we work in each room.',
      },
      {
        q: 'Do you clean hardwood or laminate floors?',
        a: 'No. We clean carpet, rugs, and tile and stone floors, but hardwood and laminate need different methods and products. We do protect hardwood while cleaning rugs and furniture on top of it, so moisture never reaches the wood.',
      },
      {
        q: 'What should I do after you leave?',
        a: 'Keep air moving with fans, the AC, or open windows on a dry day, and stay off damp carpet in bare feet or socks. If furniture goes back before the carpet is dry, place foil or blocks under the legs to prevent marks or rust spots.',
      },
    ],
    servingHeading: 'Proudly Serving Santa Monica',
    servingSegments: [
      {
        text: 'From Sunset Park to Wilshire Montana, we clean homes and condos across Santa Monica. A few miles inland, family homes and busy kitchens are covered by our ',
      },
      {
        linkText: 'cleaning services in Culver City',
        href: '/cleaning-services-in-culver-city',
        textAfter: ', and toward the hills, formal homes with fine fabrics are covered by our ',
      },
      {
        linkText: 'cleaning services in Beverly Hills',
        href: '/cleaning-services-in-beverly-hills',
        textAfter: '.',
      },
    ],
  },
  'culver-city': {
    title: 'Cleaning Services in Culver City, CA | Carpet & Sofa | IQORA',
    description:
      'IQORA cleans carpet, sofas, tile, rugs, mattresses, and curtains in Culver City family homes and condos. Kid-friendly, upfront prices, same-day appointments.',
    heroBadge: 'Local service area',
    heroHeading: 'Professional Cleaning Services in Culver City',
    heroIntro:
      'From family homes in Carlson Park and Sunkist Park to condos near Downtown Culver City, residents count on IQORA for kid-friendly carpet, upholstery, and tile cleaning.',
    servicesBadge: 'Available in Culver City',
    servicesHeading: 'Our Cleaning Services in Culver City',
    servicesIntro:
      'Busy family homes need cleaning that fits around school runs and nap times, so every service below is planned around your schedule and done in your home.',
    serviceDescriptions: {
      'carpet-cleaning':
        'Playroom spills and bedroom traffic lanes are lifted with carpet cleaning in Culver City, from $40 per room.',
      'upholstery-cleaning':
        'Coffee, marker, and potty accidents on family sofas are treated with upholstery cleaning in Culver City.',
      'tile-and-grout-cleaning':
        'Food-stained kitchen grout and laundry room floors come clean with tile and grout cleaning in Culver City.',
      'area-rug-cleaning':
        'Playroom and nursery rugs are cleaned in place with area rug cleaning, at $60 when added to another service.',
      'mattress-cleaning':
        'Kids’ beds and allergy-prone bedrooms are freshened with mattress cleaning, from $89 for a single.',
      'leather-couch-cleaning':
        'Leather family sofas are cleaned and conditioned through leather couch cleaning at $40 per seat.',
      'scotchgard-protection':
        'Juice and snack spills bead up long enough to blot with Scotchgard protection on carpet and sofas.',
      'curtain-cleaning':
        'Kitchen and living room drapes that hold cooking smells are freshened with curtain cleaning, from $80 per window.',
    },
    whyHeading: 'Why Culver City Chooses IQORA',
    whyCards: [
      {
        title: 'Family-Friendly Scheduling',
        text: 'We plan visits around school pickup and nap times, and let you use other rooms while we work.',
      },
      {
        title: 'Local Experts',
        text: 'We know Culver City’s family homes, townhomes, and condos, and the stains that come with busy households.',
      },
      {
        title: '7-Day Re-Treat Guarantee',
        text: 'If a stain returns within 7 days of service, we come back and re-treat the area free of charge.',
      },
    ],
    localHeading: 'Cleaning Homes in Culver City',
    localParagraphs: [
      [
        {
          text: 'Culver City is a family town, and its homes show it. Houses in Carlson Park, Sunkist Park, and Lindberg Park have playrooms, kitchens, and family rooms that see spills every day, while townhomes and condos near Downtown Culver City and Fox Hills add stairs and smaller spaces. Many families book carpet, sofa, and kitchen tile together, timed to finish before school pickup.',
        },
      ],
      [
        {
          text: 'A three-bedroom home with carpet, a hallway, a sectional, and a kitchen floor comes to $1,100, using the figures on our ',
        },
        {
          linkText: 'price list for carpet, upholstery, and tile cleaning',
          href: '/cleaning-services-pricing',
          textAfter:
            '. There are no travel fees, and your total is confirmed before work begins.',
        },
      ],
    ],
    faqHeading: 'Culver City Cleaning Services FAQs',
    faqs: [
      {
        q: 'What cleaning services do you offer in Culver City?',
        a: 'In Culver City, we offer carpet, upholstery, tile and grout, area rug, mattress, leather couch, and curtain cleaning, plus Scotchgard protection. Every service is done in your home, and families often book several in one visit.',
      },
      {
        q: 'How much does it cost to clean a three-bedroom family home?',
        a: 'Three carpeted bedrooms at the $120 minimum plus a hallway at $30, a U-shaped sectional at $200, and a 150 sq ft kitchen floor at $750 come to $1,100. Your total depends on what you choose and is confirmed before we start.',
      },
      {
        q: 'Can you finish before school pickup?',
        a: 'Usually, yes. Our visits start from 9 AM, and most family homes with carpet, a sofa, and some tile are done in a few hours. Tell us your pickup time when booking, and we’ll schedule the visit so we’re finished and packed up before then.',
      },
      {
        q: 'Do you serve Palms, Mar Vista, and Del Rey?',
        a: 'Yes. Palms, Mar Vista, and Del Rey are part of our Los Angeles service area, right next to Culver City, with the same prices and no travel fees. Send us your address, and we’ll confirm the earliest appointment we can offer.',
      },
      {
        q: 'What should I clean first if someone has allergies?',
        a: 'Start with the mattress and bedroom carpet, since that’s where people spend the most hours breathing close to dust and dander. The sofa and any rugs come next. Regular vacuuming with a HEPA filter helps keep allergens down afterward.',
      },
      {
        q: 'How can I keep a family home cleaner between visits?',
        a: 'Use doormats at every entry, ask for shoes off at the door, and vacuum high-traffic areas a few times a week. Blot spills right away, keep a washable throw on the sofa, and consider fabric and carpet protection after cleaning.',
      },
      {
        q: 'Is Scotchgard worth it for a family with young kids?',
        a: 'For most families, yes. Protection helps juice, milk, and food spills bead up on carpet and fabric long enough to blot them away before they soak in. It doesn’t make anything stain-proof, but it makes daily spills much easier to deal with.',
      },
      {
        q: 'Can you clean stuffed toys?',
        a: 'No. Stuffed toys and soft play items aren’t part of our services, since they usually need full washing and drying. Many can go in a washing machine on a gentle cycle in a pillowcase. We’re happy to clean the rugs and sofas in the playroom.',
      },
      {
        q: 'Can you clean a townhome with several floors?',
        a: 'Yes. Our portable equipment is carried up and down stairs by hand, so multi-level townhomes are no problem and cost nothing extra. Carpeted stairs are priced at $5 per step, and we’ll confirm your total before starting.',
      },
      {
        q: 'Can my family stay home during the cleaning?',
        a: 'Yes. We plan the order of rooms so you can use part of the home while we work in another. Kids and pets should stay out of the rooms being cleaned until they’re dry, and we’ll let you know as each area is ready to use again.',
      },
    ],
    servingHeading: 'Proudly Serving Culver City',
    servingSegments: [
      {
        text: 'From Culver Crest to Fox Hills, we clean homes and condos across Culver City. Toward the coast, beach condos dealing with sand and mildew are covered by our ',
      },
      {
        linkText: 'cleaning services in Santa Monica',
        href: '/cleaning-services-in-santa-monica',
        textAfter: ', and across the wider city, apartments and family homes are covered by our ',
      },
      {
        linkText: 'cleaning services in Los Angeles',
        href: '/cleaning-services-in-los-angeles',
        textAfter: '.',
      },
    ],
  },
  torrance: {
    title: 'Cleaning Services in Torrance, CA | Carpet & Sofa | IQORA',
    description:
      'IQORA cleans carpet, sofas, tile, rugs, mattresses, and curtains in Torrance family homes and townhomes. Pet-friendly, upfront prices, same-day appointments.',
    heroBadge: 'Local service area',
    heroHeading: 'Professional Cleaning Services in Torrance',
    heroIntro:
      'From ranch homes in Southwood to two-story houses in North Torrance and townhomes near Del Amo, Torrance families count on IQORA for pet-friendly carpet, upholstery, and tile cleaning.',
    servicesBadge: 'Available in Torrance',
    servicesHeading: 'Our Cleaning Services in Torrance',
    servicesIntro:
      'Busy South Bay family homes, often with a dog or two, need cleaning that removes odors at the source, and every service below is done in your home with the price confirmed first.',
    serviceDescriptions: {
      'carpet-cleaning':
        'Bedrooms and carpeted stairs in two-story homes are refreshed with carpet cleaning in Torrance, with stairs at $5 per step.',
      'upholstery-cleaning':
        'Family sectionals, recliners, and dining chairs are cleaned with upholstery cleaning in Torrance, from $29 per seat.',
      'tile-and-grout-cleaning':
        'Entryways, mudrooms, and sooty hearths come clean with tile and grout cleaning in Torrance.',
      'area-rug-cleaning':
        'Family room rugs that catch spills and pet hair are cleaned in place with area rug cleaning, $120 for an 8×10.',
      'mattress-cleaning':
        'Kids’ beds and pet-shared mattresses are freshened with mattress cleaning, from $89 for a single.',
      'leather-couch-cleaning':
        'Leather recliners in family rooms are cleaned and conditioned through leather couch cleaning at $40 per seat.',
      'scotchgard-protection':
        'Carpet in busy homes stays cleaner between visits with Scotchgard protection at $27 per room.',
      'curtain-cleaning':
        'Living room drapes that hold dust and pet hair are freshened with curtain cleaning, from $80 per window.',
    },
    whyHeading: 'Why Torrance Chooses IQORA',
    whyCards: [
      {
        title: 'Pet-Friendly Cleaning',
        text: 'Enzyme treatment breaks down pet odors at the source, in carpet, sofas, rugs, and beds.',
      },
      {
        title: 'Local Experts',
        text: 'We know South Bay family homes, carpeted stairs, and the tile by the garage door that takes the most dirt.',
      },
      {
        title: '7-Day Re-Treat Guarantee',
        text: 'If a stain returns within 7 days of service, we come back and re-treat the area free of charge.',
      },
    ],
    localHeading: 'Cleaning Homes in Torrance',
    localParagraphs: [
      [
        {
          text: 'Torrance is full of family homes that work hard. Single-story ranch houses in Southwood and West Torrance have well-used family rooms and rugs, two-story homes in North Torrance add carpeted stairs and bedrooms, and homes near the Hollywood Riviera bring in a little beach sand. Many households have pets, so odors in carpet, sofas, and mattresses are one of the most common reasons people call us.',
        },
      ],
      [
        {
          text: 'A two-story home with four carpeted bedrooms, stairs, and a sofa comes to $317, using the figures on our ',
        },
        {
          linkText: 'price list for carpet, upholstery, and tile cleaning',
          href: '/cleaning-services-pricing',
          textAfter:
            '. There are no travel fees, and your total is confirmed before work begins.',
        },
      ],
    ],
    faqHeading: 'Torrance Cleaning Services FAQs',
    faqs: [
      {
        q: 'What cleaning services do you offer in Torrance?',
        a: 'In Torrance, we offer carpet, upholstery, tile and grout, area rug, mattress, leather couch, and curtain cleaning, plus Scotchgard protection. Every service is done in your home, and most families book two or three together.',
      },
      {
        q: 'Do you serve other South Bay cities near Torrance?',
        a: 'Torrance and Long Beach are both part of our regular service area. For nearby cities such as Redondo Beach or Lomita, send us your address and we’ll let you know whether we can come and when the earliest appointment would be.',
      },
      {
        q: 'How much does it cost to clean a two-story family home?',
        a: 'Four carpeted bedrooms at $160, 14 stairs at $70, and a three-seat sofa at $87 come to $317. Add tile, rugs, or mattresses as needed. Your exact price depends on what you choose, and it’s confirmed with you before we start.',
      },
      {
        q: 'Can you clean a home before we move in?',
        a: 'Yes, and it’s the easiest time to do it. With the home empty, we can reach every corner of the carpet, tile, and grout. Book a few days before your move so everything is dry and any grout sealing has time to cure before furniture arrives.',
      },
      {
        q: 'Can you clean a home with several pets?',
        a: 'Yes. Homes with more than one pet usually have odors in several places, so we check carpet, sofas, rugs, and mattresses and treat each with enzyme cleaner. Keep pets in a separate room or yard during the visit until areas are dry.',
      },
      {
        q: 'Do you offer evening appointments?',
        a: 'Our appointments run Monday to Friday, 9 AM to 5 PM, so we don’t offer evening visits. Many working families book a morning slot and arrange access with a key or a family member, so everything is dry by the time they’re home.',
      },
      {
        q: 'Will cleaning leave a residue that attracts dirt?',
        a: 'Not with our method. Sticky residue left by shampoos and home machines is what makes carpet and fabric get dirty again quickly. We rinse with hot water extraction, so very little residue remains and surfaces stay cleaner for longer.',
      },
      {
        q: 'When can we put furniture back after cleaning?',
        a: 'Light furniture can usually go back once carpet is dry to the touch, often in a few hours. If you need to replace it sooner, place foil or plastic blocks under the legs, which stops wood stain or metal rust from marking damp carpet.',
      },
      {
        q: 'What does professional cleaning remove that vacuuming doesn’t?',
        a: 'Vacuuming lifts loose dust and debris, but body oils, sticky spills, and fine soil cling to fibers and grout. Hot water extraction and pre-treatment break those down and rinse them out, which is why surfaces look brighter afterward.',
      },
      {
        q: 'Will you let me know when you’re on the way?',
        a: 'Yes. We’ll message you before we leave for your home, and again if traffic or an earlier job changes our arrival time. If you need to reach us, you can call or message us on WhatsApp at any point on the day of your appointment.',
      },
    ],
    servingHeading: 'Proudly Serving Torrance',
    servingSegments: [
      {
        text: 'From Old Torrance to Walteria, we clean homes across the city. Just east, bungalows, duplexes, and beach condos are covered by our ',
      },
      {
        linkText: 'cleaning services in Long Beach',
        href: '/cleaning-services-in-long-beach',
        textAfter: ', and further north, family homes and condos are covered by our ',
      },
      {
        linkText: 'cleaning services in Culver City',
        href: '/cleaning-services-in-culver-city',
        textAfter: '.',
      },
    ],
  },
  'long-beach': {
    title: 'Cleaning Services in Long Beach, CA | Carpet & Sofa | IQORA',
    description:
      'IQORA cleans carpet, sofas, tile, rugs, mattresses, and curtains in Long Beach bungalows, duplexes, and beach condos. Upfront prices, same-day appointments.',
    heroBadge: 'Local service area',
    heroHeading: 'Professional Cleaning Services in Long Beach',
    heroIntro:
      'From California Heights bungalows to Belmont Shore cottages and Alamitos Beach apartments, Long Beach residents count on IQORA for carpet, upholstery, and tile cleaning done in their homes.',
    servicesBadge: 'Available in Long Beach',
    servicesHeading: 'Our Cleaning Services in Long Beach',
    servicesIntro:
      'Long Beach homes range from 1920s bungalows to beach condos, and every service below uses portable equipment that fits any of them, with the price confirmed before we start.',
    serviceDescriptions: {
      'carpet-cleaning':
        'Bedrooms in older bungalows and duplexes are refreshed with carpet cleaning in Long Beach, from $40 per room.',
      'upholstery-cleaning':
        'Sofas that have turned gray over the years get their color back with upholstery cleaning in Long Beach.',
      'tile-and-grout-cleaning':
        'Checkerboard floors and vintage bathroom tile are cleaned gently through tile and grout cleaning in Long Beach.',
      'area-rug-cleaning':
        'Rugs over original hardwood are cleaned on a protective barrier with area rug cleaning, from $100 for a 5×8.',
      'mattress-cleaning':
        'Beach sand and everyday sweat come out of the bed with mattress cleaning, from $89 per mattress.',
      'leather-couch-cleaning':
        'Leather recliners and sofas are cleaned and conditioned with leather couch cleaning at $40 per seat.',
      'scotchgard-protection':
        'Freshly cleaned canvas and cotton sofas resist new spills with Scotchgard protection at $30 per seat.',
      'curtain-cleaning':
        'Drapes exposed to salty air are freshened while hanging with curtain cleaning, from $80 per window.',
    },
    whyHeading: 'Why Long Beach Chooses IQORA',
    whyCards: [
      {
        title: 'Portable Equipment',
        text: 'We carry our equipment in by hand, so upstairs units and homes without driveway access are no problem.',
      },
      {
        title: 'Local Experts',
        text: 'We know Long Beach bungalows, vintage tile, and street parking near the beach.',
      },
      {
        title: '7-Day Re-Treat Guarantee',
        text: 'If a stain returns within 7 days of service, we come back and re-treat the area free of charge.',
      },
    ],
    localHeading: 'Cleaning Homes in Long Beach',
    localParagraphs: [
      [
        {
          text: 'Long Beach is a city of varied homes. Craftsman and Spanish-style bungalows in California Heights and Bixby Knolls keep original tile and older carpet, duplexes and fourplexes in Wrigley and Alamitos Beach turn over between tenants, and cottages in Belmont Shore and Naples deal with sand and salty air. Our portable equipment works in all of them, including upstairs units and homes with only street parking.',
        },
      ],
      [
        {
          text: 'A one-bedroom bungalow with carpet, a sofa, a bathroom floor, and a shower comes to $657, using the figures on our ',
        },
        {
          linkText: 'carpet, upholstery, and tile cleaning prices',
          href: '/cleaning-services-pricing',
          textAfter:
            '. Your total is confirmed before work begins, with no travel fees.',
        },
      ],
    ],
    faqHeading: 'Long Beach Cleaning Services FAQs',
    faqs: [
      {
        q: 'What cleaning services do you offer in Long Beach?',
        a: 'In Long Beach, we offer carpet, upholstery, tile and grout, area rug, mattress, leather couch, and curtain cleaning, plus Scotchgard protection. Each service is done in your home, from bungalows and duplexes to beach condos.',
      },
      {
        q: 'How much does it cost to clean a one-bedroom bungalow?',
        a: 'Two carpeted rooms at the $120 minimum, a three-seat sofa at $87, a 45 sq ft bathroom floor at $225, and a shower at $225 come to $657. Your exact price depends on what you choose, and it’s confirmed with you before we start.',
      },
      {
        q: 'Do you serve Signal Hill and Lakewood?',
        a: 'Long Beach is part of our regular service area, and Signal Hill sits right inside it. For Lakewood and other nearby cities, send us your address and we’ll let you know whether we can come and when the earliest appointment would be.',
      },
      {
        q: 'Can you help if I can’t move furniture myself?',
        a: 'Yes. We can move light pieces like chairs, side tables, and ottomans, and clean around heavy furniture that stays in place. Let us know about any limits when booking, and we’ll plan the visit so you don’t need to lift anything.',
      },
      {
        q: 'How can I leave a review after my cleaning?',
        a: 'We’d be grateful for one. After your visit, we’ll send you a link where you can share your experience. Honest feedback helps other Long Beach homeowners choose a cleaner, and it helps us keep improving our service.',
      },
      {
        q: 'Do you use truck-mounted equipment?',
        a: 'No. We use portable hot water extraction equipment that we carry into your home. It works well in apartments, upstairs units, and homes without driveway access, and it doesn’t need long hoses running through doors or windows.',
      },
      {
        q: 'Will hot water damage my carpet or upholstery?',
        a: 'No. We adjust the temperature and moisture for each material, using lower heat on wool, delicate fabrics, and natural fibers. Every surface is tested first, so the cleaning lifts dirt without shrinking, fading, or weakening fibers.',
      },
      {
        q: 'Is this the same as a regular house cleaning service?',
        a: 'No. House cleaners handle dusting, kitchens, and general tidying. We specialize in deep cleaning carpet, upholstery, rugs, mattresses, curtains, and tile and grout, using extraction equipment and treatments made for those surfaces.',
      },
      {
        q: 'Can you clean after losing a pet?',
        a: 'Yes, and we’re sorry for your loss. Many people want their home freshened after a pet has passed, including carpet, sofas, rugs, and beds where hair and odors remain. We’ll work gently and at whatever pace feels right for you.',
      },
      {
        q: 'Can I watch while you clean?',
        a: 'Of course. You’re welcome to watch, ask questions, and point out spots you’d like us to focus on. We’ll explain what we’re doing on each surface and show you the results before we finish, so you know exactly what was done.',
      },
    ],
    servingHeading: 'Proudly Serving Long Beach',
    servingSegments: [
      {
        text: 'From Los Altos to Bluff Park, we clean homes across Long Beach. Just west, South Bay family homes with pets and carpeted stairs are covered by our ',
      },
      {
        linkText: 'cleaning services in Torrance',
        href: '/cleaning-services-in-torrance',
        textAfter: ', and down the coast, beach homes with sandy entries are covered by our ',
      },
      {
        linkText: 'cleaning services in Huntington Beach',
        href: '/cleaning-services-in-huntington-beach',
        textAfter: '.',
      },
    ],
  },
  'santa-clarita': {
    title: 'Cleaning Services in Santa Clarita | Carpet & Sofa | IQORA',
    description:
      'IQORA cleans carpet, sofas, tile, rugs, mattresses, and curtains in Santa Clarita family homes. Same prices as LA, no travel fees, and same-day appointments.',
    heroBadge: 'Local service area',
    heroHeading: 'Professional Cleaning Services in Santa Clarita',
    heroIntro:
      'From Valencia family homes to Saugus, Newhall, and Canyon Country, Santa Clarita residents count on IQORA for carpet, upholstery, and tile cleaning at the same prices as Los Angeles.',
    servicesBadge: 'Available in Santa Clarita',
    servicesHeading: 'Our Cleaning Services in Santa Clarita',
    servicesIntro:
      'Santa Clarita homes tend to be larger and busier, with kids, pets, and valley dust, so every service below can be combined into one visit and priced before we begin.',
    serviceDescriptions: {
      'carpet-cleaning':
        'Upstairs bedrooms and stairs in two-story homes are refreshed with carpet cleaning in Santa Clarita, from $40 per room.',
      'upholstery-cleaning':
        'Family sectionals and nursery gliders get grass, food, and baby stains treated with upholstery cleaning in Santa Clarita.',
      'tile-and-grout-cleaning':
        'Builder-grade grout and hard water showers come clean with tile and grout cleaning in Santa Clarita.',
      'area-rug-cleaning':
        'Large rugs on tiled living areas are cleaned in place with area rug cleaning, at $60 when added to another service.',
      'mattress-cleaning':
        'Dust and sweat from hot valley summers come out of beds with mattress cleaning, from $99 for a queen.',
      'leather-couch-cleaning':
        'Dry heat is hard on leather, so leather couch cleaning includes conditioning at $40 per seat.',
      'scotchgard-protection':
        'Busy family carpet and sofas resist spills better with Scotchgard protection after cleaning.',
      'curtain-cleaning':
        'Valley dust settles into drapes, which curtain cleaning removes while they hang, from $120 per standard window.',
    },
    whyHeading: 'Why Santa Clarita Chooses IQORA',
    whyCards: [
      {
        title: 'Same Prices as LA',
        text: 'Santa Clarita homes pay exactly the same rates as Los Angeles, with no travel fees for the drive.',
      },
      {
        title: 'Local Experts',
        text: 'We know Santa Clarita’s newer homes, builder-grade grout, hard water, and dusty summer winds.',
      },
      {
        title: '7-Day Re-Treat Guarantee',
        text: 'If a stain returns within 7 days of service, we come back and re-treat the area free of charge.',
      },
    ],
    localHeading: 'Cleaning Homes in Santa Clarita',
    localParagraphs: [
      [
        {
          text: 'Santa Clarita homes are built for family life, and they get used that way. Two-story houses in Valencia and Saugus have carpeted bedrooms and stairs, large family rooms with sectionals, and tiled downstairs floors with grout that was never sealed. Dry winds carry dust through the valley, hard water marks showers, and many families book carpet, sofa, and tile together in one visit.',
        },
      ],
      [
        {
          text: 'A family home with four carpeted bedrooms, stairs, a sectional, and two showers comes to $880, using the figures on our ',
        },
        {
          linkText: 'carpet, upholstery, and tile price list',
          href: '/cleaning-services-pricing',
          textAfter:
            '. There are no travel fees, and your total is confirmed before work begins.',
        },
      ],
    ],
    faqHeading: 'Santa Clarita Cleaning Services FAQs',
    faqs: [
      {
        q: 'What cleaning services do you offer in Santa Clarita?',
        a: 'In Santa Clarita, we offer carpet, upholstery, tile and grout, area rug, mattress, leather couch, and curtain cleaning, plus Scotchgard protection. Every service is done in your home, and families often book several in one visit.',
      },
      {
        q: 'How much does it cost to clean a family home in Santa Clarita?',
        a: 'Four carpeted bedrooms at $160, 14 stairs at $70, a U-shaped sectional at $200, and two showers at $450 come to $880. Your exact price depends on what you choose, and it’s confirmed with you before any cleaning begins.',
      },
      {
        q: 'Do you serve Stevenson Ranch and Castaic?',
        a: 'Yes. Along with Valencia, Saugus, Newhall, and Canyon Country, we serve nearby Stevenson Ranch and Castaic at the same prices, with no travel fees. Send us your address, and we’ll confirm the earliest appointment we can offer.',
      },
      {
        q: 'Can you clean my old home and my new home on the same day?',
        a: 'Often, yes, if both are in our service area. Many movers book a move-out clean at the old home and a move-in clean at the new one. Tell us both addresses and your moving dates, and we’ll plan the order and timing with you.',
      },
      {
        q: 'What should I expect at my first appointment?',
        a: 'We’ll walk through the rooms with you, look at stains and materials, and confirm the price. Then we clean, show you the results, and explain drying times and care tips. You pay only after you’ve seen the finished work.',
      },
      {
        q: 'Do you leave care instructions after cleaning?',
        a: 'Yes. Before we leave, we’ll explain drying times, when furniture can go back, and how to keep each surface clean longer. If you have questions later, you can message us at any time, and we’re always happy to help.',
      },
      {
        q: 'How can I reduce pet hair throughout my home?',
        a: 'Brush pets regularly, ideally outdoors, and vacuum carpet and sofas a few times a week with a pet-hair attachment. Wash pet bedding often and use washable throws on favorite seats. A deep cleaning removes the hair that’s worked into the fibers.',
      },
      {
        q: 'Can neighbors book cleaning on the same day?',
        a: 'Yes. If you and your neighbors want cleaning, we can often schedule visits back-to-back on the same street. Each home is priced separately at our standard rates, so just let us know the addresses when you message us.',
      },
      {
        q: 'Can I add a service on the day of my appointment?',
        a: 'Usually, yes. If you decide to add a rug, mattress, or extra room once we’re there, we’ll confirm the added price before starting. If the extra work won’t fit in that visit, we’ll book a follow-up time that suits you.',
      },
      {
        q: 'Will my carpet get dusty again quickly?',
        a: 'Clean carpet resists dust better than dirty carpet, since there’s no sticky residue holding it. Dusty winds still bring in fine grit, so keep doors and windows closed on windy days, use doormats, and vacuum often to keep it fresh.',
      },
    ],
    servingHeading: 'Proudly Serving Santa Clarita',
    servingSegments: [
      {
        text: 'From Valencia to Canyon Country, we clean homes across the Santa Clarita Valley. To the west, larger Conejo Valley homes are covered by our ',
      },
      {
        linkText: 'cleaning services in Thousand Oaks',
        href: '/cleaning-services-in-thousand-oaks',
        textAfter: ', and south over the pass, mid-century homes are covered by our ',
      },
      {
        linkText: 'cleaning services in Burbank',
        href: '/cleaning-services-in-burbank',
        textAfter: '.',
      },
    ],
  },
  pomona: {
    title: 'Cleaning Services in Pomona, CA | Carpet & Sofa | IQORA',
    description:
      'IQORA cleans carpet, sofas, tile, rugs, mattresses, and curtains in Pomona historic homes, student rentals, and family houses. Upfront prices, no travel fees',
    heroBadge: 'Local service area',
    heroHeading: 'Professional Cleaning Services in Pomona',
    heroIntro:
      'From Victorian homes in Lincoln Park to student apartments near Cal Poly and family houses in Phillips Ranch, Pomona residents count on IQORA for carpet, upholstery, and tile cleaning.',
    servicesBadge: 'Available in Pomona',
    servicesHeading: 'Our Cleaning Services in Pomona',
    servicesIntro:
      'Whether it’s a historic home, a student apartment before move-out, or a busy family house, every service below has a set price that’s confirmed before we start, never charged by the hour.',
    serviceDescriptions: {
      'carpet-cleaning':
        'Student rentals and older homes are refreshed with carpet cleaning in Pomona, with up to three rooms at the $120 minimum.',
      'upholstery-cleaning':
        'Jacquard chairs and student sofas are tested first with upholstery cleaning in Pomona.',
      'tile-and-grout-cleaning':
        'Never-sealed grout and sticky rental floors come clean with tile and grout cleaning in Pomona.',
      'area-rug-cleaning':
        'Older wool rugs in historic homes are cleaned in place with area rug cleaning, from $100 for a 5×8.',
      'mattress-cleaning':
        'Shared student apartments often need beds freshened before move-out, and mattress cleaning for a full is $95.',
      'leather-couch-cleaning':
        'Leather sofas and recliners are cleaned and conditioned through leather couch cleaning at $40 per seat.',
      'scotchgard-protection':
        'Family sectionals used for daily meals stay cleaner with Scotchgard protection at $30 per seat.',
      'curtain-cleaning':
        'Heavy drapes in older homes hold dust and odors, which curtain cleaning removes without taking them down.',
    },
    whyHeading: 'Why Pomona Chooses IQORA',
    whyCards: [
      {
        title: 'Set Prices, Never Hourly',
        text: 'Every service has a fixed price, so your total doesn’t change if a stain takes longer.',
      },
      {
        title: 'Local Experts',
        text: 'We know Pomona’s historic homes, student move-out weeks, and family homes in the hills.',
      },
      {
        title: '7-Day Re-Treat Guarantee',
        text: 'If a stain returns within 7 days of service, we come back and re-treat the area free of charge.',
      },
    ],
    localHeading: 'Cleaning Homes in Pomona',
    localParagraphs: [
      [
        {
          text: 'Pomona’s homes cover a wide range. Victorian and Craftsman houses in Lincoln Park and Wilton Heights hold older rugs, inherited furniture, and grout that has never been sealed. Student apartments near Cal Poly Pomona need carpet, mattresses, and bathrooms cleaned before move-out, while family homes in Phillips Ranch and Ganesha Hills see daily spills on sectionals and kitchen tile.',
        },
      ],
      [
        {
          text: 'A shared student apartment with carpet, two mattresses, and a bathroom floor comes to $485, using the figures on our ',
        },
        {
          linkText: 'price list for carpet, upholstery, and tile cleaning',
          href: '/cleaning-services-pricing',
          textAfter:
            '. Pomona homes pay no travel fees, and your total is confirmed before work begins.',
        },
      ],
    ],
    faqHeading: 'Pomona Cleaning Services FAQs',
    faqs: [
      {
        q: 'What cleaning services do you offer in Pomona?',
        a: 'In Pomona, we offer carpet, upholstery, tile and grout, area rug, mattress, leather couch, and curtain cleaning, plus Scotchgard protection. Every service is done in your home, from historic houses to student apartments near campus.',
      },
      {
        q: 'How much does it cost to clean a shared student apartment?',
        a: 'Two carpeted bedrooms at the $120 minimum, two full mattresses at $95 each, and a 35 sq ft bathroom floor at $175 come to $485. Your exact price depends on what you choose, and it’s confirmed with you before any cleaning starts.',
      },
      {
        q: 'Do you serve Claremont, La Verne, and Diamond Bar?',
        a: 'Pomona is part of our regular service area. For nearby cities like Claremont, La Verne, and Diamond Bar, send us your address and we’ll let you know whether we can come and when the earliest appointment would be.',
      },
      {
        q: 'Can you clean a home I’ve inherited?',
        a: 'Yes. Inherited homes often have stale odors, dust, and older furniture that haven’t been cleaned in years. We can clean carpet, upholstery, rugs, and tile before you move in, rent, or sell, and help you decide which pieces are worth cleaning.',
      },
      {
        q: 'Should I clean furniture before putting it into storage?',
        a: 'Yes. Food crumbs, body oils, and moisture left in fabric can cause odors, mildew, or pests while furniture sits in storage. Clean it, make sure it’s completely dry, and cover it with breathable fabric rather than plastic.',
      },
      {
        q: 'Do you charge by the hour?',
        a: 'No. Every service has a set price, by the room, the seat, the piece, or the square foot. That means you know the total before we start, and it won’t change if a stain takes longer to treat or the job runs longer than expected.',
      },
      {
        q: 'Can I spread cleaning over several visits?',
        a: 'Yes. Some customers clean the carpet one month and the sofa or tile the next, to spread the cost. Each visit is priced on its own, and the $120 carpet minimum applies whenever carpet is cleaned, so plan rooms together where you can.',
      },
      {
        q: 'Can you clean a home with a lot of clutter?',
        a: 'We can clean the areas that are clear. Carpet and tile need floors to be open, and sofas need cushions free of items. If clearing space is hard, let us know which rooms matter most, and we’ll focus the visit there.',
      },
      {
        q: 'What mistakes should I avoid when removing stains myself?',
        a: 'Avoid rubbing, which spreads stains and frays fibers, and using too much product, which leaves residue. Hot water and heat can set protein stains like blood and milk. Blot gently, use cool water, and test any product in a hidden spot.',
      },
      {
        q: 'How far ahead should students book for move-out week?',
        a: 'Book one to two weeks ahead for the end of the semester, since many students in the same buildings move out at once. Earlier booking gives you more choice of times and leaves room for drying before your inspection.',
      },
    ],
    servingHeading: 'Proudly Serving Pomona',
    servingSegments: [
      {
        text: 'From Westmont to the Downtown Arts Colony, we clean homes across Pomona. Just east, newer homes in Ontario Ranch are covered by our ',
      },
      {
        linkText: 'cleaning services in Ontario',
        href: '/cleaning-services-in-ontario',
        textAfter: ', and to the west, Craftsman homes and antique furniture are covered by our ',
      },
      {
        linkText: 'cleaning services in Pasadena',
        href: '/cleaning-services-in-pasadena',
        textAfter: '.',
      },
    ],
  },
  'thousand-oaks': {
    title: 'Cleaning Services in Thousand Oaks | Carpet & Sofa | IQORA',
    description:
      'IQORA cleans carpet, sofas, tile, rugs, mattresses, and curtains in Thousand Oaks homes across the Conejo Valley. Same prices as LA, and no travel fees ever.',
    heroBadge: 'Local service area',
    heroHeading: 'Professional Cleaning Services in Thousand Oaks',
    heroIntro:
      'From North Ranch and Lynn Ranch to Newbury Park and Dos Vientos, Conejo Valley homeowners count on IQORA for carpet, upholstery, and tile cleaning at the same prices as Los Angeles.',
    servicesBadge: 'Available in Thousand Oaks',
    servicesHeading: 'Our Cleaning Services in Thousand Oaks',
    servicesIntro:
      'Thousand Oaks homes are often large, with several rooms of carpet, big sectionals, and tiled great rooms, so every service below can be combined into one well-planned visit.',
    serviceDescriptions: {
      'carpet-cleaning':
        'Bedrooms, stairs, and media rooms in larger homes are refreshed with carpet cleaning in Thousand Oaks.',
      'upholstery-cleaning':
        'Great-room sectionals and wingback chairs are tested and cleaned with upholstery cleaning in Thousand Oaks.',
      'tile-and-grout-cleaning':
        'Polished porcelain, tumbled stone, and granite get surface-matched care with tile and grout cleaning in Thousand Oaks.',
      'area-rug-cleaning':
        'Large rugs and the carpet beneath them are cleaned in one visit with area rug cleaning, $120 for an 8×10.',
      'mattress-cleaning':
        'King and Cal King beds in primary suites are freshened with mattress cleaning at $119 each.',
      'leather-couch-cleaning':
        'Leather sectionals and media room recliners are cleaned and conditioned through leather couch cleaning.',
      'scotchgard-protection':
        'Light carpet and family sofas resist spills better with Scotchgard protection after cleaning.',
      'curtain-cleaning':
        'Tall great-room drapes are cleaned while they hang with curtain cleaning, from $135 per window for lined panels.',
    },
    whyHeading: 'Why Thousand Oaks Chooses IQORA',
    whyCards: [
      {
        title: 'Same Prices, No Travel Fees',
        text: 'Conejo Valley homes pay the same rates as Los Angeles, with no charge for the drive.',
      },
      {
        title: 'Local Experts',
        text: 'We know large Thousand Oaks homes, natural stone floors, and how to plan a big visit around your day.',
      },
      {
        title: '7-Day Re-Treat Guarantee',
        text: 'If a stain returns within 7 days of service, we come back and re-treat the area free of charge.',
      },
    ],
    localHeading: 'Cleaning Homes in Thousand Oaks',
    localParagraphs: [
      [
        {
          text: 'Homes in Thousand Oaks tend to be spacious, and that means more to clean. Houses in North Ranch and Lynn Ranch have several carpeted bedrooms, wide staircases, and great rooms with two sectionals, while newer homes in Dos Vientos feature polished porcelain and tall windows with long drapes. Many homeowners clean the busiest rooms every year and formal rooms less often to manage cost.',
        },
      ],
      [
        {
          text: 'A large home with five carpeted bedrooms, stairs, two sectionals, and three showers comes to $1,355, using the figures on our ',
        },
        {
          linkText: 'carpet, upholstery, and tile cleaning rates',
          href: '/cleaning-services-pricing',
          textAfter:
            '. There are no travel fees, and your total is confirmed before work begins.',
        },
      ],
    ],
    faqHeading: 'Thousand Oaks Cleaning Services FAQs',
    faqs: [
      {
        q: 'What cleaning services do you offer in Thousand Oaks?',
        a: 'In Thousand Oaks, we offer carpet, upholstery, tile and grout, area rug, mattress, leather couch, and curtain cleaning, plus Scotchgard protection. Every service is done in your home, and larger homes often book several in one visit.',
      },
      {
        q: 'How much does it cost to clean a large Thousand Oaks home?',
        a: 'Five carpeted bedrooms at $200, 16 stairs at $80, two U-shaped sectionals at $400, and three showers at $675 come to $1,355. Your exact price depends on what you choose, and it’s confirmed with you before any cleaning begins.',
      },
      {
        q: 'Do you serve Westlake Village and Agoura Hills?',
        a: 'We serve Thousand Oaks, including Newbury Park and the Thousand Oaks side of Westlake Village. For Agoura Hills and other nearby areas, send us your address and we’ll let you know whether we can come and the earliest time available.',
      },
      {
        q: 'What if you’re running late?',
        a: 'We’ll message you as soon as we know. Thousand Oaks is a longer drive from our base, so we plan extra time, but traffic on the 101 can still change things. If a delay doesn’t work for you, we’ll offer the next available time.',
      },
      {
        q: 'Which areas of a large home usually need cleaning most?',
        a: 'The family room, main stairs, and primary bedroom usually show the most wear, along with the kitchen tile. Formal rooms and guest bedrooms often need cleaning less often, so they can be done every other visit to manage cost.',
      },
      {
        q: 'Can you clean a home while it’s listed for sale?',
        a: 'Yes. We can schedule around showings and open houses, cleaning on a day with no visits so everything has time to dry. Let us know your agent’s schedule, and we’ll plan the visit so the home looks its best for the next showing.',
      },
      {
        q: 'Can you work within a set budget?',
        a: 'Yes. Tell us your budget and the rooms or pieces that matter most, and we’ll suggest what to clean now and what can wait. Because every price is fixed, you’ll know exactly what fits before we start, with no surprises later.',
      },
      {
        q: 'What makes IQORA different from other cleaning companies?',
        a: 'IQORA is owner-led by Gurbaj Singh, who has 5 years of experience. We test every surface first, publish our prices, confirm your total before starting, charge no travel fees, and back our work with a 7-day re-treat guarantee.',
      },
      {
        q: 'Can you clean a large rug and the carpet under it in one visit?',
        a: 'Yes. We move the rug aside, clean the carpet beneath it, and clean the rug separately so both dry properly. Once the carpet is dry, the rug goes back in place. Each is priced on its own, and we confirm the total first.',
      },
      {
        q: 'How do I contact you after the cleaning if I have a question?',
        a: 'Message us on WhatsApp or call us anytime during business hours. If a spot reappears within 7 days, send a photo and we’ll arrange a re-treat visit. We’re also happy to answer care questions long after your appointment.',
      },
    ],
    servingHeading: 'Proudly Serving Thousand Oaks',
    servingSegments: [
      {
        text: 'From Wildwood to Newbury Park, we clean homes across Thousand Oaks. Across the hills to the northeast, family homes are covered by our ',
      },
      {
        linkText: 'cleaning services in Santa Clarita',
        href: '/cleaning-services-in-santa-clarita',
        textAfter: ', and down the 101, homes and apartments across the city are covered by our ',
      },
      {
        linkText: 'cleaning services in Los Angeles',
        href: '/cleaning-services-in-los-angeles',
        textAfter: '.',
      },
    ],
  },
  anaheim: {
    title: 'Cleaning Services in Anaheim, CA | Carpet & Sofa | IQORA',
    description:
      'IQORA cleans carpet, sofas, tile, rugs, mattresses, and curtains in Anaheim family homes and condos. Same prices as Los Angeles, with no travel fees at all.',
    heroBadge: 'Local service area',
    heroHeading: 'Professional Cleaning Services in Anaheim',
    heroIntro:
      'From family homes in Anaheim Hills to the historic Colony District and condos in the Platinum Triangle, Anaheim residents count on IQORA for carpet, upholstery, and tile cleaning at LA prices.',
    servicesBadge: 'Available in Anaheim',
    servicesHeading: 'Our Cleaning Services in Anaheim',
    servicesIntro:
      'Busy Orange County family homes need cleaning that handles kitchens, kids, and pets, and every service below is done in your home with the price confirmed before we start.',
    serviceDescriptions: {
      'carpet-cleaning':
        'Bedrooms and family rooms are refreshed with carpet cleaning in Anaheim, from $40 per room.',
      'upholstery-cleaning':
        'Family sectionals near open kitchens lose cooking odors and food stains with upholstery cleaning in Anaheim.',
      'tile-and-grout-cleaning':
        '1990s beige tile and kids’ bathrooms look new again with tile and grout cleaning in Anaheim.',
      'area-rug-cleaning':
        'Several rugs can be done in one visit with area rug cleaning, each priced by size from $100.',
      'mattress-cleaning':
        'Guest beds for visiting family are freshened with mattress cleaning, from $89 for a single.',
      'leather-couch-cleaning':
        'Leather sofas and recliners are cleaned and conditioned through leather couch cleaning at $40 per seat.',
      'scotchgard-protection':
        'Sofas that see daily meals and snacks resist spills with Scotchgard protection at $30 per seat.',
      'curtain-cleaning':
        'Kitchen-adjacent drapes holding cooking smells are freshened with curtain cleaning, from $80 per window.',
    },
    whyHeading: 'Why Anaheim Chooses IQORA',
    whyCards: [
      {
        title: 'Same Prices as LA',
        text: 'Orange County homes pay exactly the same as Los Angeles, with no travel fees.',
      },
      {
        title: 'Local Experts',
        text: 'We know Anaheim’s family kitchens, 1990s tile, and the pets that share the sofa.',
      },
      {
        title: '7-Day Re-Treat Guarantee',
        text: 'If a stain returns within 7 days of service, we come back and re-treat the area free of charge.',
      },
    ],
    localHeading: 'Cleaning Homes in Anaheim',
    localParagraphs: [
      [
        {
          text: 'Many Anaheim homes were built or remodeled in the 1980s and 1990s, with beige tile, open kitchens, and family rooms that see daily use. Homes in West and East Anaheim often have a sectional a few steps from the stove, while Anaheim Hills houses add more bedrooms and stairs. Historic homes in the Colony District and newer condos near the Platinum Triangle round out the mix.',
        },
      ],
      [
        {
          text: 'A typical family home with three carpeted bedrooms, a sectional, and a kitchen floor comes to $920, using the figures on our ',
        },
        {
          linkText: 'carpet, upholstery, and tile cleaning prices',
          href: '/cleaning-services-pricing',
          textAfter:
            '. Your total is confirmed before work begins, with no travel fees.',
        },
      ],
    ],
    faqHeading: 'Anaheim Cleaning Services FAQs',
    faqs: [
      {
        q: 'What cleaning services do you offer in Anaheim?',
        a: 'In Anaheim, we offer carpet, upholstery, tile and grout, area rug, mattress, leather couch, and curtain cleaning, plus Scotchgard protection. Every service is done in your home, from Anaheim Hills houses to Platinum Triangle condos.',
      },
      {
        q: 'How much does it cost to clean a typical Anaheim family home?',
        a: 'Three carpeted bedrooms at the $120 minimum, a U-shaped sectional at $200, and a 120 sq ft kitchen floor at $600 come to $920. Your exact price depends on what you choose, and it’s confirmed with you before any cleaning begins.',
      },
      {
        q: 'Which Orange County cities do you serve?',
        a: 'In Orange County, we serve Anaheim, Santa Ana, Irvine, and Huntington Beach, all at the same prices as Los Angeles and with no travel fees. We also serve cities across LA County, Ventura County, and the Inland Empire.',
      },
      {
        q: 'Do you serve Fullerton, Orange, and Garden Grove?',
        a: 'Anaheim is part of our regular service area. For nearby cities like Fullerton, Orange, and Garden Grove, send us your address and we’ll let you know whether we can come and when the earliest appointment would be.',
      },
      {
        q: 'How do I book a cleaning?',
        a: 'Message us on WhatsApp, call us, or use the quote form on our website. Tell us what needs cleaning and send a few photos if you can. We’ll reply with a price and available times, and confirm everything again when we arrive.',
      },
      {
        q: 'When is your busiest time of year?',
        a: 'Spring and the weeks before Thanksgiving and the winter holidays fill up fastest, along with the end of the month when renters move out. If you need a specific date in those periods, booking a week or two ahead gives you the most choice.',
      },
      {
        q: 'What should I do about a stain before you arrive?',
        a: 'Blot up as much as you can with a clean, dry cloth, then leave it alone. Avoid household spot cleaners, which can set some stains or leave residue. If you’ve already tried something, tell us what it was so we can choose the right treatment.',
      },
      {
        q: 'Can you clean several rugs in one visit?',
        a: 'Yes. Each rug is priced by size, such as $100 for a 5×8 or $120 for an 8×10, or $60 when added to another service. Rugs are cleaned in your home and left to dry flat, and we confirm the total for all of them before we start.',
      },
      {
        q: 'Do you need a lot of space to park?',
        a: 'No. We use portable equipment rather than a truck-mounted system, so a regular parking space on the street or in your driveway is enough. If your community has visitor parking rules, let us know when you book so we can follow them.',
      },
      {
        q: 'How long should I wait before vacuuming after cleaning?',
        a: 'Wait until the carpet or fabric is fully dry, usually by the next day. Vacuuming damp fibers can pull them out of shape and leave marks. Once dry, a regular vacuum helps fluff the pile and keeps it looking fresh for longer.',
      },
    ],
    servingHeading: 'Proudly Serving Anaheim',
    servingSegments: [
      {
        text: 'From the Colony District to Anaheim Hills, we clean homes across the city. Just south, historic homes and rentals are covered by our ',
      },
      {
        linkText: 'cleaning services in Santa Ana',
        href: '/cleaning-services-in-santa-ana',
        textAfter: ', and further south, newer homes and townhomes are covered by our ',
      },
      {
        linkText: 'cleaning services in Irvine',
        href: '/cleaning-services-in-irvine',
        textAfter: '.',
      },
    ],
  },
  'santa-ana': {
    title: 'Cleaning Services in Santa Ana, CA | Carpet & Sofa | IQORA',
    description:
      'IQORA cleans carpet, sofas, tile, rugs, mattresses, and curtains in Santa Ana historic homes, rentals, and condos. Published prices, confirmed before we start',
    heroBadge: 'Local service area',
    heroHeading: 'Professional Cleaning Services in Santa Ana',
    heroIntro:
      'From historic homes in Floral Park and French Park to rentals and South Coast Metro condos, Santa Ana residents count on IQORA for carpet, upholstery, and tile cleaning at published prices.',
    servicesBadge: 'Available in Santa Ana',
    servicesHeading: 'Our Cleaning Services in Santa Ana',
    servicesIntro:
      'Whether you own a historic home or rent an apartment, every service below follows our published prices and is confirmed with you before any work begins.',
    serviceDescriptions: {
      'carpet-cleaning':
        'Older carpet and rental units are refreshed with carpet cleaning in Santa Ana, with up to three rooms at the $120 minimum.',
      'upholstery-cleaning':
        'Vintage armchairs and patterned sofas are color-tested first with upholstery cleaning in Santa Ana.',
      'tile-and-grout-cleaning':
        'Handmade tile and DIY grout fixes are handled carefully through tile and grout cleaning in Santa Ana.',
      'area-rug-cleaning':
        'Vintage wool rugs in historic homes are cleaned in place with area rug cleaning, from $100 for a 5×8.',
      'mattress-cleaning':
        'Beds in rental units and family homes are freshened with mattress cleaning, from $89 per mattress.',
      'leather-couch-cleaning':
        'Leather recliners and loveseats are cleaned and conditioned through leather couch cleaning.',
      'scotchgard-protection':
        'Freshly cleaned carpet and sofas stay cleaner longer with Scotchgard protection, applied in the same visit.',
      'curtain-cleaning':
        'Drapes in older homes are freshened while hanging with curtain cleaning, from $80 per window.',
    },
    whyHeading: 'Why Santa Ana Chooses IQORA',
    whyCards: [
      {
        title: 'Published, Honest Prices',
        text: 'Our full price list is online, and the price you see is the price you pay.',
      },
      {
        title: 'Local Experts',
        text: 'We know Santa Ana’s historic homes, handmade tile, and rentals that need quick turnovers.',
      },
      {
        title: '7-Day Re-Treat Guarantee',
        text: 'If a stain returns within 7 days of service, we come back and re-treat the area free of charge.',
      },
    ],
    localHeading: 'Cleaning Homes in Santa Ana',
    localParagraphs: [
      [
        {
          text: 'Santa Ana’s historic districts are full of homes with character, from Floral Park’s Spanish Revival houses to French Park’s Victorians, many with handmade tile, vintage furniture, and older wool rugs. Across the rest of the city, renters and landlords book cleaning between leases, often with before-and-after photos for the inspection, while condos in South Coast Metro need quick, tidy visits.',
        },
      ],
      [
        {
          text: 'A two-bedroom home with carpet, a loveseat, a bathroom floor, and a shower comes to $694, using the figures on our ',
        },
        {
          linkText: 'published price list for carpet, upholstery, and tile cleaning',
          href: '/cleaning-services-pricing',
          textAfter: '. Your total is confirmed before work begins.',
        },
      ],
    ],
    faqHeading: 'Santa Ana Cleaning Services FAQs',
    faqs: [
      {
        q: 'What cleaning services do you offer in Santa Ana?',
        a: 'In Santa Ana, we offer carpet, upholstery, tile and grout, area rug, mattress, leather couch, and curtain cleaning, plus Scotchgard protection. Every service is done in your home, from historic houses in Floral Park to apartments and condos across the city.',
      },
      {
        q: 'How much does it cost to clean a two-bedroom home in Santa Ana?',
        a: 'Two carpeted bedrooms at the $120 minimum, a loveseat at $149, a 40 sq ft bathroom floor at $200, and a shower at $225 come to $694. Your exact price depends on what you choose, and it’s confirmed with you before any cleaning begins.',
      },
      {
        q: 'What if I don’t agree with the price at the walkthrough?',
        a: 'You’re never obligated to go ahead. We confirm the price before any work starts, and if it’s not right for you, you can choose fewer items or decline altogether, with no charge for the visit. Our prices are published, so there are no surprises.',
      },
      {
        q: 'Why did my carpet look worse after another company cleaned it?',
        a: 'That usually happens when soap residue is left in the fibers. Residue feels sticky, attracts dirt, and can make spots reappear within days. A thorough hot water rinse removes the old residue, which often fixes the problem.',
      },
      {
        q: 'What isn’t covered by your re-treat guarantee?',
        a: 'The 7-day guarantee covers spots we treated that reappear as carpet or fabric dries. It doesn’t cover new spills or accidents after our visit, or stains we told you in advance were permanent, such as bleach spots or sun fading.',
      },
      {
        q: 'Are your prices published?',
        a: 'Yes. Our full price list is on our website, from carpet per room to sofas per seat and tile per square foot. The price you see is the price you pay, and we confirm your total in person before any cleaning starts.',
      },
      {
        q: 'What if my item isn’t on your price list?',
        a: 'Send us a photo and a short description, and we’ll tell you whether we can clean it and what it costs. Items like chaise lounges or unusual furniture are priced individually, and the price is always confirmed before we begin.',
      },
      {
        q: 'I rent my home. Do I need my landlord’s permission?',
        a: 'Usually not for cleaning your own carpet, furniture, or bathroom. Cleaning is routine care, and many leases expect it before move-out. If your building has rules about service visits or parking, check those and let us know when you book.',
      },
      {
        q: 'Can you take before-and-after photos for my landlord?',
        a: 'Yes. If you’d like photos of the carpet, tile, or furniture before and after cleaning, just ask. We’ll take them during the visit and send them to you, so you have a record for your landlord or your move-out inspection.',
      },
      {
        q: 'Do stain treatments cost extra?',
        a: 'Standard pre-treatment for everyday spots and traffic areas is included in every cleaning. Pet urine enzyme treatment is an add-on at $36 per room, since it uses a separate process. We’ll tell you before starting if any add-on is needed.',
      },
    ],
    servingHeading: 'Proudly Serving Santa Ana',
    servingSegments: [
      {
        text: 'From Washington Square to Park Santiago, we clean homes across Santa Ana. Just north, family homes with open kitchens are covered by our ',
      },
      {
        linkText: 'cleaning services in Anaheim',
        href: '/cleaning-services-in-anaheim',
        textAfter: ', and toward the coast, beach homes and condos are covered by our ',
      },
      {
        linkText: 'cleaning services in Huntington Beach',
        href: '/cleaning-services-in-huntington-beach',
        textAfter: '.',
      },
    ],
  },
  irvine: {
    title: 'Cleaning Services in Irvine, CA | Carpet & Sofa | IQORA',
    description:
      'IQORA cleans carpet, sofas, tile, rugs, mattresses, and curtains in Irvine homes and townhomes. Ideal for newer homes and home sales, with prices set upfront.',
    heroBadge: 'Local service area',
    heroHeading: 'Professional Cleaning Services in Irvine',
    heroIntro:
      'From Woodbridge and Northwood to newer homes in Portola Springs and Orchard Hills, Irvine homeowners count on IQORA to keep carpet, upholstery, and tile looking new.',
    servicesBadge: 'Available in Irvine',
    servicesHeading: 'Our Cleaning Services in Irvine',
    servicesIntro:
      'Irvine homes are often newer, with light carpet, light fabrics, and modern tile, and every service below helps keep them that way, with the price confirmed before we start.',
    serviceDescriptions: {
      'carpet-cleaning':
        'Light carpet in newer homes stays bright with carpet cleaning in Irvine, using the hot water extraction many warranties require.',
      'upholstery-cleaning':
        'Light sofas with worn factory finishes are cleaned with upholstery cleaning in Irvine.',
      'tile-and-grout-cleaning':
        'Zellige backsplashes and matte porcelain get careful treatment through tile and grout cleaning in Irvine.',
      'area-rug-cleaning':
        'Rugs on porcelain and hardwood floors are cleaned in place with area rug cleaning, $120 for an 8×10.',
      'mattress-cleaning':
        'Primary and guest beds are freshened with mattress cleaning, from $99 for a queen.',
      'leather-couch-cleaning':
        'Modern leather sofas are cleaned and conditioned through leather couch cleaning at $40 per seat.',
      'scotchgard-protection':
        'Newer carpet and light sofas get renewed spill resistance with Scotchgard protection after each cleaning.',
      'curtain-cleaning':
        'Sheer and standard panels in bright rooms are freshened with curtain cleaning, from $80 per window.',
    },
    whyHeading: 'Why Irvine Chooses IQORA',
    whyCards: [
      {
        title: 'Keeps Newer Homes New',
        text: 'Regular cleaning keeps soil from wearing down newer carpet, fabric, and grout.',
      },
      {
        title: 'Local Experts',
        text: 'We know Irvine’s townhomes, light-colored finishes, and home-sale timelines.',
      },
      {
        title: '7-Day Re-Treat Guarantee',
        text: 'If a stain returns within 7 days of service, we come back and re-treat the area free of charge.',
      },
    ],
    localHeading: 'Cleaning Homes in Irvine',
    localParagraphs: [
      [
        {
          text: 'Many Irvine homes are less than 20 years old, and owners want them to stay looking that way. Townhomes in Portola Springs and Quail Hill have carpeted stairs and light-colored bedrooms, while homes in Turtle Rock and Woodbridge are often refreshed before listing or a final walkthrough. Light sofas, matte porcelain floors, and unsealed builder grout all benefit from cleaning early, before soil wears them down.',
        },
      ],
      [
        {
          text: 'A townhome with three carpeted rooms, stairs, a sofa, and two showers comes to $727, using the figures on our ',
        },
        {
          linkText: 'carpet, upholstery, and tile cleaning rates',
          href: '/cleaning-services-pricing',
          textAfter:
            '. Your total is confirmed before work begins, with no travel fees.',
        },
      ],
    ],
    faqHeading: 'Irvine Cleaning Services FAQs',
    faqs: [
      {
        q: 'What cleaning services do you offer in Irvine?',
        a: 'In Irvine, we offer carpet, upholstery, tile and grout, area rug, mattress, leather couch, and curtain cleaning, plus Scotchgard protection. Every service is done in your home or townhome, and they can all be combined in a single visit.',
      },
      {
        q: 'How much does it cost to clean an Irvine townhome?',
        a: 'Three carpeted rooms at the $120 minimum, 14 stairs at $70, a three-seat sofa at $87, and two showers at $450 come to $727. Your exact price depends on what you choose, and it’s confirmed with you before any cleaning begins.',
      },
      {
        q: 'Is professional cleaning worth it in a newer home?',
        a: 'Yes. Newer homes often have light carpet, unsealed builder grout, and light fabrics that show dirt quickly. Cleaning within the first few years keeps soil from wearing fibers and grout down, so the home keeps its new look for longer.',
      },
      {
        q: 'Can you clean before the final walkthrough on a home sale?',
        a: 'Yes. Sellers often book carpet, tile, and any staged furniture a few days before the buyer’s final walkthrough. Tell us your closing date, and we’ll schedule the visit so everything is clean and fully dry in time.',
      },
      {
        q: 'Will professional cleaning keep my carpet warranty valid?',
        a: 'Many carpet warranties require professional hot water extraction every 12 to 18 months. That’s the method we use. Check your warranty for its exact terms, and keep a record of each professional cleaning in case you need it later.',
      },
      {
        q: 'Can I get Scotchgard without cleaning first?',
        a: 'We apply protection only to freshly cleaned carpet and fabric. Applying it over dirt seals the soil in and stops the protector from bonding properly. That’s why it’s added at the end of a cleaning, in the same visit.',
      },
      {
        q: 'How long does Scotchgard protection last?',
        a: 'It wears gradually with foot traffic, vacuuming, and cleaning, so busy areas lose it first. Most homes reapply protection after each professional cleaning, usually every 12 to 18 months, to keep spills easy to blot away.',
      },
      {
        q: 'What time does your first appointment start?',
        a: 'Our first appointments start at 9 AM, Monday to Friday. Morning visits are popular because carpet and furniture have the rest of the day to dry. Message us early, and we’ll tell you whether a same-day morning slot is open.',
      },
      {
        q: 'How do you choose the right cleaning method for each surface?',
        a: 'We read care codes, identify the fiber or stone, and test a hidden area. That tells us the right temperature, moisture, and products. Wool, delicate fabrics, and natural stone each get gentler methods than synthetic carpet or porcelain.',
      },
      {
        q: 'Can you speed up the visit if I’m short on time?',
        a: 'We can plan the order so the most important rooms are finished first, and we’ll tell you honestly how long the full job needs. We won’t rush cleaning in a way that leaves residue or uneven results, but we can split the work into two visits.',
      },
    ],
    servingHeading: 'Proudly Serving Irvine',
    servingSegments: [
      {
        text: 'From Westpark to Orchard Hills, we clean homes in villages across Irvine. To the north, busy family homes are covered by our ',
      },
      {
        linkText: 'cleaning services in Anaheim',
        href: '/cleaning-services-in-anaheim',
        textAfter:
          ', and toward the coast, beach homes dealing with sand and salt are covered by our ',
      },
      {
        linkText: 'cleaning services in Huntington Beach',
        href: '/cleaning-services-in-huntington-beach',
        textAfter: '.',
      },
    ],
  },
  'huntington-beach': {
    title: 'Huntington Beach Cleaning Services | Carpet & Sofa | IQORA',
    description:
      'IQORA cleans carpet, sofas, tile, rugs, mattresses, and curtains in Huntington Beach homes and condos. Sand and salt handled, same prices as LA, no travel fees.',
    heroBadge: 'Local service area',
    heroHeading: 'Professional Cleaning Services in Huntington Beach',
    heroIntro:
      'From beach cottages Downtown to waterfront homes in Huntington Harbour and family houses in Seacliff, Huntington Beach residents count on IQORA to clear sand, salt, and grime from every surface.',
    servicesBadge: 'Available in Huntington Beach',
    servicesHeading: 'Our Cleaning Services in Huntington Beach',
    servicesIntro:
      'Beach homes collect sand, salt, and sunscreen on almost everything, and every service below is set up to remove them, done in your home at the same prices as Los Angeles.',
    serviceDescriptions: {
      'carpet-cleaning':
        'Sand is vacuumed out before washing with carpet cleaning in Huntington Beach, so it doesn’t cut the fibers.',
      'upholstery-cleaning':
        'Surf wax, tar, and bike grease come off sofas with upholstery cleaning in Huntington Beach.',
      'tile-and-grout-cleaning':
        'Pebble showers and pool-door tile get deep cleaned with tile and grout cleaning in Huntington Beach.',
      'area-rug-cleaning':
        'Entry rugs that catch the most sand are cleaned in place with area rug cleaning, $60 when added to another service.',
      'mattress-cleaning':
        'Sand and sunscreen that reach the bed come out with mattress cleaning, from $89 per mattress.',
      'leather-couch-cleaning':
        'Leather dried out by salty air is cleaned and conditioned through leather couch cleaning.',
      'scotchgard-protection':
        'Carpet and sofas resist sand and spills better with Scotchgard protection after cleaning.',
      'curtain-cleaning':
        'Drapes that hold salty air and cooking odors are freshened with curtain cleaning while they hang.',
    },
    whyHeading: 'Why Huntington Beach Chooses IQORA',
    whyCards: [
      {
        title: 'Built for Beach Homes',
        text: 'We remove sand before cleaning and treat wax, tar, and salt with the right products.',
      },
      {
        title: 'Local Experts',
        text: 'We know beach homes with no carpet, sandy entries, and the care rugs and drapes need near the ocean.',
      },
      {
        title: '7-Day Re-Treat Guarantee',
        text: 'If a stain returns within 7 days of service, we come back and re-treat the area free of charge.',
      },
    ],
    localHeading: 'Cleaning Homes in Huntington Beach',
    localParagraphs: [
      [
        {
          text: 'In Huntington Beach, sand goes everywhere. Beach cottages Downtown and family homes in Seacliff often have tile or hardwood throughout, with area rugs, sofas, and mattresses catching most of the sand and salt. Waterfront homes in Huntington Harbour add tall drapes and leather furniture that dry out in salty air, and busy hallways in family homes need extra protection against grit.',
        },
      ],
      [
        {
          text: 'A beach home with three carpeted rooms, a sofa, two showers, and an entry rug comes to $717, using the figures on our ',
        },
        {
          linkText: 'carpet, upholstery, and tile price list',
          href: '/cleaning-services-pricing',
          textAfter:
            '. Your total is confirmed before work begins, with no travel fees.',
        },
      ],
    ],
    faqHeading: 'Huntington Beach Cleaning Services FAQs',
    faqs: [
      {
        q: 'What cleaning services do you offer in Huntington Beach?',
        a: 'In Huntington Beach, we offer carpet, upholstery, tile and grout, area rug, mattress, leather couch, and curtain cleaning, plus Scotchgard protection. Every service is done in your home, from beach cottages to waterfront homes in Huntington Harbour.',
      },
      {
        q: 'How much does it cost to clean a Huntington Beach home?',
        a: 'Three carpeted rooms at the $120 minimum, a three-seat sofa at $87, two showers at $450, and an entry rug at $60 come to $717. Your exact price depends on what you choose, and it’s confirmed with you before any cleaning begins.',
      },
      {
        q: 'Do you clean homes that have no carpet?',
        a: 'Yes. Many beach homes have tile or hardwood throughout, and there’s still plenty to clean, including area rugs, sofas, mattresses, curtains, and tile and grout. Carpet’s $120 minimum only applies when carpet is part of the visit.',
      },
      {
        q: 'What should I do if my pet has an accident right after cleaning?',
        a: 'Blot it up right away with a clean cloth, without rubbing or adding cleaners. Fresh accidents usually come out easily from freshly cleaned carpet. If a smell or mark remains, send us a photo, and we’ll let you know the best next step.',
      },
      {
        q: 'How can I protect carpet in busy hallways?',
        a: 'Use a washable runner in the busiest stretch, vacuum it often, and keep doormats at every entry to catch sand. Carpet protection after cleaning helps spills and tracked-in dirt sit on top of the fibers, where vacuuming removes it.',
      },
      {
        q: 'Does regular cleaning help carpet last longer?',
        a: 'Yes. Sand and grit act like sandpaper, cutting carpet fibers each time someone walks over them. Removing that grit with regular vacuuming and professional cleaning slows the wear, so carpet looks good and lasts years longer.',
      },
      {
        q: 'How can I make my area rugs last longer?',
        a: 'Rotate rugs every few months so wear and sun spread evenly, use a good rug pad, and vacuum both sides now and then to remove grit. Have them cleaned every year or two, and blot spills right away rather than rubbing them.',
      },
      {
        q: 'Will cleaning shrink my area rug?',
        a: 'Not with the right method. Some wool and cotton rugs can shrink if they’re soaked or dried slowly. We test first, use controlled moisture, and dry rugs flat, so they keep their shape. Rugs at risk are pointed out before we start.',
      },
      {
        q: 'Can I wash my curtains in a washing machine?',
        a: 'Some unlined cotton or polyester curtains can be machine washed, but many shrink, fade, or lose their shape, especially lined, blackout, or pleated panels. Check the care label first. If in doubt, cleaning them while hanging is safer.',
      },
      {
        q: 'Can curtain cleaning remove smoke or cooking odors?',
        a: 'Usually, yes. Curtains act like filters, trapping smoke, cooking oils, and dust from the air. Cleaning removes much of that buildup and the smell with it. Very heavy smoke odor in thick, lined drapes may fade more over the following days.',
      },
    ],
    servingHeading: 'Proudly Serving Huntington Beach',
    servingSegments: [
      {
        text: 'From Sunset Beach to Southeast Huntington Beach, we clean homes across the city. Up the coast, bungalows and beach condos are covered by our ',
      },
      {
        linkText: 'cleaning services in Long Beach',
        href: '/cleaning-services-in-long-beach',
        textAfter:
          ', and a short drive inland, newer homes and townhomes are covered by our ',
      },
      {
        linkText: 'cleaning services in Irvine',
        href: '/cleaning-services-in-irvine',
        textAfter: '.',
      },
    ],
  },
  riverside: {
    title: 'Cleaning Services in Riverside, CA | Carpet & Sofa | IQORA',
    description:
      'IQORA cleans carpet, sofas, tile, rugs, mattresses, and leather in Riverside homes across the Inland Empire. Same prices as LA, no travel fees, upfront totals.',
    heroBadge: 'Local service area',
    heroHeading: 'Professional Cleaning Services in Riverside',
    heroIntro:
      'From historic Wood Streets homes to family houses in Orangecrest and Mission Grove, Riverside residents count on IQORA for carpet, upholstery, leather, and tile cleaning at LA prices.',
    servicesBadge: 'Available in Riverside',
    servicesHeading: 'Our Cleaning Services in Riverside',
    servicesIntro:
      'Inland heat and dust are hard on carpet, fabric, and leather, and every service below is done in your home with methods suited to the climate and a price confirmed first.',
    serviceDescriptions: {
      'carpet-cleaning':
        'Dust and summer odors are lifted from bedrooms and family rooms with carpet cleaning in Riverside.',
      'upholstery-cleaning':
        'Odors that return every hot summer are removed at the source with upholstery cleaning in Riverside.',
      'tile-and-grout-cleaning':
        'Dusty floors and Spanish-style tile are cleaned section by section with tile and grout cleaning in Riverside.',
      'area-rug-cleaning':
        'Wool and synthetic rugs are cleaned in your home with area rug cleaning, from $100 for a 5×8.',
      'mattress-cleaning':
        'Sweat from hot summer nights comes out of the bed with mattress cleaning, from $89 per mattress.',
      'leather-couch-cleaning':
        'Dry inland heat pulls oils from leather, which leather couch cleaning replaces with conditioning at $40 per seat.',
      'scotchgard-protection':
        'Family carpet and sofas resist spills and dust better with Scotchgard protection after cleaning.',
      'curtain-cleaning':
        'Wind-blown dust that settles into drapes is removed with curtain cleaning, from $80 per window.',
    },
    whyHeading: 'Why Riverside Chooses IQORA',
    whyCards: [
      {
        title: 'Same Prices as LA',
        text: 'Inland Empire homes pay the same rates as Los Angeles, with no travel fees for the drive.',
      },
      {
        title: 'Local Experts',
        text: 'We know Riverside’s heat, dust, historic homes, and how to clean leather in dry air.',
      },
      {
        title: '7-Day Re-Treat Guarantee',
        text: 'If a stain returns within 7 days of service, we come back and re-treat the area free of charge.',
      },
    ],
    localHeading: 'Cleaning Homes in Riverside',
    localParagraphs: [
      [
        {
          text: 'Riverside’s climate shapes how its homes need cleaning. Dry winds bring fine dust into homes in Orangecrest and Mission Grove, summer heat brings out old odors in carpet and sofas, and leather furniture dries out faster than it would near the coast. Historic homes in the Wood Streets and around the Mission Inn add older carpet, vintage furniture, and original tile.',
        },
      ],
      [
        {
          text: 'A family home with four carpeted bedrooms, a sofa, a leather loveseat, and a shower comes to $552, using the figures on our ',
        },
        {
          linkText: 'price list for carpet, upholstery, and tile cleaning',
          href: '/cleaning-services-pricing',
          textAfter:
            '. Your total is confirmed before work begins, with no travel fees.',
        },
      ],
    ],
    faqHeading: 'Riverside Cleaning Services FAQs',
    faqs: [
      {
        q: 'What cleaning services do you offer in Riverside?',
        a: 'In Riverside, we offer carpet, upholstery, tile and grout, area rug, mattress, leather couch, and curtain cleaning, plus Scotchgard protection. Every service is done in your home, from historic Wood Streets houses to family homes in Orangecrest.',
      },
      {
        q: 'How much does it cost to clean a Riverside family home?',
        a: 'Four carpeted bedrooms at $160, a three-seat sofa at $87, a leather loveseat at $80, and a shower at $225 come to $552. Your exact price depends on what you choose, and it’s confirmed with you before any cleaning begins.',
      },
      {
        q: 'Which Inland Empire cities do you serve?',
        a: 'In the Inland Empire, we serve Riverside, San Bernardino, and Ontario, along with nearby Pomona in LA County. All of them pay the same prices as Los Angeles, with no travel fees, and same-day or next-day visits are often available.',
      },
      {
        q: 'Do you serve Corona and Moreno Valley?',
        a: 'Riverside is part of our regular service area. For nearby cities like Corona and Moreno Valley, send us your address and we’ll let you know whether we can come and when the earliest appointment would be.',
      },
      {
        q: 'Should I keep the AC on during cleaning?',
        a: 'Yes. Running the AC or fans during and after cleaning keeps the air moving and helps carpet and upholstery dry faster. On very hot days, it also stops rooms from feeling humid while everything dries, which keeps the home comfortable.',
      },
      {
        q: 'How can I protect leather furniture in dry Inland heat?',
        a: 'Keep leather out of direct sun and away from vents, dust it regularly with a soft cloth, and condition it every six to twelve months. Our leather cleaning includes conditioning, which helps replace the oils that dry heat pulls out.',
      },
      {
        q: 'Can you fix leather that’s already cracked?',
        a: 'No. Cracks mean the leather surface has broken, and cleaning or conditioning can’t repair it. Conditioning does help stop small cracks from spreading. For visible cracks or peeling, a leather repair specialist can restore the finish.',
      },
      {
        q: 'Can you clean faux leather?',
        a: 'Yes, gently. Faux and bonded leather can peel or flake, especially in heat, and harsh cleaners speed that up. We clean with mild products and soft cloths. If the surface is already peeling, cleaning won’t fix it, and we’ll tell you.',
      },
      {
        q: 'How can I tell if my carpet needs cleaning?',
        a: 'Gray traffic paths, spots that keep coming back, a dull or matted look, and odors that linger after vacuuming are all signs. If it’s been more than a year and a half, or you have pets or kids, it’s probably time for a deep clean.',
      },
      {
        q: 'How can I tell if my sofa needs cleaning?',
        a: 'Darker arms and headrests, a shiny or greasy feel, visible spills, and a smell when you sit down are all signs. A sofa used every day usually needs cleaning every 12 to 18 months, or sooner with pets and young kids.',
      },
    ],
    servingHeading: 'Proudly Serving Riverside',
    servingSegments: [
      {
        text: 'From La Sierra to Canyon Crest, we clean homes across Riverside. Just northeast, family homes and older couches worth saving are covered by our ',
      },
      {
        linkText: 'cleaning services in San Bernardino',
        href: '/cleaning-services-in-san-bernardino',
        textAfter:
          ', and to the west, newer Ontario Ranch homes are covered by our ',
      },
      {
        linkText: 'cleaning services in Ontario',
        href: '/cleaning-services-in-ontario',
        textAfter: '.',
      },
    ],
  },
  'san-bernardino': {
    title: 'Cleaning Services in San Bernardino | Carpet & Sofa | IQORA',
    description:
      'IQORA cleans carpet, sofas, tile, rugs, mattresses, and curtains in San Bernardino homes. Same prices as LA, no travel fees, and you pay after the cleaning.',
    heroBadge: 'Local service area',
    heroHeading: 'Professional Cleaning Services in San Bernardino',
    heroIntro:
      'From Verdemont and Shandin Hills to Del Rosa and the University District, San Bernardino families count on IQORA for honest, fairly priced carpet, upholstery, and mattress cleaning.',
    servicesBadge: 'Available in San Bernardino',
    servicesHeading: 'Our Cleaning Services in San Bernardino',
    servicesIntro:
      'Every service below is done in your home at the same prices as Los Angeles, with no deposit to book and payment only after you’ve seen the results.',
    serviceDescriptions: {
      'carpet-cleaning':
        'Older and newer carpet alike is tested and refreshed with carpet cleaning in San Bernardino.',
      'upholstery-cleaning':
        'Family sofas and recliners worth saving are brought back with upholstery cleaning in San Bernardino.',
      'tile-and-grout-cleaning':
        'Bathrooms, laundry rooms, and post-remodel floors come clean with tile and grout cleaning in San Bernardino.',
      'area-rug-cleaning':
        'Living room and bedroom rugs are cleaned in place with area rug cleaning, $60 when added to another service.',
      'mattress-cleaning':
        'Twin, bunk, and family beds are freshened with mattress cleaning, from $89 per mattress.',
      'leather-couch-cleaning':
        'Leather recliners dried out by inland heat are conditioned through leather couch cleaning.',
      'scotchgard-protection':
        'Busy family carpet stays cleaner between visits with Scotchgard protection at $27 per room.',
      'curtain-cleaning':
        'Dusty drapes are cleaned while hanging with curtain cleaning, from $80 per window.',
    },
    whyHeading: 'Why San Bernardino Chooses IQORA',
    whyCards: [
      {
        title: 'Pay After the Cleaning',
        text: 'No deposit to book, and you pay only after you’ve seen the finished work.',
      },
      {
        title: 'Local Experts',
        text: 'We know San Bernardino’s family homes, older carpet, and the beds and recliners that work hardest.',
      },
      {
        title: '7-Day Re-Treat Guarantee',
        text: 'If a stain returns within 7 days of service, we come back and re-treat the area free of charge.',
      },
    ],
    localHeading: 'Cleaning Homes in San Bernardino',
    localParagraphs: [
      [
        {
          text: 'Many San Bernardino homes have furniture and carpet with years of life left under the stains. Family homes in Del Rosa and Verdemont often have a recliner or two, kids’ bunk beds, and carpet that’s older but still solid, while homes near the University District see student renters come and go. Our approach is simple: test first, tell you honestly what cleaning can do, and charge fair, published prices.',
        },
      ],
      [
        {
          text: 'A home with three carpeted bedrooms, two recliners, and two mattresses comes to $474, using the figures on our ',
        },
        {
          linkText: 'carpet, upholstery, and tile cleaning prices',
          href: '/cleaning-services-pricing',
          textAfter:
            '. There are no travel fees, and you pay only after the work is done.',
        },
      ],
    ],
    faqHeading: 'San Bernardino Cleaning Services FAQs',
    faqs: [
      {
        q: 'What cleaning services do you offer in San Bernardino?',
        a: 'In San Bernardino, we offer carpet, upholstery, tile and grout, area rug, mattress, leather couch, and curtain cleaning, plus Scotchgard protection. Every service is done in your home, and you can book one or several together in a single visit.',
      },
      {
        q: 'How much does it cost to clean a San Bernardino home?',
        a: 'Three carpeted bedrooms at the $120 minimum, two recliners at $80 each, and a queen and a full mattress at $99 and $95 come to $474. Your exact price depends on what you choose, and it’s confirmed with you before any cleaning begins.',
      },
      {
        q: 'Do you come to the Inland Empire regularly?',
        a: 'Yes. We schedule Inland Empire visits regularly, so San Bernardino homes get the same prices and the same quality as Los Angeles, with no travel fees. Message us with your address, and we’ll confirm the earliest appointment available.',
      },
      {
        q: 'Do you serve Fontana, Redlands, and Highland?',
        a: 'San Bernardino is part of our regular service area. For nearby cities like Fontana, Redlands, and Highland, send us your address and we’ll let you know whether we can come and when the earliest appointment would be.',
      },
      {
        q: 'Can you work quietly around someone who works night shifts?',
        a: 'We’ll do our best. Tell us which bedroom needs to stay quiet, and we’ll clean that area last or skip it, keeping our equipment as far away as possible. Our machines do make noise, so a fan or earplugs can help during the visit.',
      },
      {
        q: 'Do you clean twin and bunk bed mattresses?',
        a: 'Yes. Twin and single mattresses, including bunk beds, are $89 each. We clean the top and sides of each mattress and let you know how long it needs to dry before bedding goes back on, usually a few hours.',
      },
      {
        q: 'How often should a mattress be cleaned?',
        a: 'Every six months to a year is a good rule, more often for allergy sufferers, kids who have accidents, or pets that sleep on the bed. A mattress collects sweat, skin cells, and dust every night, even when it looks clean.',
      },
      {
        q: 'How can I keep my mattress clean between cleanings?',
        a: 'Use a washable mattress protector, wash sheets weekly, and rotate the mattress every few months. Let it air out with the bedding pulled back now and then. Keeping pets off the bed also cuts down on hair, dander, and odors.',
      },
      {
        q: 'What if a stain is permanent?',
        a: 'We’ll tell you before we start. Some stains, like bleach spots, dye transfers, or burns, change the fiber’s color or structure, so cleaning can’t remove them. Often they still lighten, and a color repair specialist may be able to help.',
      },
      {
        q: 'Can you clean very old carpet safely?',
        a: 'Usually, yes. Older carpet can have a weaker backing or worn fibers, so we test first and use controlled moisture and gentle agitation. If the carpet is too fragile to clean safely, we’ll explain the risk and let you decide.',
      },
    ],
    servingHeading: 'Proudly Serving San Bernardino',
    servingSegments: [
      {
        text: 'From Arrowhead Farms to Downtown, we clean homes across San Bernardino. Just southwest, homes dealing with heat and dust are covered by our ',
      },
      {
        linkText: 'cleaning services in Riverside',
        href: '/cleaning-services-in-riverside',
        textAfter:
          ', and further west, historic homes and student rentals are covered by our ',
      },
      {
        linkText: 'cleaning services in Pomona',
        href: '/cleaning-services-in-pomona',
        textAfter: '.',
      },
    ],
  },
  ontario: {
    title: 'Cleaning Services in Ontario, CA | Carpet & Sofa | IQORA',
    description:
      'IQORA cleans carpet, sofas, tile, rugs, mattresses, and curtains in Ontario homes, from Ontario Ranch to Downtown. Same prices as LA, no travel fees at all',
    heroBadge: 'Local service area',
    heroHeading: 'Professional Cleaning Services in Ontario',
    heroIntro:
      'From new builds in Ontario Ranch and Creekside to older homes near Downtown and Euclid Avenue, Ontario residents count on IQORA for carpet, upholstery, and tile cleaning at LA prices.',
    servicesBadge: 'Available in Ontario',
    servicesHeading: 'Our Cleaning Services in Ontario',
    servicesIntro:
      'Ontario’s newer homes have a lot of carpet, tile, and family furniture to protect, and every service below is done in your home with the price confirmed before we begin.',
    serviceDescriptions: {
      'carpet-cleaning':
        'Bedrooms and carpeted stairs in two-story homes are refreshed with carpet cleaning in Ontario, from $40 per room.',
      'upholstery-cleaning':
        'Family sectionals collecting dander and everyday stains are cleaned with upholstery cleaning in Ontario.',
      'tile-and-grout-cleaning':
        'Builder-grade grout is cleaned and sealed through tile and grout cleaning in Ontario.',
      'area-rug-cleaning':
        'Rugs are cleaned in your home, and stored ones can be prepped too, with area rug cleaning from $100 for a 5×8.',
      'mattress-cleaning':
        'Kids’ and primary beds are freshened with mattress cleaning, from $89 for a single.',
      'leather-couch-cleaning':
        'Leather sofas in sunny family rooms are cleaned and conditioned through leather couch cleaning.',
      'scotchgard-protection':
        'New carpet and sofas stay cleaner longer with Scotchgard protection after cleaning.',
      'curtain-cleaning':
        'Lined and blackout bedroom curtains are cleaned while hanging with curtain cleaning, at $135 per window.',
    },
    whyHeading: 'Why Ontario Chooses IQORA',
    whyCards: [
      {
        title: 'Same Prices as LA',
        text: 'Ontario homes pay exactly the same rates as Los Angeles, with no travel fees.',
      },
      {
        title: 'Local Experts',
        text: 'We know Ontario’s newer homes, builder-grade finishes, and inland dust.',
      },
      {
        title: '7-Day Re-Treat Guarantee',
        text: 'If a stain returns within 7 days of service, we come back and re-treat the area free of charge.',
      },
    ],
    localHeading: 'Cleaning Homes in Ontario',
    localParagraphs: [
      [
        {
          text: 'Ontario has grown quickly, and many of its homes are only a few years old. Two-story houses in Ontario Ranch and Creekside come with carpeted bedrooms and stairs, large family sectionals, and light builder-grade grout that darkens fast. Older homes near Downtown and Euclid Avenue, along with 55+ communities across the city, need careful cleaning of carpet, furniture, and drapes.',
        },
      ],
      [
        {
          text: 'An Ontario Ranch home with four carpeted bedrooms, stairs, a sectional, and a kitchen floor comes to $1,180, using the figures on our ',
        },
        {
          linkText: 'price list for carpet, upholstery, and tile cleaning',
          href: '/cleaning-services-pricing',
          textAfter:
            '. There are no travel fees, and your total is confirmed before work begins.',
        },
      ],
    ],
    faqHeading: 'Ontario Cleaning Services FAQs',
    faqs: [
      {
        q: 'What cleaning services do you offer in Ontario?',
        a: 'In Ontario, we offer carpet, upholstery, tile and grout, area rug, mattress, leather couch, and curtain cleaning, plus Scotchgard protection. Every service is done in your home, from new builds in Ontario Ranch to older houses near Downtown.',
      },
      {
        q: 'How much does it cost to clean an Ontario Ranch home?',
        a: 'Four carpeted bedrooms at $160, 14 stairs at $70, a U-shaped sectional at $200, and a 150 sq ft kitchen floor at $750 come to $1,180. Your exact price depends on what you choose, and it’s confirmed with you before any cleaning begins.',
      },
      {
        q: 'How do I know if my address is in your service area?',
        a: 'We serve 20 cities across LA County, Orange County, Ventura County, and the Inland Empire, including Ontario. The simplest way to check is to send us your address on WhatsApp or by phone, and we’ll confirm right away.',
      },
      {
        q: 'Do you serve Rancho Cucamonga and Chino?',
        a: 'Ontario is part of our regular service area. For nearby cities like Rancho Cucamonga, Chino, and Upland, send us your address and we’ll let you know whether we can come and when the earliest appointment would be.',
      },
      {
        q: 'Do you clean homes in 55+ communities?',
        a: 'Yes. We clean homes in senior communities across our service area. We’re happy to move light furniture, follow any community check-in rules, and explain each step. Family members can also book and pay on a resident’s behalf.',
      },
      {
        q: 'Do you offer a lighter, cheaper refresh?',
        a: 'No. Every visit is a full deep clean, because a quick surface pass leaves soil in the fibers and residue behind. To keep costs down, you can clean only the rooms that need it most, or spread services over several visits.',
      },
      {
        q: 'Can you clean blackout or lined curtains?',
        a: 'Yes. Lined and blackout curtains are cleaned while hanging, at $135 per window. We test the lining and fabric first, since some backings can stiffen or crack if over-wet, and use controlled moisture so they keep their shape.',
      },
      {
        q: 'Should I clean carpet before new furniture is delivered?',
        a: 'Yes, if you can. With the room empty, every part of the carpet is reachable, and there’s no need to work around new pieces. Book a day or two before delivery so the carpet is fully dry when the furniture arrives.',
      },
      {
        q: 'How should I store rugs I’m not using?',
        a: 'Clean the rug first and make sure it’s completely dry. Roll it with the pile facing inward rather than folding it, wrap it in breathable fabric instead of plastic, and store it somewhere dry and off the floor, away from pests.',
      },
      {
        q: 'How can I keep curtains clean longer?',
        a: 'Vacuum them gently with a brush attachment every few weeks, open windows to air them out, and keep them away from cooking smoke when possible. Curtains near kitchens or in homes with smokers usually need cleaning more often.',
      },
    ],
    servingHeading: 'Proudly Serving Ontario',
    servingSegments: [
      {
        text: 'From Edenglen to the neighborhoods around Ontario Airport, we clean homes across the city. Just west, historic homes and student rentals are covered by our ',
      },
      {
        linkText: 'cleaning services in Pomona',
        href: '/cleaning-services-in-pomona',
        textAfter:
          ', and to the southeast, homes dealing with heat and dust are covered by our ',
      },
      {
        linkText: 'cleaning services in Riverside',
        href: '/cleaning-services-in-riverside',
        textAfter: '.',
      },
    ],
  },
};

export const CARPET_CLEANING_PAGE = {
  title: 'Carpet Cleaning Services in Los Angeles & SoCal | IQORA',
  description: 'Professional carpet cleaning from $40 per room across Los Angeles, Orange County, and the Inland Empire. Pet urine enzyme treatment and same-day appointments.',
  heroBadge: 'Most popular service',
  trustStrip: [
    'Eco-friendly products',
    '6–12 hr typical drying',
    'Same-day appointments',
    '7-day re-treat guarantee',
  ],
  introBadge: 'Our most requested service',
  introHeading: 'Professional Carpet Cleaning Services Across Southern California',
  intro: 'IQORA cleans carpet in homes across Los Angeles, Orange County, the Inland Empire, and Thousand Oaks using professional hot water extraction. Our portable equipment comes right to your door, including upper-floor apartments, and rinses out the embedded dirt, dust mites, pet dander, and allergens that a home vacuum leaves behind. Store-rented machines put down soap they can’t fully remove, which is why carpets cleaned with them often feel sticky and get dirty again quickly.',
  introSecondary: 'Carpet cleaning is $40 per room with a $120 minimum, and the same price applies in all 20 cities we serve, with no travel fees. Most carpets dry in about 6 to 12 hours, and pet urine gets an enzyme treatment that breaks down the odor at its source rather than covering it up.',
  ownerNote: 'Owner Gurbaj Singh has spent 5 years cleaning carpets in Southern California homes, from rental apartments before move-out to family homes with stairs and pets.',
  imageAlt: 'Carpet cleaning in a Southern California living room by IQORA Cleaning Services',
  priceSummary: '$40 per room',
  benefitsBadge: 'What you get',
  benefitsHeading: 'What’s Included in Every Carpet Cleaning Visit',
  benefits: [
    { title: 'Deep Cleaning to the Backing', text: 'Hot water extraction flushes soil, allergens, and bacteria from deep in the fibers and pulls them back out, rather than just cleaning the surface.' },
    { title: 'Spot and Stain Pre-Treatment', text: 'Traffic lanes, spills, and visible stains are pre-treated before extraction. Pet urine areas can get an enzyme treatment for $36 per room.' },
    { title: 'Low-Residue, Kid- and Pet-Friendly Products', text: 'Eco-friendly products are rinsed out during extraction, so carpet doesn’t stay sticky or attract dirt faster after cleaning.' },
    { title: '6 to 12 Hour Drying', text: 'Strong suction removes most of the moisture. Fans, open windows, or AC help carpets dry faster and smell fresh sooner.' },
    { title: 'Optional Carpet Protector', text: 'A protective treatment for $27 per room helps fibers resist spills long enough for you to blot them up before they set.' },
    {
      title: '7-Day Re-Treat Guarantee',
      text: 'If a treated spot reappears within 7 days, we come back to re-treat it free, as explained in our',
      linkText: '7-day satisfaction guarantee',
      linkHref: '/satisfaction-guarantee/',
      linkSuffix: '.',
    },
  ],
  processBadge: 'Our process',
  processHeading: 'How We Clean Your Carpet in 4 Steps',
  process: [
    { title: 'Inspection and Pre-Treatment', text: 'We check the carpet type, note stains and pet areas, and apply pre-treatment to traffic lanes and spots so the soil starts loosening before the main cleaning.' },
    { title: 'Agitation and Spot Work', text: 'We work the pre-treatment into the fibers, apply enzyme treatment to pet urine areas if booked, and give stubborn spots extra attention.' },
    { title: 'Hot Water Extraction', text: 'Our portable extraction equipment rinses the carpet with hot water and pulls the dirt, residue, and moisture back out through strong suction.' },
    { title: 'Grooming and Drying', text: 'We groom the pile so it dries evenly and looks uniform, then explain how to speed up drying and when it’s safe to put furniture back.' },
  ],
  pricingBadge: 'Transparent pricing',
  pricingHeading: 'Carpet Cleaning Prices',
  pricingIntro: 'Carpet is priced per room, not by the hour, and your total is confirmed before any work begins. The $120 minimum covers up to three rooms, so a small apartment costs the same as one room. Rugs, sofas, and other items have their own rates on the full ',
  pricingLinkText: 'IQORA cleaning price list',
  pricingLinkHref: '/cleaning-services-pricing/',
  pricingOutro: '.',
  pricingChecklist: [
    'Price confirmed before work starts',
    'No hidden fees or travel fees',
    'Same price in all 20 cities',
  ],
  pricingRows: [
    { item: 'Per room (any size)', price: '$40' },
    { item: 'Minimum visit (covers up to 3 rooms)', price: '$120' },
    { item: 'Hallway', price: '30–40' },
    { item: 'Stairs', price: '$5 per step' },
    { item: 'Pet urine enzyme treatment', price: '$36 per room' },
    { item: 'Carpet protector (optional)', price: '$27 per room' },
  ],
  areasBadge: 'Service areas',
  areasHeading: 'Carpet Cleaning in All 20 Cities We Serve',
  areasDescription: 'Choose your city for local details about carpet cleaning where you live. Every city has the same posted prices and no travel fees, and homes close to our Los Angeles base are often eligible for same-day appointments.',
  cityOrder: [
    'los-angeles',
    'burbank',
    'glendale',
    'pasadena',
    'west-hollywood',
    'beverly-hills',
    'santa-monica',
    'culver-city',
    'torrance',
    'long-beach',
    'santa-clarita',
    'pomona',
    'thousand-oaks',
    'anaheim',
    'santa-ana',
    'irvine',
    'huntington-beach',
    'riverside',
    'san-bernardino',
    'ontario',
  ],
  faqBadge: 'Common questions',
  faqHeading: 'Carpet Cleaning FAQs',
  faqIntro: 'These answers cover the carpet questions we hear most. Drying, preparation, and booking questions are answered in our full',
  faqLinkText: 'IQORA cleaning FAQ',
  faqLinkHref: '/faq/',
  faqOutro: '.',
  faqs: [
    { q: 'What types of carpet do you clean?', a: 'We clean nylon, polyester, olefin, Berber, and blended carpets, which cover most Southern California homes. Wool carpet is cleaned too, with lower heat and wool-safe products, since high heat and strong cleaners can shrink or discolor natural fibers.' },
    { q: 'Does carpet cleaning help with allergies?', a: 'Yes. Carpet holds dust, pollen, pet dander, and dust mite debris that regular vacuuming can’t fully reach. Hot water extraction rinses these allergens out of the fibers and backing, which many people with allergies or asthma notice as a fresher-feeling room.' },
    { q: 'What stains can carpet cleaning remove?', a: 'Most everyday stains come out, including coffee, soda, juice, mud, food, grease, and fresh pet accidents. Red wine and older set-in stains often fade a lot rather than disappearing. Bleach spots and color loss can’t be cleaned because the dye is gone.' },
    { q: 'Can carpet cleaning cause mold?', a: 'Not when it’s done correctly. Mold needs carpet to stay wet for a long time. Strong extraction removes most of the moisture, and carpets typically dry within 6 to 12 hours. Good airflow from fans, open windows, or AC keeps drying time short and safe.' },
    { q: 'Will professional cleaning affect my carpet warranty?', a: 'Usually the opposite. Many carpet manufacturers require professional hot water extraction every 12 to 18 months to keep the warranty valid. Keep the receipt from each IQORA cleaning, since a manufacturer may ask for proof of regular professional cleaning.' },
    { q: 'Do you clean carpeted stairs?', a: 'Yes. Stairs are $5 per step, and each step is cleaned on both the tread and the riser, with extra attention to the front edge where wear and dirt build up fastest. A standard 13-step staircase costs $65 and can be added to any carpet cleaning visit.' },
    { q: 'Can I book carpet cleaning for just one room?', a: 'Yes. Every visit has a $120 minimum, which covers up to three rooms, so one room costs $120. If you only need a single spot treated, it’s usually worth adding a bedroom or hallway, since the extra room often fits within the minimum at no extra cost.' },
    { q: 'How does the pet urine enzyme treatment work?', a: 'The enzyme solution contains natural proteins that break down the uric acid crystals in pet urine, which is what keeps the smell coming back. It needs time to work on the area before extraction rinses it out. It costs $36 per room and is only added where needed.' },
    { q: 'Should I vacuum before you arrive?', a: 'A quick vacuum helps, since it lifts loose dirt and hair before we start and lets the extraction focus on deeper soil. It’s not required, though. Clearing small items, toys, and breakables from the floor matters more, so we can reach every part of the room.' },
    { q: 'Is carpet protector worth adding?', a: 'For homes with kids, pets, or light-colored carpet, it often is. Carpet protector helps fibers resist spills long enough for you to blot them up before they set. It costs $27 per room and works best applied right after cleaning, when the fibers are clean.' },
  ],
  ctaTitle: 'Book Your Carpet Cleaning Today',
  ctaIntro: 'Tell us how many rooms need cleaning and we’ll confirm your exact price before any work begins, with no hidden fees. You can also reach us directly through',
  ctaLinkText: 'IQORA’s phone, WhatsApp, and email contact options',
  ctaLinkHref: '/contact-us/',
  ctaOutro: '.',
  ctaButton: 'Get My Free Quote',
  ctaTrustBadges: [
    'Same-day appointments',
    'No travel fees',
    '7-day re-treat guarantee',
  ],
};

/** City-specific overrides for carpet cleaning service pages (non-parent cities). */
export const CARPET_CLEANING_CITY_PAGES = {
  anaheim: {
    title: 'Carpet Cleaning Services in Anaheim, CA | IQORA Cleaning',
    description:
      'Same-day and scheduled carpet cleaning in Anaheim from $40 per room, from Anaheim Hills to the Colony. Pet enzyme treatment and the same prices as Los Angeles.',
    heroBadge: 'Orange County, same LA prices',
    breadcrumbServiceLabel: 'Carpet Cleaning',
    trustStrip: [
      'No travel fees',
      'Stairs & runners',
      'Pet urine enzyme treatment',
      '7-day re-treat guarantee',
    ],
    introBadge: 'Anaheim carpet cleaning',
    introHeading: 'Carpet Cleaning Services in Anaheim',
    intro:
      'Anaheim homes range from 1920s houses in the Colony to large two-story homes in Anaheim Hills and newer apartments around the Platinum Triangle. Many families here have pools, kids, and a staircase that takes the most traffic in the house, so carpet collects sunscreen, juice spills, and the occasional wad of gum alongside everyday dirt. Bedrooms upstairs and family rooms downstairs usually show it first.',
    introSecondarySegments: [
      { text: 'IQORA brings professional ' },
      {
        linkText: 'deep carpet cleaning with hot water extraction',
        href: 'https://iqoracleaningservices.com/carpet-cleaning-services/',
      },
      {
        textAfter:
          ' to Anaheim, the method many people still call carpet shampooing or steam cleaning. Stains like red drink dye, lotion, and shoe polish each get their own pre-treatment, and pet urine gets an enzyme treatment that breaks down the odor at its source. Anaheim pays the same $40 per room as homes in Los Angeles, with no travel fees.',
      },
    ],
    ownerNote:
      'Owner Gurbaj Singh has spent 5 years cleaning carpet in Southern California family homes, where the staircase and the kids’ rooms almost always need the most attention.',
    priceSummary: '$40 per room',
    imageAlt: 'Carpet cleaning on stairs in an Anaheim Hills home by IQORA Cleaning Services',
    benefitsHeading: 'What’s Included in Every Anaheim Carpet Cleaning',
    benefits: [
      {
        title: 'Stain-Specific Pre-Treatment',
        text: 'Red drink dye, sunscreen, lotion, gum, and shoe polish each get the treatment they need, rather than one cleaner for everything.',
      },
      {
        title: 'Stairs and Runners',
        text: 'Carpeted stairs and runners on wood stairs are cleaned step by step at $5 per step, with low moisture where wood is exposed.',
      },
      {
        title: 'Pet Urine Enzyme Treatment',
        text: 'Urine areas get an enzyme treatment for $36 per room that breaks down the uric acid behind recurring odors.',
      },
      {
        title: 'Pool Door Traffic Lanes',
        text: 'The path from the backyard and pool gets extra attention, removing the oily residue and grit that wet feet leave behind.',
      },
      {
        title: 'Fresh, Not Perfumed',
        text: 'Odor-causing residue is rinsed out rather than covered up, so carpet smells clean once dry, without heavy fragrance.',
      },
      {
        title: '7-Day Re-Treat Guarantee',
        text: 'If a treated spot reappears within 7 days, we come back to re-treat it free.',
      },
    ],
    processHeading: 'How We Clean Carpet in Anaheim Homes',
    process: [
      {
        title: 'Scheduled Arrival and Walkthrough',
        text: 'We arrive in your confirmed window and walk each room and staircase with you, noting stains, pet areas, and runners.',
      },
      {
        title: 'Targeted Pre-Treatment',
        text: 'Each stain gets the treatment it needs, from dye removers for juice to solvents for gum and polish.',
      },
      {
        title: 'Hot Water Extraction',
        text: 'Our portable equipment rinses the carpet and pulls out soil, residue, and moisture, including on every stair.',
      },
      {
        title: 'Grooming and Drying',
        text: 'We groom the pile and explain how to dry it fastest, using fans and AC in summer, or heat and closed windows on rainy days.',
      },
    ],
    pricingHeading: 'Carpet Cleaning Prices in Anaheim',
    pricingIntro:
      'A four-bedroom Anaheim Hills home with a family room and loft comes to $240, and adding a hallway and 13-step staircase brings it to 335–345. Apartments with up to three rooms cost $120. The same per-room rates apply across Orange County, and every service is listed on the full ',
    pricingLinkText: 'IQORA cleaning price list',
    pricingLinkHref: 'https://iqoracleaningservices.com/cleaning-services-pricing/',
    pricingOutro: '.',
    pricingChecklist: [
      'Price confirmed before work starts',
      'No travel fees, same price as LA',
      'Clear arrival window',
    ],
    pricingRows: CARPET_CLEANING_PAGE.pricingRows,
    areasHeading: 'Carpet Cleaning Near Anaheim',
    areasDescription:
      'Within Anaheim, we clean homes in Anaheim Hills, the Colony, West Anaheim, Downtown, the Platinum Triangle, and the Anaheim Resort area. We also serve 19 nearby cities across Orange County, Los Angeles County, and the Inland Empire at the same prices.',
    cityOrder: CARPET_CLEANING_PAGE.cityOrder.filter((slug) => slug !== 'anaheim'),
    relatedHeading: 'More Cleaning Services in Anaheim',
    relatedSegments: [
      {
        text: 'Family-room sofas in Anaheim catch the same juice, sunscreen, and snack spills as the carpet, and ',
      },
      {
        linkText: 'upholstery cleaning in Anaheim',
        href: 'https://iqoracleaningservices.com/upholstery-cleaning-services-in-anaheim/',
        textAfter: ' cleans them in the same visit. Tiled entryways and kitchens see constant traffic from the pool and backyard, and ',
      },
      {
        linkText: 'tile and grout cleaning in Anaheim',
        href: 'https://iqoracleaningservices.com/tile-and-grout-cleaning-services-in-anaheim/',
        textAfter: ' clears the grime that wet feet and mopping push into the grout.',
      },
    ],
    faqHeading: 'Anaheim Carpet Cleaning FAQs',
    faqs: [
      {
        q: 'Which Anaheim neighborhoods do you serve?',
        a: 'We clean carpet throughout Anaheim, including Anaheim Hills, the Colony, West Anaheim, Downtown, the Platinum Triangle, the Anaheim Resort area, and the neighborhoods along Euclid Street. If you’re not sure we cover your street, send us your address.',
      },
      {
        q: 'Are your prices the same in Orange County?',
        a: 'Yes. Anaheim homes pay exactly the same posted prices as homes in Los Angeles, starting at $40 per room with a $120 minimum, and there are no travel fees. Because Orange County is a longer drive from our base, visits are usually scheduled a day or two ahead.',
      },
      {
        q: 'How much does carpet cleaning cost for an Anaheim Hills home?',
        a: 'A four-bedroom Anaheim Hills home with a family room and loft comes to six rooms at $40 each, or $240. Adding a hallway at $30 to $40 and a 13-step staircase at $65 brings it to $335 to $345. We confirm the exact price before any work starts.',
      },
      {
        q: 'Can you remove sunscreen and lotion stains from carpet?',
        a: 'Usually, yes. Sunscreen and body lotion leave oily marks that slowly darken as they collect dust, often near pool doors and in bedrooms. An oil-breaking pre-treatment lifts the residue before extraction. Some sunscreens contain dyes that may leave a faint mark.',
      },
      {
        q: 'Can you remove red sports drinks or juice stains?',
        a: 'Often, yes, but red dye is one of the hardest stains on carpet. Blot the spill right away with cold water and don’t rub. A dedicated dye-removal treatment lightens most fresh stains a lot. Older red dye stains that have set for weeks may only fade.',
      },
      {
        q: 'Do you clean stair runners on wood stairs?',
        a: 'Yes. Carpet runners on hardwood or tile stairs are cleaned step by step with low moisture, so water doesn’t drip onto the wood or seep under the edges. Runners are priced at $5 per step like carpeted stairs, and we protect the exposed wood while working.',
      },
      {
        q: 'Can you remove chewing gum from the carpet?',
        a: 'Yes. Harden the gum first with an ice cube in a plastic bag, then gently scrape off as much as you can. We dissolve the sticky residue with a gum remover before cleaning the area. Avoid cutting the fibers, since that leaves a visible patch.',
      },
      {
        q: 'Can you remove shoe polish from carpet?',
        a: 'Often, yes. Shoe polish combines wax with strong dye, so scrape off any excess without pressing it deeper. A solvent pre-treatment breaks down the wax, then the remaining color is treated. Fresh marks usually lift well, while older ones may lighten.',
      },
      {
        q: 'Can you clean carpet on a rainy day?',
        a: 'Yes. Rain doesn’t affect the cleaning itself, but carpet takes longer to dry on cool, damp days, often closer to 12 hours. Keep windows closed and run the heat or a fan, and place towels by the doors so wet, muddy shoes don’t walk onto the clean carpet.',
      },
      {
        q: 'Do you clean the carpet on weekends?',
        a: 'Our appointments run Monday through Friday, from 9 AM to 5 PM. If a weekday is hard for you, ask about the earliest or latest time slot of the day, and remember that someone only needs to be home to let us in and approve the price before we start.',
      },
    ],
    ctaTitle: 'Book Carpet Cleaning in Anaheim Today',
    ctaIntro:
      'Tell us how many rooms and stairs need cleaning, and we’ll confirm your exact price and arrival window before any work begins. You can also reach us directly through',
    ctaLinkText: 'IQORA’s phone, WhatsApp, and email contact options',
    ctaLinkHref: '/contact-us/',
    ctaOutro: '.',
    ctaButton: 'Get My Free Quote',
    ctaTrustBadges: [
      'No travel fees',
      'Price confirmed upfront',
      '7-day re-treat guarantee',
    ],
  },
  'santa-ana': {
    title: 'Carpet Cleaning Services in Santa Ana, CA | IQORA Cleaning',
    description:
      'Carpet cleaning in Santa Ana from $40 per room, for Floral Park homes, family houses, and apartments. Service in English or Spanish, with no travel fees at all.',
    heroBadge: 'Se habla español',
    breadcrumbServiceLabel: 'Carpet Cleaning',
    trustStrip: [
      'English & Spanish service',
      'No travel fees',
      'Pet urine enzyme treatment',
      '7-day re-treat guarantee',
    ],
    introBadge: 'Santa Ana carpet cleaning',
    introHeading: 'Carpet Cleaning Services in Santa Ana',
    intro:
      'Santa Ana is a city of busy family homes. Many households have several generations under one roof, so carpet in the living room and bedrooms sees more foot traffic, more meals eaten nearby, and more spills than in a typical home. Historic neighborhoods like Floral Park and French Park have larger older houses, while apartments, duplexes, and family homes across the rest of the city all need carpet that holds up to everyday life.',
    introSecondarySegments: [
      { text: 'IQORA provides professional ' },
      {
        linkText: 'carpet cleaning and deep carpet shampooing',
        href: 'https://iqoracleaningservices.com/carpet-cleaning-services/',
      },
      {
        textAfter:
          ' across Santa Ana, using hot water extraction to rinse out the soil, milk and food spills, and cooking oil that build up in busy homes. You can book and talk through the whole job in Spanish or English, and Santa Ana pays the same $40 per room as every city we serve, with no travel fees.',
      },
    ],
    ownerNote:
      'Owner Gurbaj Singh has spent 5 years cleaning carpet in Southern California family homes and speaks with customers in English, Spanish, Hindi, and Punjabi.',
    priceSummary: '$40 per room',
    imageAlt: 'Carpet cleaning in a Santa Ana family home by IQORA Cleaning Services',
    benefitsHeading: 'What’s Included in Every Santa Ana Carpet Cleaning',
    benefits: [
      {
        title: 'Service in Spanish or English',
        text: 'Quotes, questions, and the final walkthrough can all happen in Spanish, so every detail of your price and cleaning is clear.',
      },
      {
        title: 'Food and Milk Spill Treatment',
        text: 'Protein spills like milk get enzyme pre-treatment, and cooking oil gets a degreaser, so stains and sour smells don’t come back.',
      },
      {
        title: 'High-Traffic Lane Cleaning',
        text: 'Living rooms and hallways that see heavy family traffic get extra pre-treatment where soil builds up fastest.',
      },
      {
        title: 'Pet Urine Enzyme Treatment',
        text: 'Urine areas get an enzyme treatment for $36 per room that breaks down the uric acid behind lingering odors.',
      },
      {
        title: 'Low-Residue Products',
        text: 'Products chosen with kids in mind are rinsed out during extraction, which matters in homes where little ones play on the floor.',
      },
      {
        title: '7-Day Re-Treat Guarantee',
        text: 'If a treated spot reappears within 7 days, we come back to re-treat it free, as described in our',
        linkText: '7-day satisfaction guarantee',
        linkHref: 'https://iqoracleaningservices.com/satisfaction-guarantee/',
        linkSuffix: '.',
      },
    ],
    processHeading: 'How We Clean Carpet in Santa Ana Homes',
    process: [
      {
        title: 'Walkthrough in Your Language',
        text: 'We walk the home with you in English or Spanish, confirm the rooms, and note spills, traffic lanes, and pet areas.',
      },
      {
        title: 'Pre-Treatment',
        text: 'Food, milk, and oil spills, pet spots, and traffic lanes each get the pre-treatment that breaks them down best.',
      },
      {
        title: 'Hot Water Extraction',
        text: 'Our portable equipment rinses the carpet and pulls out the loosened soil, residue, and moisture down to the backing.',
      },
      {
        title: 'Grooming and Drying',
        text: 'We groom the pile so it dries evenly and explain when kids and pets can safely use each room again.',
      },
    ],
    pricingHeading: 'Carpet Cleaning Prices in Santa Ana',
    pricingIntro:
      'A three-bedroom Floral Park home with a living room comes to $160, and adding the hallway brings it to 190–200. Apartments and duplex units with up to three rooms cost $120. Before booking, you can check every rate yourself on the complete ',
    pricingLinkText: 'IQORA cleaning price list',
    pricingLinkHref: 'https://iqoracleaningservices.com/cleaning-services-pricing/',
    pricingOutro: '.',
    pricingChecklist: [
      'Price confirmed before work starts',
      'No travel fees, same price as LA',
      'Service in English or Spanish',
    ],
    pricingRows: CARPET_CLEANING_PAGE.pricingRows,
    areasHeading: 'Carpet Cleaning Near Santa Ana',
    areasDescription:
      'Within Santa Ana, we clean homes in Floral Park, French Park, Washington Square, Wilshire Square, Fisher Park, Santiago Park, Riverview, and Downtown. We also serve 19 nearby cities across Orange County, Los Angeles County, and the Inland Empire at the same prices.',
    cityOrder: CARPET_CLEANING_PAGE.cityOrder.filter((slug) => slug !== 'santa-ana'),
    faqHeading: 'Santa Ana Carpet Cleaning FAQs',
    faqs: [
      {
        q: 'Which Santa Ana neighborhoods do you serve?',
        a: 'We clean carpet throughout Santa Ana, including Floral Park, French Park, Washington Square, Wilshire Square, Fisher Park, Santiago Park, Riverview, and Downtown. If you’re not sure whether we cover your street, send us your address and we’ll confirm.',
      },
      {
        q: 'Can I book carpet cleaning in Spanish?',
        a: 'Yes. We speak English, Spanish, Hindi, and Punjabi, so you can call, message us on WhatsApp, and talk through your cleaning in Spanish from the first quote to the final walkthrough. Your price and every detail of the job are explained in the language you prefer.',
      },
      {
        q: 'How much does carpet cleaning cost for a Floral Park home?',
        a: 'A three-bedroom Floral Park home with a living room comes to four rooms at $40 each, or $160. Adding the hallway at $30 to $40 brings it to $190 to $200, and staircases are $5 per step. Every price is confirmed with you before any work begins.',
      },
      {
        q: 'How often should a home with a large family clean its carpet?',
        a: 'More people means more foot traffic, spills, and soil in the same rooms. Homes with large families, several kids, or pets usually do best with a professional cleaning every 6 months, while smaller households can often wait 12 months between visits.',
      },
      {
        q: 'Can you remove spilled milk smell from carpet?',
        a: 'Usually, yes. Milk is a protein, and when it soaks into carpet and sours, it leaves a strong smell. Enzyme pre-treatment breaks down the proteins causing the odor before extraction. Blot spills quickly with cold water, since warm water can make the smell worse.',
      },
      {
        q: 'Can you remove cooking oil stains from carpet?',
        a: 'Often, yes. Cooking oil and grease spread through fibers and attract dirt, leaving a dark spot over time. Blot up as much as you can, then a degreasing pre-treatment breaks down the oil before extraction. Fresh oil spills give the best results.',
      },
      {
        q: 'Can you clean carpet that has mold from a leak?',
        a: 'No, and it isn’t safe to try. Carpet with mold growth from a leak or flooding needs a licensed mold remediation company, and the carpet and pad often need replacing. Once the leak is fixed and the area is cleared, we can clean the rest of the home’s carpet.',
      },
      {
        q: 'Can you clean carpet in a home daycare?',
        a: 'Yes. Home daycares see constant spills and floor play, so regular cleaning helps a lot. We can schedule visits on days the daycare is closed or clean rooms that aren’t in use that day, and our low-residue products are chosen with young kids in mind.',
      },
      {
        q: 'Do you clean car carpet?',
        a: 'No. We focus on carpet, rugs, and furniture inside homes, so we don’t clean car or truck interiors, which need auto detailing equipment. If your home’s carpet, sofa, or mattresses need cleaning, we’re happy to help with those in the same visit.',
      },
      {
        q: 'How do I choose a trustworthy carpet cleaner?',
        a: 'Look for posted prices, a total confirmed before work starts, and honest answers about which stains will come out. Be cautious of very low per-room ads that grow once the technician arrives. Real reviews and clear contact details are also good signs.',
      },
    ],
    ctaTitle: 'Book Carpet Cleaning in Santa Ana Today',
    ctaIntro:
      'Tell us in English or Spanish how many rooms need cleaning, and we’ll confirm your exact price before any work begins. You can also reach us directly through',
    ctaLinkText: 'IQORA’s phone, WhatsApp, and email contact options',
    ctaLinkHref: '/contact-us/',
    ctaOutro: '.',
    ctaButton: 'Get My Free Quote',
    ctaTrustBadges: [
      'Service in English & Spanish',
      'No travel fees',
      '7-day re-treat guarantee',
    ],
  },
  irvine: {
    title: 'Carpet Cleaning Services in Irvine, CA | IQORA Cleaning',
    description:
      'Carpet cleaning in Irvine from $40 per room, for village homes, apartments, and new builds in Great Park. Deep carpet cleaning with no travel fees or surprises.',
    heroBadge: 'Village homes & apartments',
    breadcrumbServiceLabel: 'Carpet Cleaning',
    trustStrip: [
      'Move-out receipts provided',
      'No travel fees',
      'Fresh, not perfumed',
      '7-day re-treat guarantee',
    ],
    introBadge: 'Irvine carpet cleaning',
    introHeading: 'Carpet Cleaning Services in Irvine',
    intro:
      'Irvine’s master-planned villages share a look, and much of their carpet shares one too: beige or neutral wall-to-wall carpet in bedrooms, lofts, and family rooms. It looks clean for the first few years, then slowly turns gray in the traffic lanes as soil, body oils, and residue from spot cleaners build up. Add the many residents who rent in large managed communities, where move-out inspections check carpet closely, and keeping it bright matters here.',
    introSecondarySegments: [
      { text: 'IQORA’s professional ' },
      {
        linkText: 'deep carpet cleaning service',
        href: 'https://iqoracleaningservices.com/carpet-cleaning-services/',
      },
      {
        textAfter:
          ' uses hot water extraction to rinse out that buildup, which is what makes dingy beige carpet look lighter again. We leave carpet smelling clean rather than perfumed, and provide a receipt showing the rooms cleaned for move-out paperwork. Irvine pays the same $40 per room as every city we serve, with no travel fees.',
      },
    ],
    ownerNote:
      'Owner Gurbaj Singh has spent 5 years cleaning carpet in Southern California homes, from rental apartments before inspection day to new family homes on their first professional cleaning.',
    priceSummary: '$40 per room',
    imageAlt: 'Beige carpet cleaning in an Irvine home by IQORA Cleaning Services',
    benefitsHeading: 'What’s Included in Every Irvine Carpet Cleaning',
    benefits: [
      {
        title: 'Brightening for Neutral Carpet',
        text: 'Thorough pre-treatment and rinsing remove the soil and residue that turn beige carpet gray, rather than leaving new residue behind.',
      },
      {
        title: 'Move-Out Receipts',
        text: 'Every cleaning comes with a receipt listing the rooms cleaned and the date, ready for your apartment community’s move-out records.',
      },
      {
        title: 'Fresh, Not Perfumed',
        text: 'Odor-causing residue is rinsed out instead of masked, so carpet smells clean once it dries, without heavy fragrance.',
      },
      {
        title: 'Food Dye Stain Treatment',
        text: 'Turmeric, curry, and other strongly colored food stains get targeted treatment that lightens them as much as the fiber allows.',
      },
      {
        title: 'Pet Urine Enzyme Treatment',
        text: 'Urine areas get an enzyme treatment for $36 per room that breaks down the uric acid behind recurring odors.',
      },
      {
        title: '7-Day Re-Treat Guarantee',
        text: 'If a treated spot reappears within 7 days, we come back to re-treat it at no charge.',
      },
    ],
    processHeading: 'How We Clean Carpet in Irvine Homes',
    process: [
      {
        title: 'Check-In and Inspection',
        text: 'We complete any community check-in, then inspect each room for traffic lanes, food stains, and pet areas.',
      },
      {
        title: 'Pre-Treatment',
        text: 'Traffic lanes get pre-treatment to break down soil and oils, and colored food stains and pet spots get their own targeted treatments.',
      },
      {
        title: 'Hot Water Extraction and Rinsing',
        text: 'The carpet is rinsed and extracted thoroughly, so no residue is left to dull the color or attract dirt again.',
      },
      {
        title: 'Grooming, Drying, and Receipt',
        text: 'We groom the pile for even drying, explain drying times, and give you a receipt for your records.',
      },
    ],
    pricingHeading: 'Carpet Cleaning Prices in Irvine',
    pricingIntro:
      'A four-bedroom Great Park home with a loft and family room comes to $240, and adding a hallway and 13-step staircase brings it to 335–345. One and two-bedroom apartments with a living room cost $120, our minimum. Sofas, rugs, and every other item are listed on the full ',
    pricingLinkText: 'IQORA cleaning price list',
    pricingLinkHref: 'https://iqoracleaningservices.com/cleaning-services-pricing/',
    pricingOutro: '.',
    pricingChecklist: [
      'Price confirmed before work starts',
      'No travel fees, same price as LA',
      'Clear arrival window',
    ],
    pricingRows: CARPET_CLEANING_PAGE.pricingRows,
    areasHeading: 'Carpet Cleaning Near Irvine',
    areasDescription:
      'Within Irvine, we clean homes in Woodbridge, Northwood, Turtle Rock, University Park, Westpark, Quail Hill, Orchard Hills, Portola Springs, and the Great Park neighborhoods. We also serve 19 nearby cities across Orange County, Los Angeles County, and the Inland Empire at the same prices.',
    cityOrder: CARPET_CLEANING_PAGE.cityOrder.filter((slug) => slug !== 'irvine'),
    faqHeading: 'Irvine Carpet Cleaning FAQs',
    faqs: [
      {
        q: 'Which Irvine villages do you serve?',
        a: 'We clean carpet throughout Irvine, including Woodbridge, Northwood, Turtle Rock, University Park, Westpark, Quail Hill, Orchard Hills, Portola Springs, and the Great Park neighborhoods. If you’re not sure we cover your street, send us your address.',
      },
      {
        q: 'How do you schedule visits to Irvine?',
        a: 'Irvine is one of the farther cities from our Los Angeles base, so we schedule visits ahead on weekdays and give you a clear arrival window. Booking a few days in advance gives you the most choice of times, and there are never any travel fees.',
      },
      {
        q: 'How much does carpet cleaning cost for a Great Park home?',
        a: 'A four-bedroom Great Park home with a loft and family room comes to six rooms at $40 each, or $240. Adding a hallway at $30 to $40 and a 13-step staircase at $65 brings it to $335 to $345. We confirm the exact total before any cleaning starts.',
      },
      {
        q: 'Can you brighten beige carpet that looks dingy and gray?',
        a: 'Usually, yes. Beige and neutral carpet often looks gray because of soil, body oils, and leftover residue from spot cleaners, not because the color has changed. Deep cleaning and thorough rinsing remove that buildup, and most beige carpet looks noticeably lighter.',
      },
      {
        q: 'Can carpet cleaning reduce the smell of new carpet?',
        a: 'Not much, and it usually isn’t needed. The smell of new carpet comes from materials used in manufacturing and fades on its own over days or weeks. Good ventilation helps most. If the smell causes symptoms that concern you, speak with your doctor.',
      },
      {
        q: 'Can I book carpet cleaning in a managed apartment community?',
        a: 'Yes. Many Irvine apartment communities allow residents to book their own carpet cleaning. Check whether your community requires vendor check-in or a cleaning receipt at move-out, and we’ll provide a receipt showing the rooms cleaned and the date.',
      },
      {
        q: 'Can cleaning carpet too often damage it?',
        a: 'Not when it’s done correctly. Professional extraction rinses out soil and cleaning solution, so regular cleaning helps carpet last longer. Damage usually comes from over-wetting or soap residue left by home machines, which makes carpet get dirty again faster.',
      },
      {
        q: 'Will my carpet smell like perfume after cleaning?',
        a: 'No. Our goal is carpet that smells clean, not perfumed. We rinse out odor-causing residue rather than covering it with heavy fragrance. You may notice a faint damp smell while the carpet dries, which fades completely once the fibers are fully dry.',
      },
      {
        q: 'Do I still need professional cleaning if I have a robot vacuum?',
        a: 'Yes. Robot vacuums are great for picking up surface dust and pet hair between cleanings, but they can’t remove the soil, oils, and allergens embedded deep in the fibers. Most homes with robot vacuums still benefit from a professional cleaning every 12 months.',
      },
      {
        q: 'Can you remove turmeric or curry stains from carpet?',
        a: 'Sometimes. Turmeric contains a strong natural yellow dye that bonds quickly with carpet fibers, making it one of the toughest food stains. Blot right away and avoid heat. A targeted treatment often lightens it a lot, but older turmeric stains may not disappear.',
      },
    ],
    ctaTitle: 'Book Carpet Cleaning in Irvine Today',
    ctaIntro:
      'Tell us your village and how many rooms need cleaning, and we’ll confirm your exact price and arrival window before any work begins. You can also reach us directly through',
    ctaLinkText: 'IQORA’s phone, WhatsApp, and email contact options',
    ctaLinkHref: '/contact-us/',
    ctaOutro: '.',
    ctaButton: 'Get My Free Quote',
    ctaTrustBadges: [
      'No travel fees',
      'Move-out receipts',
      '7-day re-treat guarantee',
    ],
  },
  'huntington-beach': {
    title: 'Huntington Beach Carpet Cleaning Services | IQORA Cleaning',
    description:
      'Carpet cleaning in Huntington Beach from $40 per room, for Harbour, Seacliff, and Downtown homes. Surf wax and salt water stain removal, with no travel fees.',
    heroBadge: 'Surf City homes',
    breadcrumbServiceLabel: 'Carpet Cleaning',
    trustStrip: [
      'Beach-life stain removal',
      'No travel fees',
      'Pet urine enzyme treatment',
      '7-day re-treat guarantee',
    ],
    introBadge: 'Huntington Beach carpet cleaning',
    introHeading: 'Carpet Cleaning Services in Huntington Beach',
    intro:
      'Carpet in Huntington Beach lives a beach life. Surfboards lean against bedroom walls and drop wax on the floor, wet wetsuits and towels leave white salt rings as they dry, and bright beach towels bleed dye onto the carpet if they’re left in a pile. Many homes in Huntington Harbour, Seacliff, and Southeast Huntington Beach have tile downstairs and carpet only in the upstairs bedrooms, where all of that ends up by the end of summer.',
    introSecondarySegments: [
      { text: 'IQORA’s professional ' },
      {
        linkText: 'carpet cleaning with hot water extraction',
        href: 'https://iqoracleaningservices.com/carpet-cleaning-services/',
      },
      {
        textAfter:
          ' rinses salt, sand, and residue out of the fibers instead of leaving soap behind, and each beach-life stain gets its own pre-treatment, from solvent for surf wax to dye removal for towel bleed. Huntington Beach is a longer drive from our base, but there are no travel fees, so you pay the same $40 per room as Los Angeles.',
      },
    ],
    ownerNote:
      'Owner Gurbaj Singh has spent 5 years cleaning carpet in Southern California homes, including beach towns where the toughest stains come from a day at the beach rather than the kitchen.',
    priceSummary: '$40 per room',
    imageAlt: 'Carpet cleaning in a Huntington Beach bedroom by IQORA Cleaning Services',
    benefitsHeading: 'What’s Included in Every Huntington Beach Carpet Cleaning',
    benefits: [
      {
        title: 'Surf Wax Removal',
        text: 'Hardened surf wax is scraped and dissolved with a solvent pre-treatment before cleaning, so it doesn’t smear deeper into the fibers.',
      },
      {
        title: 'Salt Ring Rinsing',
        text: 'White, crusty rings from wet wetsuits and towels are rinsed out completely during extraction, leaving no salt behind.',
      },
      {
        title: 'Dye Transfer Treatment',
        text: 'Color bled from wet towels and swimsuits gets a dedicated dye-removal treatment before the main cleaning.',
      },
      {
        title: 'Sliding Door Edge Cleaning',
        text: 'Damp, stained carpet along sliding doors, where coastal condensation drips, is cleaned and deodorized.',
      },
      {
        title: 'Pet Urine Enzyme Treatment',
        text: 'Urine areas get an enzyme treatment for $36 per room that breaks down the uric acid behind recurring odors.',
      },
      {
        title: '7-Day Re-Treat Guarantee',
        text: 'If a treated spot reappears within 7 days, we come back to re-treat it free.',
      },
    ],
    processHeading: 'How We Clean Carpet in Huntington Beach Homes',
    process: [
      {
        title: 'Scheduled Arrival and Inspection',
        text: 'We arrive in your confirmed window and check each room for wax, salt rings, dye transfer, and damp areas near doors.',
      },
      {
        title: 'Sand Removal and Pre-Treatment',
        text: 'Sand is vacuumed out first, then wax, dye, and pet spots each get the pre-treatment that breaks them down best.',
      },
      {
        title: 'Hot Water Extraction',
        text: 'The carpet is rinsed and extracted thoroughly, removing salt, soil, and residue down to the backing.',
      },
      {
        title: 'Grooming and Drying',
        text: 'We groom the pile and recommend fans or a dehumidifier on foggy days, since damp coastal air slows drying.',
      },
    ],
    pricingHeading: 'Carpet Cleaning Prices in Huntington Beach',
    pricingIntro:
      'Three upstairs bedrooms cost $120, our minimum, and the staircase adds $5 per step. A three-bedroom Huntington Harbour home with a living room and family room comes to $200, or 295–305 with a hallway and stairs. Every rate for every service is on the complete ',
    pricingLinkText: 'IQORA cleaning price list',
    pricingLinkHref: 'https://iqoracleaningservices.com/cleaning-services-pricing/',
    pricingOutro: '.',
    pricingChecklist: [
      'Price confirmed before work starts',
      'No travel fees, same price as LA',
      'Clear arrival window',
    ],
    pricingRows: CARPET_CLEANING_PAGE.pricingRows,
    faqHeading: 'Huntington Beach Carpet Cleaning FAQs',
    faqs: [
      {
        q: 'Which Huntington Beach neighborhoods do you serve?',
        a: 'We clean carpet throughout Huntington Beach, including Downtown, Huntington Harbour, Seacliff, Sunset Beach, Edwards Hill, Bolsa Chica, Southeast Huntington Beach, and the neighborhoods around Central Park. Send us your address if you’re unsure.',
      },
      {
        q: 'How far ahead should I book carpet cleaning in summer?',
        a: 'Summer is busy in Huntington Beach, with big beach events, holiday crowds, and heavier traffic along the coast. We schedule visits a few days ahead with a clear arrival window, so booking early in the week gives you the best choice of times, especially before July.',
      },
      {
        q: 'How much does carpet cleaning cost for a Huntington Harbour home?',
        a: 'A three-bedroom Huntington Harbour home with a living room and family room comes to five rooms at $40 each, or $200. Adding a hallway at $30 to $40 and a 13-step staircase at $65 brings it to $295 to $305. We confirm the exact total before starting.',
      },
      {
        q: 'Can you remove surf wax from carpet?',
        a: 'Usually, yes. Surf wax melts into carpet when it’s warm and hardens again as it cools. Let it harden, then gently scrape off what you can without pressing it deeper. A solvent pre-treatment dissolves the remaining wax before cleaning, and most spots lift fully.',
      },
      {
        q: 'Can you remove white salt water rings from carpet?',
        a: 'Yes. Wet wetsuits, towels, and swimsuits can leave white, crusty rings on carpet as salt water dries. Those rings are salt and minerals left in the fibers. Hot water extraction rinses the salt out completely, and the carpet usually looks normal again once dry.',
      },
      {
        q: 'Why is the carpet by my sliding door damp or stained?',
        a: 'Near the coast, sliding glass doors often collect condensation that drips onto the carpet edge, leaving damp spots and brown or musty marks. Cleaning removes the stains and odor. Wiping the glass on damp mornings and improving airflow helps prevent it.',
      },
      {
        q: 'Can you clean carpet near a birdcage?',
        a: 'Yes. Seed hulls, feathers, and droppings collect around birdcages and grind into the carpet. We vacuum the debris out first, then use enzyme pre-treatment on droppings before extraction. A washable mat under the cage keeps the area much cleaner between visits.',
      },
      {
        q: 'Can you remove water rings from potted plants on carpet?',
        a: 'Often, yes. Plant pots that leak or sweat leave brown rings on carpet, usually from water pulling color out of the carpet backing. A browning treatment lightens most rings. If the pot sat there for months, check for damage to the pad and floor underneath.',
      },
      {
        q: 'Can you remove dye stains from wet beach towels?',
        a: 'Often, yes. Brightly colored towels and swimsuits can bleed dye onto carpet when left wet on the floor. Fresh dye transfer responds well to a dye-removal treatment, while transfer that sat for days may only lighten. Hang wet towels up rather than on carpet.',
      },
      {
        q: 'Can you clean only the upstairs bedrooms?',
        a: 'Yes. Many Huntington Beach homes have tile downstairs and carpet only in the upstairs bedrooms. We price by room, so three upstairs bedrooms cost $120, our minimum, and the staircase can be added at $5 per step. We confirm the total before starting.',
      },
    ],
    ctaTitle: 'Book Carpet Cleaning in Huntington Beach Today',
    ctaIntro:
      'Tell us how many bedrooms and stairs need cleaning, and we’ll confirm your exact price and arrival window before any work begins. You can also reach us directly through',
    ctaLinkText: 'IQORA’s phone, WhatsApp, and email contact options',
    ctaLinkHref: '/contact-us/',
    ctaOutro: '.',
    ctaButton: 'Get My Free Quote',
    ctaTrustBadges: [
      'No travel fees',
      'Price confirmed upfront',
      '7-day re-treat guarantee',
    ],
  },
  riverside: {
    title: 'Carpet Cleaning Services in Riverside, CA | IQORA Cleaning',
    description:
      'Carpet cleaning in Riverside from $40 per room, from the Wood Streets to Orangecrest. Pet enzyme treatment, help for dusty inland homes, and no travel fees.',
    heroBadge: 'Inland Empire homes',
    breadcrumbServiceLabel: 'Carpet Cleaning',
    trustStrip: [
      'Same price as LA',
      'Fast drying in dry heat',
      'Pet urine enzyme treatment',
      '7-day re-treat guarantee',
    ],
    introBadge: 'Riverside carpet cleaning',
    introHeading: 'Carpet Cleaning Services in Riverside',
    intro:
      'Riverside’s hot, dry climate shapes how its carpet gets dirty and how it dries. Fine dust blows in under doors during windy weather, pollen and tree sap come in from yards full of citrus, pine, and flowering plants, and many homes still run swamp coolers that add humidity indoors. Larger single-story homes in Orangecrest and Mission Grove often have long hallways and several carpeted bedrooms, while the Wood Streets have older homes with years of history in their floors.',
    introSecondarySegments: [
      { text: 'IQORA brings professional ' },
      {
        linkText: 'deep carpet cleaning',
        href: 'https://iqoracleaningservices.com/carpet-cleaning-services/',
      },
      {
        textAfter:
          ' to Riverside, using hot water extraction to rinse out the fine inland dust and residue that a vacuum leaves behind, with dedicated treatments for sap, pollen, and pet urine. In Riverside’s dry heat, carpet often dries quickly once the swamp cooler is off. Riverside pays the same $40 per room as Los Angeles, with no travel fees.',
      },
    ],
    ownerNote:
      'Owner Gurbaj Singh has spent 5 years cleaning carpet in Southern California homes, from coastal apartments to inland family homes where the dust never seems to stop.',
    priceSummary: '$40 per room',
    imageAlt: 'Carpet cleaning in a Riverside family home by IQORA Cleaning Services',
    benefitsHeading: 'What’s Included in Every Riverside Carpet Cleaning',
    benefits: [
      {
        title: 'Fine Dust Removal',
        text: 'Inland dust that settles deep in the pile and along the edges is vacuumed and rinsed out, not just pushed around the surface.',
      },
      {
        title: 'Sap and Pollen Treatment',
        text: 'Tree sap gets a solvent pre-treatment and lily pollen a targeted color treatment, since both smear if cleaned the wrong way.',
      },
      {
        title: 'Hallway Cleaning',
        text: 'Long hallways in single-story homes are cleaned for $30 to $40 each, with extra attention to the traffic lanes that darken first.',
      },
      {
        title: 'Pet Urine Enzyme Treatment',
        text: 'Urine areas get an enzyme treatment for $36 per room that breaks down the uric acid behind recurring odors.',
      },
      {
        title: 'Drying Guidance for Dry Heat',
        text: 'We explain how to dry carpet fastest in Riverside’s climate, including turning off swamp coolers and keeping dusty air out.',
      },
      {
        title: '7-Day Re-Treat Guarantee',
        text: 'If a treated spot reappears within 7 days, we come back to re-treat it free.',
      },
    ],
    processHeading: 'How We Clean Carpet in Riverside Homes',
    process: [
      {
        title: 'Scheduled Arrival and Inspection',
        text: 'We arrive in your confirmed window and check each room and hallway for dust lines, sap, pollen, and pet areas.',
      },
      {
        title: 'Dry Soil Removal and Pre-Treatment',
        text: 'Fine dust is vacuumed out first, then sap, pollen, traffic lanes, and pet spots each get their own pre-treatment.',
      },
      {
        title: 'Hot Water Extraction',
        text: 'Our portable equipment rinses the carpet and pulls the loosened dust, residue, and moisture back out.',
      },
      {
        title: 'Grooming and Drying',
        text: 'We groom the pile for even drying and recommend AC and fans with the swamp cooler off, so the carpet dries fast.',
      },
    ],
    pricingHeading: 'Carpet Cleaning Prices in Riverside',
    pricingIntro:
      'A four-bedroom single-story Orangecrest home with a family room comes to $200, and two hallways bring it to 260–280. Homes with up to three rooms cost $120, our minimum. Sofas, rugs, and every other item are priced on the full ',
    pricingLinkText: 'IQORA cleaning price list',
    pricingLinkHref: 'https://iqoracleaningservices.com/cleaning-services-pricing/',
    pricingOutro: '.',
    pricingChecklist: [
      'Price confirmed before work starts',
      'No travel fees, same price as LA',
      'Clear arrival window',
    ],
    pricingRows: CARPET_CLEANING_PAGE.pricingRows,
    areasHeading: 'Carpet Cleaning Near Riverside',
    areasDescription:
      'Within Riverside, we clean homes Downtown and in the Wood Streets, Canyon Crest, Mission Grove, Orangecrest, Magnolia Center, Arlington, La Sierra, and Victoria. We also serve 19 nearby cities across the Inland Empire, Orange County, and Los Angeles County at the same prices.',
    cityOrder: CARPET_CLEANING_PAGE.cityOrder.filter((slug) => slug !== 'riverside'),
    faqHeading: 'Riverside Carpet Cleaning FAQs',
    faqs: [
      {
        q: 'Which Riverside neighborhoods do you serve?',
        a: 'We clean carpet throughout Riverside, including Downtown, the Wood Streets, Canyon Crest, Mission Grove, Orangecrest, Magnolia Center, Arlington, La Sierra, and Victoria. If you’re not sure whether we cover your street, send us your address and we’ll confirm.',
      },
      {
        q: 'Is Riverside within your service area?',
        a: 'Yes. Riverside is at the eastern edge of our service area, along with San Bernardino and Ontario. Visits are scheduled a day or two ahead with a clear arrival window, and Riverside homes pay the same $40 per room as Los Angeles, with no travel fees.',
      },
      {
        q: 'How much does carpet cleaning cost for an Orangecrest home?',
        a: 'A four-bedroom single-story Orangecrest home with a family room comes to five rooms at $40 each, or $200. Many of these homes have two hallways at $30 to $40 each, bringing the total to $260 to $280. We confirm the exact price before any work starts.',
      },
      {
        q: 'Should I turn off my swamp cooler after carpet cleaning?',
        a: 'Yes. Evaporative coolers add moisture to the air, which slows carpet drying. Turn the swamp cooler off while the carpet dries and use fans or AC instead. In Riverside’s dry heat, carpet usually dries fast once the extra humidity is gone.',
      },
      {
        q: 'Should I clean carpet before or after pest control treatment?',
        a: 'Clean the carpet first if you can. Cleaning after treatment can remove products your pest control company applied, so ask them how long to wait before deep cleaning. If you clean afterward, follow their waiting period to keep the treatment working.',
      },
      {
        q: 'Can you remove tree sap from carpet?',
        a: 'Usually, yes. Sap from pine, citrus, and other trees sticks to shoes and paws and hardens on carpet. Don’t scrub it, since that spreads it. A solvent pre-treatment dissolves the sap before cleaning, and most spots lift completely, though dark sap may leave a faint mark.',
      },
      {
        q: 'Can you remove lily pollen stains from carpet?',
        a: 'Often, yes, if they’re handled correctly. Don’t rub lily pollen, since it smears and stains. Lift it with tape or a vacuum first. A targeted treatment then removes most of the yellow-orange color, while pollen that was rubbed in may leave a faint stain.',
      },
      {
        q: 'Do you clean carpet for military families moving out?',
        a: 'Yes. Military families moving from Riverside, including those connected to March Air Reserve Base, often need carpet cleaned before a final housing inspection. We confirm your price before starting and can schedule around your move dates and inspection time.',
      },
      {
        q: 'What’s the best time of day to clean carpet in summer?',
        a: 'Morning appointments work best in Riverside’s summer heat. The carpet then has the whole afternoon to dry while the AC runs, and it’s usually ready for normal use by evening. Afternoon cleanings dry well too, but give you less time before bedtime.',
      },
      {
        q: 'How can I keep inland dust off my carpet between cleanings?',
        a: 'Use doormats inside and outside every entrance, keep shoes off indoors, and replace HVAC filters regularly with a higher-rated filter. Door sweeps and weatherstripping help block dust that blows under doors during dry, windy weather.',
      },
    ],
    ctaTitle: 'Book Carpet Cleaning in Riverside Today',
    ctaIntro:
      'Tell us your neighborhood and how many rooms and hallways need cleaning, and we’ll confirm your exact price and arrival window before any work begins. You can also reach us directly through',
    ctaLinkText: 'IQORA’s phone, WhatsApp, and email contact options',
    ctaLinkHref: '/contact-us/',
    ctaOutro: '.',
    ctaButton: 'Get My Free Quote',
    ctaTrustBadges: [
      'No travel fees',
      'Price confirmed upfront',
      '7-day re-treat guarantee',
    ],
  },
  'san-bernardino': {
    title: 'Carpet Cleaning Services in San Bernardino | IQORA Cleaning',
    description:
      'Carpet cleaning in San Bernardino from $40 per room, for Verdemont, Del Rosa, and Northpark homes. Deep cleaning that rinses out residue, with no travel fees.',
    heroBadge: 'Inland Empire homes',
    breadcrumbServiceLabel: 'Carpet Cleaning',
    trustStrip: [
      'Same price as LA',
      'Bundle savings',
      'Pet urine enzyme treatment',
      '7-day re-treat guarantee',
    ],
    introBadge: 'San Bernardino carpet cleaning',
    introHeading: 'Carpet Cleaning Services in San Bernardino',
    intro:
      'San Bernardino sits at the foot of the mountains, where hot summers, dry winds through the Cajon Pass, and the occasional wildfire season all leave their mark indoors. Many families here work in warehousing, trucking, and construction, so carpet often picks up oil and grime tracked in on work boots alongside the fine dust that drifts in from outside. Homes in Verdemont, Del Rosa, and Northpark range from older single-story houses to newer two-story builds.',
    introSecondarySegments: [
      { text: 'Unlike traditional carpet shampooing, which leaves soapy residue behind, IQORA’s ' },
      {
        linkText: 'carpet cleaning with hot water extraction',
        href: 'https://iqoracleaningservices.com/carpet-cleaning-services/',
      },
      {
        textAfter:
          ' rinses the fibers and pulls the dirt back out, so carpet stays cleaner for longer. Oil, ash, and pet urine each get their own pre-treatment. San Bernardino is one of the farthest cities we serve, but there are no travel fees, so you pay $40 per room like every other city.',
      },
    ],
    ownerNote:
      'Owner Gurbaj Singh has spent 5 years cleaning carpet in Southern California homes, including busy households where work boots and backyard dust are part of everyday life.',
    priceSummary: '$40 per room',
    imageAlt: 'Carpet cleaning in a San Bernardino home by IQORA Cleaning Services',
    benefitsHeading: 'What’s Included in Every San Bernardino Carpet Cleaning',
    benefits: [
      {
        title: 'Oil and Grease Path Removal',
        text: 'Dark paths from oil, diesel, and grease tracked in on work boots get a degreasing pre-treatment before extraction.',
      },
      {
        title: 'Ash and Fine Dust Removal',
        text: 'Light ash and fine dust are vacuumed out dry first, since wetting them too early turns them into a dark paste.',
      },
      {
        title: 'Residue-Free Rinsing',
        text: 'Extraction rinses out soil and cleaning solution, so carpet doesn’t feel sticky or attract dirt the way shampooed carpet can.',
      },
      {
        title: 'Pet Urine Enzyme Treatment',
        text: 'Urine areas get an enzyme treatment for $36 per room that breaks down the uric acid behind recurring odors.',
      },
      {
        title: 'Bundle Savings',
        text: 'Rugs drop to $60 and recliners to $80 when added to carpet cleaning, so one visit covers more for less.',
      },
      {
        title: '7-Day Re-Treat Guarantee',
        text: 'If a treated spot reappears within 7 days, we come back to re-treat it free.',
      },
    ],
    processHeading: 'How We Clean Carpet in San Bernardino Homes',
    process: [
      {
        title: 'Scheduled Arrival and Inspection',
        text: 'We arrive in your confirmed window and check each room for oil paths, ash, dust lines, and pet areas.',
      },
      {
        title: 'Dry Vacuuming and Pre-Treatment',
        text: 'Fine dust and ash are vacuumed out first, then oil, grease, and pet spots get their own pre-treatments.',
      },
      {
        title: 'Hot Water Extraction',
        text: 'The carpet is rinsed and extracted, pulling out the loosened soil, oil, and residue down to the backing.',
      },
      {
        title: 'Grooming and Drying',
        text: 'We groom the pile and explain how to dry it fastest, whether your home has AC or relies on fans.',
      },
    ],
    pricingHeading: 'Carpet Cleaning Prices in San Bernardino',
    pricingIntro:
      'Two bedrooms and a living room cost $120, our minimum, and adding a hallway and an 8×10 area rug at the bundle rate brings it to 210–220. Larger homes are $40 per additional room. For rugs on their own, wool and silk care, or sizes larger than 8×10, our ',
    pricingLinkText: 'area rug cleaning',
    pricingLinkHref: 'https://iqoracleaningservices.com/area-rug-cleaning-services/',
    pricingOutro: ' covers each fiber type.',
    pricingChecklist: [
      'Price confirmed before work starts',
      'No travel fees, same price as LA',
      'Clear arrival window',
    ],
    pricingRows: CARPET_CLEANING_PAGE.pricingRows,
    areasHeading: 'Carpet Cleaning Near San Bernardino',
    areasDescription:
      'Within San Bernardino, we clean homes in Verdemont, Del Rosa, Northpark, Shandin Hills, Arrowhead Springs, the University District, and Downtown. We also serve 19 nearby cities across the Inland Empire, Orange County, and Los Angeles County at the same prices.',
    cityOrder: CARPET_CLEANING_PAGE.cityOrder.filter((slug) => slug !== 'san-bernardino'),
    faqHeading: 'San Bernardino Carpet Cleaning FAQs',
    faqs: [
      {
        q: 'Which San Bernardino neighborhoods do you serve?',
        a: 'We clean carpet throughout San Bernardino, including Verdemont, Del Rosa, Northpark, Shandin Hills, Arrowhead Springs, the University District, and Downtown. If you’re not sure whether we cover your street, send us your address and we’ll confirm.',
      },
      {
        q: 'How do you schedule visits to San Bernardino?',
        a: 'San Bernardino is one of the farthest cities from our Los Angeles base, so we schedule visits ahead on weekdays with a clear arrival window. Booking a few days early gives you the best choice of times, and there are no travel fees for the longer drive.',
      },
      {
        q: 'How much does carpet cleaning cost for a two-bedroom San Bernardino home?',
        a: 'Two bedrooms and a living room cost $120, our minimum, and a hallway adds $30 to $40. An 8x10 area rug added to the same visit is just $60, bringing the total to $210 to $220. We confirm the exact price with you before any work begins.',
      },
      {
        q: 'Do you clean carpet in mountain cabins like Big Bear or Lake Arrowhead?',
        a: 'Not at this time. Our service area stops at the city of San Bernardino, so we don’t travel up to mountain communities like Big Bear, Lake Arrowhead, or Running Springs. Homes in San Bernardino itself are cleaned at our standard posted prices.',
      },
      {
        q: 'Can you clean wildfire ash tracked into the carpet?',
        a: 'Light ash tracked in on shoes can usually be cleaned. Vacuum it first with a HEPA vacuum and avoid wetting it, since wet ash turns into a dark paste. Homes with heavy ash inside or fire damage should be cleared by a restoration company before cleaning.',
      },
      {
        q: 'Can you remove motor oil or diesel tracked in on work boots?',
        a: 'Usually, yes. Oil and diesel from work boots leave dark, greasy paths that attract dirt over time. A degreasing pre-treatment breaks down the oil before extraction. Leaving work boots at the door, on a tray, keeps those paths from coming back.',
      },
      {
        q: 'Do you offer discounts?',
        a: 'Our biggest savings come from bundling. Rugs drop to $60 and recliners to $80 when added to another service, and carpet is $40 per room once you pass the $120 minimum. Because our prices are already posted and low, there’s no need to hunt for coupons.',
      },
      {
        q: 'Will carpet dry in a home without air conditioning?',
        a: 'Yes. In San Bernardino’s dry climate, carpet usually dries well without AC. Run ceiling and box fans, and open windows only when the air outside isn’t dusty or windy. On hot, still days, drying is often faster than in coastal homes with air conditioning.',
      },
      {
        q: 'What’s the difference between hot water extraction and carpet shampooing?',
        a: 'Traditional shampooing scrubs foamy soap into the carpet, and much of that soap stays behind, attracting dirt. Hot water extraction rinses the fibers and pulls the dirt and solution back out with strong suction, so carpet stays cleaner for longer afterward.',
      },
      {
        q: 'Can you clean carpet after drywall or construction work?',
        a: 'Yes. Drywall and construction dust is very fine and sinks deep into carpet. Vacuum thoroughly first, ideally with a HEPA vacuum, since wetting heavy dust can turn it into paste. Once most of the dust is out, extraction removes what’s left from the fibers.',
      },
    ],
    ctaTitle: 'Book Carpet Cleaning in San Bernardino Today',
    ctaIntro:
      'Tell us how many rooms need cleaning and whether you’d like to add a rug or sofa, and we’ll confirm your exact price and arrival window before any work begins. You can also reach us directly through',
    ctaLinkText: 'IQORA’s phone, WhatsApp, and email contact options',
    ctaLinkHref: '/contact-us/',
    ctaOutro: '.',
    ctaButton: 'Get My Free Quote',
    ctaTrustBadges: [
      'No travel fees',
      'Bundle savings',
      '7-day re-treat guarantee',
    ],
  },
  ontario: {
    title: 'Carpet Cleaning Services in Ontario, CA | IQORA Cleaning',
    description:
      'Carpet cleaning in Ontario from $40 per room, for new homes in Ontario Ranch, townhomes, and established neighborhoods. Pet enzyme treatment, no travel fees.',
    heroBadge: 'New homes & established neighborhoods',
    breadcrumbServiceLabel: 'Carpet Cleaning',
    trustStrip: [
      'Written quotes',
      'No travel fees',
      'Pet urine enzyme treatment',
      '7-day re-treat guarantee',
    ],
    introBadge: 'Ontario carpet cleaning',
    introHeading: 'Carpet Cleaning Services in Ontario',
    intro:
      'Ontario is growing fast. In Ontario Ranch, communities like New Haven and Park Place have brand-new homes and townhomes with carpeted bedrooms, lofts, and stairs, often still carrying the protector the builder applied. Those homes also have new lawns, new puppies, and kids who track fertilizer and backyard dirt inside. Closer to Downtown and the Euclid Avenue area, established homes have carpet that has seen many more years of family life.',
    introSecondarySegments: [
      { text: 'IQORA cleans carpet across Ontario with professional ' },
      {
        linkText: 'carpet deep cleaning using hot water extraction',
        href: 'https://iqoracleaningservices.com/carpet-cleaning-services/',
      },
      {
        textAfter:
          ' that’s safe for builder-treated carpet, with dedicated treatments for fertilizer stains, puppy accidents, and the lint that shows on darker carpet. Every quote comes in writing before you book. Ontario pays the same $40 per room as Los Angeles, with no travel fees.',
      },
    ],
    ownerNote:
      'Owner Gurbaj Singh has spent 5 years cleaning carpet in Southern California homes, from brand-new builds on their first cleaning to family homes with decades of wear.',
    priceSummary: '$40 per room',
    imageAlt: 'Carpet cleaning in a new Ontario Ranch home by IQORA Cleaning Services',
    benefitsHeading: 'What’s Included in Every Ontario Carpet Cleaning',
    benefits: [
      {
        title: 'Safe for Builder-Treated Carpet',
        text: 'Our cleaning is safe on carpet with a factory-applied protector, and protector can be reapplied afterward for $27 per room.',
      },
      {
        title: 'Fertilizer and Rust Stain Treatment',
        text: 'Orange stains from iron-based lawn fertilizer get a rust-removal treatment, since regular cleaners don’t lift them.',
      },
      {
        title: 'Puppy Accident Treatment',
        text: 'House-training spots get an enzyme treatment for $36 per room, so the smell doesn’t draw your puppy back to the same place.',
      },
      {
        title: 'Lint and Spot Removal on Dark Carpet',
        text: 'Lint, dust, and light-colored residue that stand out on dark carpet are rinsed away to bring back its even color.',
      },
      {
        title: 'Written Quotes',
        text: 'Every quote is sent in writing, listing the rooms, stairs, and add-ons, and confirmed again before work begins.',
      },
      {
        title: '7-Day Re-Treat Guarantee',
        text: 'If a treated spot reappears within 7 days, we come back to re-treat it free.',
      },
    ],
    processHeading: 'How We Clean Carpet in Ontario Homes',
    process: [
      {
        title: 'Scheduled Arrival and Inspection',
        text: 'We arrive in your confirmed window and check each room, loft, and staircase for fertilizer stains, pet spots, and traffic lanes.',
      },
      {
        title: 'Pre-Treatment',
        text: 'Rust-colored fertilizer stains, puppy accidents, and traffic lanes each get the pre-treatment that breaks them down best.',
      },
      {
        title: 'Hot Water Extraction',
        text: 'The carpet is rinsed and extracted, removing soil and residue without harming builder-applied protection.',
      },
      {
        title: 'Grooming and Optional Protector',
        text: 'We groom the pile for even drying and, if you choose, reapply carpet protector while the fibers are clean.',
      },
    ],
    pricingHeading: 'Carpet Cleaning Prices in Ontario',
    pricingIntro:
      'A three-bedroom Ontario townhome with a loft comes to $160, and adding a 13-step staircase brings it to $225. Hallways add $30 to $40. New homes with kids or pets often add protector after cleaning, and ',
    pricingLinkText: 'Scotchgard protection',
    pricingLinkHref: 'https://iqoracleaningservices.com/scotchgard-protection-services/',
    pricingOutro: ' can also be applied to sofas and rugs in the same visit.',
    pricingChecklist: [
      'Written quote before booking',
      'No travel fees, same price as LA',
      'Clear arrival window',
    ],
    pricingRows: CARPET_CLEANING_PAGE.pricingRows,
    areasHeading: 'Carpet Cleaning Near Ontario',
    areasDescription:
      'Within Ontario, we clean homes in Ontario Ranch, New Haven, Park Place, Creekside, Downtown and the Euclid Avenue area, and the neighborhoods near Ontario International Airport. We also serve 19 nearby cities across the Inland Empire, Orange County, and Los Angeles County at the same prices.',
    cityOrder: CARPET_CLEANING_PAGE.cityOrder.filter((slug) => slug !== 'ontario'),
    faqHeading: 'Ontario Carpet Cleaning FAQs',
    faqs: [
      {
        q: 'Which Ontario neighborhoods do you serve?',
        a: 'We clean carpet throughout Ontario, including Ontario Ranch, New Haven, Park Place, Creekside, Downtown and the Euclid Avenue area, and the neighborhoods near Ontario International Airport. If you’re not sure we cover your street, send us your address.',
      },
      {
        q: 'Do you serve the new neighborhoods in Ontario Ranch?',
        a: 'Yes. Ontario Ranch’s newer communities are part of our service area, and many of their homes have carpeted bedrooms, lofts, and stairs. Visits are scheduled a day or two ahead with a clear arrival window, and there are no travel fees for the drive.',
      },
      {
        q: 'How much does carpet cleaning cost for an Ontario townhome?',
        a: 'A three-bedroom townhome with a loft comes to four rooms at $40 each, or $160. Adding a 13-step staircase at $65 brings it to $225, and a hallway adds $30 to $40 more. We confirm the exact total with you before any cleaning begins.',
      },
      {
        q: 'Can you remove orange fertilizer stains from carpet?',
        a: 'Sometimes. Many lawn fertilizers contain iron, which leaves orange or rust-colored stains when granules are tracked inside on shoes. These need a rust-removal treatment rather than a regular cleaner. Fresh stains usually improve a lot, while older ones may only lighten.',
      },
      {
        q: 'Can you help with carpet stains from a new puppy?',
        a: 'Yes. House-training accidents usually happen in the same few spots. Enzyme treatment breaks down the urine so the smell doesn’t draw your puppy back. Many owners clean once training is done, then add carpet protector so future accidents are easier to blot.',
      },
      {
        q: 'How soon should I call after getting a stain?',
        a: 'As soon as you can. Blot the stain right away with a clean white cloth and cold water, then book a cleaning within a few days. Stains that sit for weeks have more time to bond with the fibers, which makes them harder to remove completely.',
      },
      {
        q: 'Can you clean carpet that the builder treated with protector?',
        a: 'Yes. Many new homes come with carpet that has a factory-applied protector. Our cleaning is safe for treated carpet, though cleaning and everyday wear gradually reduce that protection. Carpet protector can be reapplied after cleaning for $27 per room.',
      },
      {
        q: 'Can you clean dark carpet that shows lint and light spots?',
        a: 'Yes. Dark carpet hides dirt but shows lint, dust, and light-colored spots from cleaners or spills. Cleaning removes the lint, soil, and residue that dull its color. Spots where a product removed the dye are color loss, though, and won’t come back with cleaning.',
      },
      {
        q: 'Can I get a written quote?',
        a: 'Yes. When you contact us by WhatsApp, text, or email, we send your quote in writing, listing the rooms, stairs, and any add-ons with their prices. We confirm that same total again before any work begins, so there’s a clear record of what you’re paying.',
      },
      {
        q: 'Can I book carpet cleaning online?',
        a: 'Yes. You can request a quote any time through the form on our website, or message us on WhatsApp with your rooms and city. We’ll reply during business hours with your price and available times, then confirm the booking with you directly.',
      },
    ],
    ctaTitle: 'Book Carpet Cleaning in Ontario Today',
    ctaIntro:
      'Tell us how many rooms, lofts, and stairs need cleaning, and we’ll send your exact price in writing before any work begins. You can also reach us directly through',
    ctaLinkText: 'IQORA’s phone, WhatsApp, and email contact options',
    ctaLinkHref: '/contact-us/',
    ctaOutro: '.',
    ctaButton: 'Get My Free Quote',
    ctaTrustBadges: [
      'Written quotes',
      'No travel fees',
      '7-day re-treat guarantee',
    ],
  },
  burbank: {
    title: 'Carpet Cleaning Services in Burbank, CA | IQORA Cleaning',
    description: 'Carpet Cleaning Services in Burbank, CA | IQORA Cleaning',
    heroBadge: 'Next door to our base',
    breadcrumbServiceLabel: 'Carpet Cleaning',
    trustStrip: [
      'Minutes from our base',
      'Same-day appointments',
      '6–12 hr typical drying',
      '7-day re-treat guarantee',
    ],
    introBadge: 'Burbank carpet cleaning',
    introHeading: 'Carpet Cleaning Services in Burbank',
    intro:
      'Much of Burbank was built in the 1940s and 1950s, and many of its ranch homes and bungalows still have wall-to-wall carpet in the bedrooms and living rooms. That carpet sees a lot: dry valley dust blowing down from the Verdugo Mountains, dirt tracked in from big backyards, and in the Rancho Equestrian District, arena dust and hay carried in from the stables. Over time, it settles below the surface, where a vacuum can’t reach.',
    introSecondarySegments: [
      { text: 'Burbank sits right next to our base in North Hollywood, which makes it one of the easiest cities for us to reach, often the same day. We clean with professional ' },
      {
        linkText: 'hot water extraction carpet cleaning',
        href: 'https://iqoracleaningservices.com/carpet-cleaning-services/',
      },
      {
        textAfter:
          ' that rinses out embedded grit and allergens, and pet urine gets an enzyme treatment that breaks down the odor at its source. Burbank homes pay the same $40 per room as every city we serve, with no travel fees.',
      },
    ],
    ownerNote:
      'Owner Gurbaj Singh has cleaned carpet across Burbank for years, from Magnolia Park bungalows to Rancho homes where the barn is only a few steps from the back door.',
    priceSummary: '$40 per room',
    imageAlt: 'Carpet cleaning in a Burbank ranch home by IQORA Cleaning Services',
    benefitsBadge: 'What you get',
    benefitsHeading: 'What’s Included in Every Burbank Carpet Cleaning',
    benefits: [
      {
        title: 'Dry Soil Removal First',
        text: 'Valley dust, yard dirt, and arena grit are vacuumed out dry before cleaning, since wetting dry soil turns it into mud inside the fibers.',
      },
      {
        title: 'Traffic Lane Pre-Treatment',
        text: 'The paths from patio doors, garages, and hallways get extra pre-treatment, because that’s where most of the tracked-in soil settles.',
      },
      {
        title: 'Pet Urine Enzyme Treatment',
        text: 'Urine areas, including old ones left by a previous owner’s pets, get an enzyme treatment for $36 per room that targets the source of the odor.',
      },
      {
        title: 'Care for Older Carpet',
        text: 'Mid-century carpet is cleaned with controlled moisture and agitation, which protects older backing while still lifting years of buildup.',
      },
      {
        title: 'Optional Carpet Protector',
        text: 'For $27 per room, protector helps fibers resist spills and makes the next round of tracked-in dirt easier to vacuum out.',
      },
      {
        title: '7-Day Re-Treat Guarantee',
        text: 'If a treated spot reappears within 7 days as the carpet dries, we come back to re-treat it free.',
      },
    ],
    processBadge: 'Our process',
    processHeading: 'How We Clean Carpet in Burbank Homes',
    process: [
      {
        title: 'Walkthrough and Inspection',
        text: 'We check the carpet’s age and condition, spot worn areas, and find the traffic lanes and pet spots that need the most attention.',
      },
      {
        title: 'Dry Vacuuming and Pre-Treatment',
        text: 'Loose grit is removed first, then traffic lanes, stains, and pet areas are pre-treated so the soil starts loosening before extraction.',
      },
      {
        title: 'Hot Water Extraction',
        text: 'Our portable equipment rinses the carpet down to the backing and pulls the dirt and moisture back out with strong suction.',
      },
      {
        title: 'Grooming and Drying',
        text: 'We groom the pile so it dries evenly. In Burbank’s dry summer months, carpet often dries closer to 6 hours with the AC running.',
      },
    ],
    pricingBadge: 'Transparent pricing',
    pricingHeading: 'Carpet Cleaning Prices in Burbank',
    pricingIntro:
      'A typical three-bedroom Burbank ranch home with a living room comes to $160, and adding the hallway brings it to 190–200. Two-story homes add $5 per step for the staircase. Every price, including upholstery, rugs, and mattresses, is listed on the full ',
    pricingLinkText: 'IQORA cleaning price list',
    pricingLinkHref: 'https://iqoracleaningservices.com/cleaning-services-pricing/',
    pricingOutro: '.',
    pricingChecklist: [
      'Price confirmed before work starts',
      'No hidden fees or travel fees',
      'Same-day appointments often available',
    ],
    pricingRows: CARPET_CLEANING_PAGE.pricingRows,
    areasBadge: 'Service areas',
    areasHeading: 'Carpet Cleaning Near Burbank',
    areasDescription:
      'Within Burbank, we clean homes in Magnolia Park, the Rancho Equestrian District, the Media District, Downtown Burbank, and the Burbank Hills. We also serve 19 nearby cities at the same prices, with no travel fees.',
    cityOrder: CARPET_CLEANING_PAGE.cityOrder.filter((slug) => slug !== 'burbank'),
    faqBadge: 'Common questions',
    faqHeading: 'Burbank Carpet Cleaning FAQs',
    faqs: [
      {
        q: 'Which Burbank neighborhoods do you serve?',
        a: 'We clean carpet across Burbank, including Magnolia Park, the Rancho Equestrian District, the Media District, Downtown Burbank, the Burbank Hills, and the neighborhoods near Toluca Lake. If you’re unsure whether we cover your street, send us your address.',
      },
      {
        q: 'How quickly can you get to a Burbank home?',
        a: 'Burbank borders our base in North Hollywood, so it’s one of the quickest cities for us to reach. Same-day appointments are often available when you call or message early in the day, and most visits can be scheduled within a day or two at most.',
      },
      {
        q: 'How much does carpet cleaning cost for a typical Burbank home?',
        a: 'A typical three-bedroom Burbank ranch home with a living room comes to four rooms at $40 each, or $160. Adding the hallway brings it to 190–200. If the home has a staircase, steps are $5 each. We confirm the exact total before starting.',
      },
      {
        q: 'Can you clean carpet in Rancho homes with horses?',
        a: 'Yes. Homes in the Rancho Equestrian District often get dirt, hay, and arena dust tracked in from the yard and stables. We vacuum out the dry grit first, then pre-treat traffic lanes near doors before extraction, which is where most of that soil settles.',
      },
      {
        q: 'Is older carpet in a mid-century Burbank home worth cleaning?',
        a: 'Often, yes. If the fibers aren’t frayed, matted flat, or worn through to the backing, a deep cleaning can brighten older carpet and add years before replacement. If the carpet is past saving, we’ll tell you honestly before you pay for a cleaning.',
      },
      {
        q: 'Can you clean carpet with mud and dirt tracked in from the backyard?',
        a: 'Yes. Dried mud and garden soil come out best when vacuumed dry first, since wetting them spreads the stain. We break up and remove the dry dirt, then pre-treat and extract the area. Doormats at patio doors help stop it from coming back.',
      },
      {
        q: 'Does Burbank’s summer heat change how carpet dries?',
        a: 'Burbank summers are hotter and drier than the coast, so carpet cleaned between June and October often dries in about 6 hours. Close blinds on sunny windows and run the AC rather than opening windows on hot days, so dust from outside doesn’t settle on damp carpet.',
      },
      {
        q: 'Can you remove pet odor left by a previous owner in a Burbank home?',
        a: 'Often, yes. Old urine from a previous owner’s pets usually sits deep in the carpet and pad. Enzyme treatment breaks down the uric acid, and many homes improve a lot after one visit. If urine soaked into the subfloor, replacing the pad may also be needed.',
      },
      {
        q: 'How often should Burbank homeowners clean their carpet?',
        a: 'Inland valley dust and dry Santa Ana winds settle into carpet faster in Burbank than in coastal cities. Most homes do well with a cleaning every 12 months, while homes with pets, kids, or horses on the property benefit from cleaning every 6 months.',
      },
      {
        q: 'Can you clean my carpet while I work from home?',
        a: 'Yes. We clean one room at a time, so you can keep working in a room we haven’t reached yet or one we’ve already finished. Our equipment makes some noise during extraction, so let us know if you have calls and we’ll plan the order of rooms around them.',
      },
    ],
    ctaTitle: 'Book Carpet Cleaning in Burbank Today',
    ctaIntro:
      'Tell us your neighborhood and how many rooms need cleaning, and we’ll confirm your exact price before any work begins. You can also reach us directly through',
    ctaLinkText: 'IQORA’s phone, WhatsApp, and email contact options',
    ctaLinkHref: '/contact-us/',
    ctaOutro: '.',
    ctaButton: 'Get My Free Quote',
    ctaTrustBadges: [
      'Same-day appointments',
      'No travel fees',
      '7-day re-treat guarantee',
    ],
  },
  'west-hollywood': {
    title: 'West Hollywood Carpet Cleaning Services | IQORA Cleaning',
    description:
      'Carpet cleaning in West Hollywood from $40 per room, for apartments, condos, and townhomes. Pet urine enzyme treatment, same-day visits, and no travel fees',
    breadcrumbServiceLabel: 'Carpet Cleaning',
    introBadge: 'West Hollywood carpet cleaning',
    introHeading: 'Carpet Cleaning Services in West Hollywood',
    intro:
      'West Hollywood packs a lot of homes into under two square miles, and most residents rent. Carpet here usually lives in 1920s courtyard buildings and walk-ups in the Norma Triangle, mid-century apartments in West Hollywood West, and newer condos along the Sunset Strip. It’s also one of the most dog-friendly cities around, which means apartment carpet often carries more than everyday dirt, especially by the time a lease ends.',
    introSecondarySegments: [
      { text: 'IQORA’s portable equipment is carried up by hand, so a third-floor walk-up is cleaned the same way as a ground-floor unit. We use professional ' },
      {
        linkText: 'hot water extraction for carpet',
        href: 'https://iqoracleaningservices.com/carpet-cleaning-services/',
      },
      {
        textAfter:
          ', and dog urine gets an enzyme treatment that breaks down the odor at its source. West Hollywood pays the same $40 per room as every city we serve, with no travel fees.',
      },
    ],
    ownerNote:
      'Owner Gurbaj Singh has spent 5 years cleaning carpet in homes like West Hollywood’s, often for renters with a dog, a tight move-out date, and a landlord inspection coming up.',
    priceSummary: '$40 per room',
    imageAlt: 'Carpet cleaning in a West Hollywood apartment by IQORA Cleaning Services',
    benefitsHeading: 'What’s Included in Every West Hollywood Carpet Cleaning',
    benefits: [
      {
        title: 'No Elevator Needed',
        text: 'Portable equipment is carried up the stairs of walk-up and courtyard buildings, with no extra charge for upper floors.',
      },
      {
        title: 'Dog Urine Enzyme Treatment',
        text: 'Urine areas get an enzyme treatment for $36 per room that breaks down uric acid, the source of lingering pet odors.',
      },
      {
        title: 'Move-Out Focus',
        text: 'Doorways, traffic lanes, and the spots landlords check first get extra pre-treatment before the main cleaning.',
      },
      {
        title: 'Odor Reduction',
        text: 'Smoke, cooking, and pet odors trapped in the fibers are rinsed out along with the soil, so the whole unit smells fresher.',
      },
      {
        title: 'Stair and Townhouse Cleaning',
        text: 'Narrow and steep townhouse stairs are cleaned step by step on the tread, riser, and front edge, at $5 per step.',
      },
      {
        title: '7-Day Re-Treat Guarantee',
        text: 'If a treated spot reappears within 7 days, we come back to re-treat it free.',
      },
    ],
    processHeading: 'How We Clean Carpet in West Hollywood Homes',
    process: [
      {
        title: 'Parking and Building Access',
        text: 'We confirm guest permits, garage access, or concierge check-in ahead of time, so the cleaning starts on schedule.',
      },
      {
        title: 'Inspection and Pre-Treatment',
        text: 'We check the carpet, find pet spots and traffic lanes, and pre-treat them so soil and odor begin breaking down first.',
      },
      {
        title: 'Hot Water Extraction',
        text: 'The carpet is rinsed and extracted with strong suction, pulling out soil, residue, and moisture down to the backing.',
      },
      {
        title: 'Grooming and Walkthrough',
        text: 'We groom the pile, walk the unit with you, and explain how to speed drying before your move-out inspection or guests arrive.',
      },
    ],
    pricingHeading: 'Carpet Cleaning Prices in West Hollywood',
    pricingIntro:
      'A studio or one-bedroom apartment costs $120, since our minimum covers up to three rooms. That leaves room to add a hallway for $30 to $40 or a sofa at $29 per seat. Townhomes add $5 per step for stairs. Every rate for every service is on the full ',
    pricingLinkText: 'IQORA cleaning price list',
    pricingLinkHref: 'https://iqoracleaningservices.com/cleaning-services-pricing/',
    pricingOutro: '.',
    pricingChecklist: [
      'Price confirmed before work starts',
      'No hidden fees or travel fees',
      'Same-day appointments often available',
    ],
    pricingRows: CARPET_CLEANING_PAGE.pricingRows,
    areasHeading: 'Carpet Cleaning Near West Hollywood',
    areasDescription:
      'Within West Hollywood, we clean homes in the Norma Triangle, West Hollywood West, West Hollywood North, the Rainbow District, the Sunset Strip area, and the Design District. We also serve 19 nearby cities at the same prices, with no travel fees.',
    cityOrder: CARPET_CLEANING_PAGE.cityOrder.filter((slug) => slug !== 'west-hollywood'),
    faqHeading: 'West Hollywood Carpet Cleaning FAQs',
    faqs: [
      {
        q: 'Which West Hollywood neighborhoods do you serve?',
        a: 'We clean carpet throughout West Hollywood, including the Norma Triangle, West Hollywood West, West Hollywood North, the Rainbow District, the Sunset Strip area, the Design District, and the eastside near Fairfax. Send us your address if you’re unsure.',
      },
      {
        q: 'Do I need a guest parking permit for my West Hollywood appointment?',
        a: 'Many West Hollywood streets are permit-only for most of the day. If you have a guest permit or visitor pass, have it ready when we arrive. Otherwise, let us know about driveway, garage, or building parking when you book so we can arrive on time.',
      },
      {
        q: 'How much does carpet cleaning cost for a West Hollywood studio or one-bedroom?',
        a: 'A studio or one-bedroom apartment costs $120, since our minimum covers up to three rooms. Because the minimum leaves room to spare, many renters add a hallway for $30 to $40 or the sofa at $29 per seat. Every total is confirmed before we start.',
      },
      {
        q: 'Can you remove dog urine from carpet in a West Hollywood apartment?',
        a: 'Yes. West Hollywood is one of the most dog-friendly cities in the area, and urine in apartment carpet is a common move-out worry. Enzyme treatment breaks down the uric acid behind the smell. Fresh spots usually come out fully, while older ones may fade.',
      },
      {
        q: 'Can you clean carpet in older buildings without elevators?',
        a: 'Yes. Many West Hollywood apartments are in 1920s to 1960s walk-ups and courtyard buildings with no elevator. Our portable equipment is carried up by hand, so second and third-floor units are cleaned just like ground-floor ones, with no extra charge.',
      },
      {
        q: 'How soon before my move-out inspection should I book carpet cleaning?',
        a: 'Book the cleaning one or two days before your inspection, once your furniture is already moved out. That gives the carpet time to dry completely and lets every room be cleaned edge to edge. Same-day appointments help if your timeline is very tight.',
      },
      {
        q: 'Do you clean carpet in Sunset Strip high-rise condos?',
        a: 'Yes. Many high-rise and luxury condo buildings have a concierge or front desk that registers vendors and assigns service elevators. Let your building know about the appointment and share any check-in steps with us, so setup goes smoothly on the day.',
      },
      {
        q: 'Can carpet cleaning remove smoke odor from an apartment?',
        a: 'Cleaning removes much of the smoke residue trapped in carpet fibers, which noticeably reduces the smell. Smoke also clings to walls, curtains, and sofas, so heavy odors usually need those cleaned too. Long-term smoke buildup can take more than one cleaning.',
      },
      {
        q: 'Can you come the same day in West Hollywood?',
        a: 'Often, yes. West Hollywood is centrally located and a short drive from our base, so same-day carpet cleaning is usually possible when you reach us early in the day. Traffic and parking can affect arrival times, so we confirm a clear window when you book.',
      },
      {
        q: 'Do you clean carpet on narrow townhouse stairs?',
        a: 'Yes. West Hollywood townhomes often have narrow or steep carpeted staircases, and each step is cleaned on the tread, riser, and front edge where wear shows first. Stairs are $5 per step, so a typical 13-step staircase adds $65 to your cleaning.',
      },
    ],
    ctaTitle: 'Book Carpet Cleaning in West Hollywood Today',
    ctaIntro:
      'Tell us your building, parking situation, and how many rooms need cleaning, and we’ll confirm your exact price before any work begins. You can also reach us directly through',
    ctaLinkText: 'IQORA’s phone, WhatsApp, and email contact options',
    ctaLinkHref: '/contact-us/',
    ctaOutro: '.',
    ctaButton: 'Get My Free Quote',
    ctaTrustBadges: [
      'Same-day appointments',
      'No travel fees',
      '7-day re-treat guarantee',
    ],
  },
  'culver-city': {
    title: 'Carpet Cleaning Services in Culver City | IQORA Cleaning',
    description:
      'Carpet cleaning in Culver City from $40 per room, for bungalows, Fox Hills condos, and family homes. Kid-safe products, pet enzyme treatment, same-day visits.',
    heroBadge: 'Family homes & condos',
    breadcrumbServiceLabel: 'Carpet Cleaning',
    trustStrip: [
      'Kid- & pet-friendly products',
      'Same-day appointments',
      '6–12 hr typical drying',
      '7-day re-treat guarantee',
    ],
    introBadge: 'Culver City carpet cleaning',
    introHeading: 'Carpet Cleaning Services in Culver City',
    intro:
      'Culver City is a city of families and home offices. In Carlson Park, Sunkist Park, and Clarkdale, 1940s bungalows often have carpeted bedrooms where kids play on the floor, and the condos in Fox Hills and the newer buildings near Downtown get heavy daily use from people who work from home, often for the studios and tech companies nearby. That means crayon and juice spills in one room, a crushed patch under the desk chair in another, and pets everywhere in between.',
    introSecondarySegments: [
      { text: 'IQORA cleans carpet across Culver City with professional ' },
      {
        linkText: 'hot water extraction carpet cleaning',
        href: 'https://iqoracleaningservices.com/carpet-cleaning-services/',
      },
      {
        textAfter:
          ' and low-residue products chosen with kids and pets in mind. Cat and dog urine gets an enzyme treatment that breaks down the odor at its source, and Culver City pays the same $40 per room as every city we serve, with no travel fees.',
      },
    ],
    ownerNote:
      'Owner Gurbaj Singh has spent 5 years cleaning carpet in Westside family homes, where the toughest jobs are usually a playroom, a home office, and a cat’s favorite corner.',
    priceSummary: '$40 per room',
    imageAlt: 'Carpet cleaning in a Culver City family home by IQORA Cleaning Services',
    benefitsHeading: 'What’s Included in Every Culver City Carpet Cleaning',
    benefits: [
      {
        title: 'Kid- and Pet-Friendly Products',
        text: 'Low-residue, eco-friendly products are rinsed out during extraction, so carpet is soft again once dry, without sticky residue.',
      },
      {
        title: 'Playroom Stain Treatment',
        text: 'Crayon, slime, juice, and play dough get targeted pre-treatment, since wax, glue, and dyes each need a different approach.',
      },
      {
        title: 'Cat and Dog Urine Treatment',
        text: 'Urine areas get an enzyme treatment for $36 per room that breaks down the uric acid behind recurring pet odors.',
      },
      {
        title: 'Home Office Restoration',
        text: 'The crushed, darkened patch under a rolling chair is cleaned and groomed so the fibers stand up again.',
      },
      {
        title: 'Garage Traffic Lanes',
        text: 'Dark paths of grease and oil tracked in from attached garages get a degreasing pre-treatment before extraction.',
      },
      {
        title: '7-Day Re-Treat Guarantee',
        text: 'If a treated spot reappears within 7 days, we come back to re-treat it free.',
      },
    ],
    processHeading: 'How We Clean Carpet in Culver City Homes',
    process: [
      {
        title: 'Room-by-Room Inspection',
        text: 'We identify playroom stains, pet spots, chair wear, and garage traffic lanes, so each area gets the right pre-treatment.',
      },
      {
        title: 'Targeted Pre-Treatment',
        text: 'Each type of stain is treated with what it needs, from degreasers for garage grime to enzymes for pet urine.',
      },
      {
        title: 'Hot Water Extraction',
        text: 'Our portable equipment rinses the carpet and pulls the loosened soil, residue, and moisture back out with strong suction.',
      },
      {
        title: 'Grooming and Drying',
        text: 'We groom the pile so it dries evenly and let you know when the kids and pets can safely go back into each room.',
      },
    ],
    pricingHeading: 'Carpet Cleaning Prices in Culver City',
    pricingIntro:
      'A two-bedroom Fox Hills condo with a living room costs $120, our minimum, and a three-bedroom bungalow with a living room comes to $160. Just a hallway and staircase together also fall under the $120 minimum. Every service, from sofas to mattresses, is listed on the complete ',
    pricingLinkText: 'IQORA cleaning price list',
    pricingLinkHref: 'https://iqoracleaningservices.com/cleaning-services-pricing/',
    pricingOutro: '.',
    pricingChecklist: [
      'Price confirmed before work starts',
      'No hidden fees or travel fees',
      'Same-day appointments often available',
    ],
    pricingRows: CARPET_CLEANING_PAGE.pricingRows,
    areasHeading: 'Carpet Cleaning Near Culver City',
    areasDescription:
      'Within Culver City, we clean homes in Downtown, Carlson Park, Sunkist Park, Clarkdale, Lindberg Park, Blair Hills, Culver Crest, and Fox Hills. We also serve 19 nearby cities at the same prices, with no travel fees.',
    cityOrder: CARPET_CLEANING_PAGE.cityOrder.filter((slug) => slug !== 'culver-city'),
    faqHeading: 'Culver City Carpet Cleaning FAQs',
    faqs: [
      {
        q: 'Which Culver City neighborhoods do you serve?',
        a: 'We clean carpet throughout Culver City, including Downtown, Carlson Park, Sunkist Park, Clarkdale, Lindberg Park, Blair Hills, Culver Crest, Fox Hills, and the Arts District area. If you’re not sure whether we cover your street, send us your address.',
      },
      {
        q: 'How much does carpet cleaning cost for a Fox Hills condo?',
        a: 'A two-bedroom Fox Hills condo with a living room costs $120, since our minimum covers up to three rooms. Adding the hallway brings it to $150 to $160. Larger condos are $40 for each additional room, and every total is confirmed before we start.',
      },
      {
        q: 'Should I clean old carpet or pull it up to expose the hardwood?',
        a: 'If you plan to remove the carpet within a few months, cleaning it isn’t worth the cost. If you’ll keep it for a year or more, a deep cleaning makes it feel fresher in the meantime. Either way, we’ll tell you honestly whether cleaning will make a difference.',
      },
      {
        q: 'Does new carpet in a newly built condo need professional cleaning?',
        a: 'Not right away. New carpet mostly needs regular vacuuming in its first year to remove construction dust and fibers. Plan the first professional cleaning around 12 to 18 months in, or sooner after a spill or pet accident, to keep it looking new and under warranty.',
      },
      {
        q: 'Can you remove crayon, slime, or play dough from carpet?',
        a: 'Usually, yes. Scrape off as much as you can and let play dough dry first, since it lifts more easily once hard. Crayon and slime need targeted pre-treatment to break down the wax, glue, or color before extraction. Strong dyes in some slimes may only lighten.',
      },
      {
        q: 'Can you clean the carpet under my home office chair?',
        a: 'Yes. Rolling chairs crush the pile and grind dirt into one spot, and coffee spills tend to collect there too. Cleaning lifts the soil and stains, and grooming helps the fibers stand up again. A chair mat afterward stops the wear from coming back so quickly.',
      },
      {
        q: 'Can you remove grease tracked in from the garage?',
        a: 'Usually, yes. Townhomes with attached garages often have a dark traffic path where oil and grease from the garage floor get tracked onto the carpet. That grime needs a degreasing pre-treatment before extraction, and a doormat at the garage door helps prevent it.',
      },
      {
        q: 'Can you remove cat urine odor from carpet?',
        a: 'Often, yes. Cat urine is more concentrated than dog urine, and cats tend to return to the same spots, so the odor can be strong. Enzyme treatment breaks down the uric acid behind the smell. Spots used repeatedly over months may also need the pad replaced.',
      },
      {
        q: 'Should I clean carpet before a new baby arrives?',
        a: 'It’s a good time to do it. Babies spend a lot of time on the floor, and a deep cleaning removes the dust, allergens, and pet dander that build up in carpet. Schedule it one or two weeks before the due date, so everything is dry and the nursery is set up in time.',
      },
      {
        q: 'Can I book just a hallway or a staircase?',
        a: 'Yes. Every carpet cleaning visit has a $120 minimum, so a hallway and a 13-step staircase together, which would normally total around $100, come to $120. Since the minimum leaves room to spare, many customers add a bedroom or two to the same visit.',
      },
    ],
    ctaTitle: 'Book Carpet Cleaning in Culver City Today',
    ctaIntro:
      'Tell us your neighborhood and which rooms need cleaning, and we’ll confirm your exact price before any work begins. You can also reach us directly through',
    ctaLinkText: 'IQORA’s phone, WhatsApp, and email contact options',
    ctaLinkHref: '/contact-us/',
    ctaOutro: '.',
    ctaButton: 'Get My Free Quote',
    ctaTrustBadges: [
      'Same-day appointments',
      'No travel fees',
      '7-day re-treat guarantee',
    ],
  },
  'santa-clarita': {
    title: 'Carpet Cleaning Services in Santa Clarita | IQORA Cleaning',
    description:
      'Carpet cleaning in Santa Clarita from $40 per room, for Valencia, Saugus, Newhall, and Canyon Country homes. Pet enzyme treatment and same-day appointments.',
    heroBadge: 'Family homes in the SCV',
    breadcrumbServiceLabel: 'Carpet Cleaning',
    trustStrip: [
      'Busy family homes',
      'Same-day appointments',
      'Pet urine enzyme treatment',
      '7-day re-treat guarantee',
    ],
    introBadge: 'Santa Clarita carpet cleaning',
    introHeading: 'Carpet Cleaning Services in Santa Clarita',
    intro:
      'Most Santa Clarita homes were built for families, and their carpet shows it. In Valencia, Saugus, and Canyon Country, two-story homes often have carpeted bedrooms, a loft or bonus room upstairs, and an open living area downstairs that sees kids, pets, and guests every day. Add hot, dry summers, dusty winds blowing in from the surrounding hills, and clay soil that rides in on shoes and paws, and the carpet takes more wear here than in most of Los Angeles.',
    introSecondarySegments: [
      { text: 'IQORA cleans carpet across Santa Clarita with professional ' },
      {
        linkText: 'carpet cleaning using hot water extraction',
        href: 'https://iqoracleaningservices.com/carpet-cleaning-services/',
      },
      {
        textAfter:
          ', with dedicated pre-treatments for clay stains, pet accidents, and the traffic lanes that busy families create. Pet urine gets an enzyme treatment that breaks down the odor at its source, and Santa Clarita pays the same $40 per room as every city we serve, with no travel fees.',
      },
    ],
    ownerNote:
      'Owner Gurbaj Singh has spent 5 years cleaning carpet in Southern California family homes, where the hardest-working room is usually the upstairs loft the kids have claimed.',
    priceSummary: '$40 per room',
    imageAlt: 'Carpet cleaning in a Santa Clarita family home by IQORA Cleaning Services',
    benefitsHeading: 'What’s Included in Every Santa Clarita Carpet Cleaning',
    benefits: [
      {
        title: 'Clay and Dirt Stain Treatment',
        text: 'Red clay and dry soil are vacuumed out first, then treated with a dedicated spotter for the iron that causes reddish stains.',
      },
      {
        title: 'Loft and Bonus Room Cleaning',
        text: 'Upstairs lofts, bonus rooms, and playrooms are cleaned like any other room, at $40 each, with extra attention to play areas.',
      },
      {
        title: 'Pet Accident Treatment',
        text: 'Urine and vomit stains get enzyme pre-treatment that breaks down the residue, including the $36 per room urine treatment where needed.',
      },
      {
        title: 'Berber-Safe Cleaning',
        text: 'Looped Berber carpet is cleaned with controlled moisture and gentle tools, which prevents browning and pulled loops.',
      },
      {
        title: 'Odor Removal',
        text: 'Body oils, sweat, and pet odors are rinsed out of the fibers, which freshens bedrooms, family rooms, and teen spaces alike.',
      },
      {
        title: '7-Day Re-Treat Guarantee',
        text: 'If a treated spot reappears within 7 days, we come back to re-treat it free.',
      },
    ],
    processHeading: 'How We Clean Carpet in Santa Clarita Homes',
    process: [
      {
        title: 'Walkthrough and Room Count',
        text: 'We walk through the home with you, confirm the room count for open spaces and lofts, and note stains, pet areas, and carpet type.',
      },
      {
        title: 'Dry Soil Removal and Pre-Treatment',
        text: 'Dust and clay are vacuumed out dry, then traffic lanes, clay marks, and pet spots are pre-treated with products matched to each.',
      },
      {
        title: 'Hot Water Extraction',
        text: 'Each room and staircase is rinsed and extracted, pulling out the loosened soil, residue, and moisture.',
      },
      {
        title: 'Grooming and Drying',
        text: 'We groom the pile so it dries evenly. In Santa Clarita’s dry heat, keeping windows closed and the AC on helps it dry fast without letting dust in.',
      },
    ],
    pricingHeading: 'Carpet Cleaning Prices in Santa Clarita',
    pricingIntro:
      'Every bedroom, loft, and bonus room is $40, so a four-bedroom Valencia home with a loft and family room comes to $240 before hallways and stairs. Stairs are $5 per step, and the total is confirmed before work begins. Sofas, mattresses, and every other item are on the complete ',
    pricingLinkText: 'IQORA cleaning price list',
    pricingLinkHref: 'https://iqoracleaningservices.com/cleaning-services-pricing/',
    pricingOutro: '.',
    pricingChecklist: [
      'Price confirmed before work starts',
      'No hidden fees or travel fees',
      'Same-day appointments often available',
    ],
    pricingRows: CARPET_CLEANING_PAGE.pricingRows,
    areasHeading: 'Carpet Cleaning Near Santa Clarita',
    areasDescription:
      'Within Santa Clarita, we clean homes in Valencia, Saugus, Newhall, Canyon Country, Fair Oaks Ranch, Sand Canyon, Bridgeport, and Copper Hill. We also serve 19 nearby cities at the same prices, with no travel fees.',
    cityOrder: CARPET_CLEANING_PAGE.cityOrder.filter((slug) => slug !== 'santa-clarita'),
    faqHeading: 'Santa Clarita Carpet Cleaning FAQs',
    faqs: [
      {
        q: 'Which Santa Clarita neighborhoods do you serve?',
        a: 'We clean carpet throughout Santa Clarita, including Valencia, Saugus, Newhall, Canyon Country, Fair Oaks Ranch, Sand Canyon, Bridgeport, and Copper Hill. If you’re not sure whether we cover your street, send us your address and we’ll confirm.',
      },
      {
        q: 'How quickly can you reach Santa Clarita?',
        a: 'Santa Clarita is a straight drive north from our base, so same-day appointments are often possible when you reach us early, and next-day visits are common. We plan arrival times around freeway traffic and confirm a clear window when you book.',
      },
      {
        q: 'How do you count rooms in an open floor plan?',
        a: 'We count rooms by how the space is used. A bedroom, loft, or bonus room is one room each at $40. In an open plan, a large connected living and dining area may count as two rooms. We walk through it with you and confirm the exact count before starting.',
      },
      {
        q: 'Can you remove red clay and dirt stains from carpet?',
        a: 'Usually, yes. Clay soils contain iron, which can leave reddish-brown stains when muddy shoes or paws track it in. Clay needs a dedicated spotter after the dry dirt is vacuumed out. Fresh marks usually come out well, while older ones may only lighten.',
      },
      {
        q: 'Can I book regular carpet cleanings?',
        a: 'Yes. Many Santa Clarita families with kids and pets clean their carpet every 6 or 12 months, and you’re welcome to book your next visit in advance. There’s no contract or membership, and each visit is priced the same way, by room, before we start.',
      },
      {
        q: 'Can carpet cleaning remove odors from a teenager’s room or sports gear?',
        a: 'It helps a lot. Sweat, sports gear, and shoes leave body oils and odors that soak into bedroom carpet over time. Cleaning rinses out that residue, which removes most of the smell. Washing gear and airing out the room keeps it from building back up.',
      },
      {
        q: 'Does carpet cleaning help with carpet beetles?',
        a: 'It helps. Carpet beetle larvae feed on hair, lint, and natural fibers like wool, often along edges and under furniture. Thorough vacuuming and cleaning removes their eggs, larvae, and food source. An active infestation should also be treated by pest control.',
      },
      {
        q: 'Can you remove paint drips from carpet?',
        a: 'Fresh water-based latex paint often lifts if it hasn’t dried, so blot it right away with water. Dried latex paint is much harder and may only lighten. Oil-based paint usually can’t be removed without damaging fibers. Send us a photo and we’ll tell you honestly.',
      },
      {
        q: 'Can you clean Berber carpet?',
        a: 'Yes. Berber’s looped fibers trap dirt deep in the loops and can brown if they’re over-wet, so we use controlled moisture and thorough extraction. We take care around snags and pulled loops, since aggressive cleaning tools can catch and lengthen them.',
      },
      {
        q: 'Can you remove pet vomit stains from carpet?',
        a: 'Usually, yes. Scrape up and blot what you can right away, since stomach acid and food dyes can set a stain quickly. Enzyme pre-treatment breaks down the residue before extraction. Vomit containing dyed food or treats may leave a faint mark if it sat for days.',
      },
    ],
    ctaTitle: 'Book Carpet Cleaning in Santa Clarita Today',
    ctaIntro:
      'Tell us how many bedrooms, lofts, and stairs need cleaning, and we’ll confirm your exact price before any work begins. You can also reach us directly through',
    ctaLinkText: 'IQORA’s phone, WhatsApp, and email contact options',
    ctaLinkHref: '/contact-us/',
    ctaOutro: '.',
    ctaButton: 'Get My Free Quote',
    ctaTrustBadges: [
      'Same-day appointments',
      'No travel fees',
      '7-day re-treat guarantee',
    ],
  },
  pomona: {
    title: 'Carpet Cleaning Services in Pomona, CA | IQORA Cleaning',
    description:
      'Carpet cleaning in Pomona from $40 per room, for Phillips Ranch homes, historic Lincoln Park houses, and manufactured homes. No travel fees, honest results',
    heroBadge: 'No travel fees',
    breadcrumbServiceLabel: 'Carpet Cleaning',
    trustStrip: [
      'Same price as LA',
      'Historic & manufactured homes',
      'Pet urine enzyme treatment',
      '7-day re-treat guarantee',
    ],
    introBadge: 'Pomona carpet cleaning',
    introHeading: 'Carpet Cleaning Services in Pomona',
    intro:
      'Pomona has some of the widest range of homes in our service area. Lincoln Park is full of historic Victorian and Craftsman houses, often furnished with antiques that can’t easily be moved. Phillips Ranch and Ganesha Hills have newer family homes with carpeted bedrooms and stairs. Downtown lofts in the Arts Colony, apartments near Cal Poly Pomona, and manufactured home communities each bring carpet that needs a slightly different approach.',
    introSecondarySegments: [
      { text: 'IQORA adjusts to each one, using professional ' },
      {
        linkText: 'hot water extraction carpet cleaning',
        href: 'https://iqoracleaningservices.com/carpet-cleaning-services/',
      },
      {
        textAfter:
          ' with controlled moisture for manufactured homes, careful work around antiques, and targeted pre-treatment for stains like blood, makeup, and rug pad marks. Pomona sits at the eastern edge of Los Angeles County, but there are no travel fees, so you pay the same $40 per room as homes near our base.',
      },
    ],
    ownerNote:
      'Owner Gurbaj Singh has spent 5 years cleaning carpet in Southern California homes of every age, from hundred-year-old houses to homes that have sat empty waiting to be sold.',
    priceSummary: '$40 per room',
    imageAlt: 'Carpet cleaning in a Pomona home by IQORA Cleaning Services',
    benefitsHeading: 'What’s Included in Every Pomona Carpet Cleaning',
    benefits: [
      {
        title: 'Care Around Antiques',
        text: 'Heavy and fragile pieces are cleaned around rather than moved, with legs and bases protected from moisture.',
      },
      {
        title: 'Moisture Control for Manufactured Homes',
        text: 'Carpet in manufactured and mobile homes is cleaned with controlled moisture to protect more sensitive subfloors.',
      },
      {
        title: 'Embedded Pet Hair Removal',
        text: 'Hair woven deep into the pile is loosened and vacuumed out before cleaning, taking dander with it.',
      },
      {
        title: 'Protein and Dye Stain Treatment',
        text: 'Blood, makeup, and other tough stains get the specific pre-treatment each one needs, rather than a single all-purpose cleaner.',
      },
      {
        title: 'Vacant Home Refresh',
        text: 'Stale odors and settled dust in homes that have been empty for months are rinsed out, ready for a sale, new tenants, or family.',
      },
      {
        title: '7-Day Re-Treat Guarantee',
        text: 'If a treated spot reappears within 7 days, we return to re-treat it free, as explained in our',
        linkText: '7-day satisfaction guarantee',
        linkHref: 'https://iqoracleaningservices.com/satisfaction-guarantee/',
        linkSuffix: '.',
      },
    ],
    processHeading: 'How We Clean Carpet in Pomona Homes',
    process: [
      {
        title: 'Inspection and Planning',
        text: 'We check the carpet, the type of home, and any antiques or fragile pieces, then plan the cleaning order and moisture level.',
      },
      {
        title: 'Hair Removal and Pre-Treatment',
        text: 'Embedded hair and dry soil are vacuumed out, then stains are pre-treated with products matched to blood, dyes, oils, or pet residue.',
      },
      {
        title: 'Hot Water Extraction',
        text: 'The carpet is rinsed and extracted with controlled moisture, lifting soil and odor without over-wetting the floor below.',
      },
      {
        title: 'Grooming and Drying',
        text: 'We groom the pile and recommend AC and fans during Pomona’s hot months so the carpet dries evenly and quickly.',
      },
    ],
    pricingHeading: 'Carpet Cleaning Prices in Pomona',
    pricingIntro:
      'A three-bedroom Phillips Ranch home with a living room and family room comes to $200, and adding a hallway and staircase brings it to 295–305. Apartments and smaller homes with up to three rooms cost $120. Rates for upholstery, rugs, and every other service are on the full ',
    pricingLinkText: 'IQORA cleaning price list',
    pricingLinkHref: 'https://iqoracleaningservices.com/cleaning-services-pricing/',
    pricingOutro: '.',
    pricingChecklist: [
      'Price confirmed before work starts',
      'No travel fees, same price as LA',
      'Clear arrival window',
    ],
    pricingRows: CARPET_CLEANING_PAGE.pricingRows,
    areasHeading: 'Carpet Cleaning Near Pomona',
    areasDescription:
      'Within Pomona, we clean homes in Lincoln Park, Phillips Ranch, Ganesha Hills, Westmont, Downtown and the Arts Colony, and around Cal Poly Pomona. We also serve 19 nearby cities at the same prices, with no travel fees.',
    cityOrder: CARPET_CLEANING_PAGE.cityOrder.filter((slug) => slug !== 'pomona'),
    faqHeading: 'Pomona Carpet Cleaning FAQs',
    faqs: [
      {
        q: 'Which Pomona neighborhoods do you serve?',
        a: 'We clean carpet throughout Pomona, including Lincoln Park, Phillips Ranch, Ganesha Hills, Westmont, Downtown and the Arts Colony, and the neighborhoods around Cal Poly Pomona. If you’re not sure whether we cover your street, send us your address.',
      },
      {
        q: 'Is Pomona too far for same-day carpet cleaning?',
        a: 'Pomona is at the eastern edge of our Los Angeles County service area, so most visits are scheduled a day or two ahead with a clear arrival window. Same-day appointments are sometimes possible early in the day, and there are never any travel fees.',
      },
      {
        q: 'How much does carpet cleaning cost for a Phillips Ranch home?',
        a: 'A three-bedroom Phillips Ranch home with a living room and family room comes to five rooms at $40 each, or $200. Adding a hallway at $30 to $40 and a 13-step staircase at $65 brings it to $295 to $305. We confirm the total before starting.',
      },
      {
        q: 'Can you clean marks left by an old rubber rug pad?',
        a: 'Sometimes. Some rubber and latex rug pads break down over time and leave yellow or sticky marks on the carpet underneath. Cleaning removes the sticky residue and often lightens the marks, but stains where the rubber reacted with the fibers may not fully disappear.',
      },
      {
        q: 'Can you remove makeup or hair dye stains from carpet?',
        a: 'Makeup like foundation and lipstick usually lifts well with an oil-breaking pre-treatment. Hair dye is much harder, since it’s designed to permanently color fibers, so it often lightens without coming out fully. Blot spills fast and avoid rubbing them in.',
      },
      {
        q: 'Do you clean carpet in manufactured and mobile homes?',
        a: 'Yes. Carpet in manufactured and mobile homes is cleaned the same way, by room, with extra care to control moisture, since subfloors in these homes can be more sensitive to water. Our portable equipment fits easily through standard and narrow doorways.',
      },
      {
        q: 'Can you freshen carpet in a home that’s been empty for months?',
        a: 'Yes. Homes left closed up for months, often during an estate settlement, a home sale, or a long vacancy, build up a stale smell and settled dust in the carpet. Cleaning removes that buildup, and airing out the home afterward helps it smell fresh again quickly.',
      },
      {
        q: 'Can you remove blood stains from carpet?',
        a: 'Often, yes. Blot fresh blood with cold water, never hot, since heat sets the protein. Enzyme pre-treatment breaks down blood before extraction, and fresh stains usually come out well. Older or large dried blood stains may lighten without disappearing fully.',
      },
      {
        q: 'Can carpet cleaning remove pet hair embedded in the carpet?',
        a: 'Most of it. Shedding dogs and cats leave hair woven deep into the pile that regular vacuums struggle to lift. We loosen and vacuum out embedded hair before cleaning, and extraction removes much of what’s left, along with the dander that comes with it.',
      },
      {
        q: 'Can you clean carpet in Lincoln Park homes without moving antiques?',
        a: 'Yes. We clean around heavy or fragile antiques rather than moving them, and protect their legs and bases from moisture. Let us know about valuable pieces when you book, and we’ll plan the cleaning around them so nothing is bumped, shifted, or left damp.',
      },
    ],
    ctaTitle: 'Book Carpet Cleaning in Pomona Today',
    ctaIntro:
      'Tell us your neighborhood, the type of home, and how many rooms need cleaning, and we’ll confirm your exact price and arrival window before any work begins. You can also reach us directly through',
    ctaLinkText: 'IQORA’s phone, WhatsApp, and email contact options',
    ctaLinkHref: '/contact-us/',
    ctaOutro: '.',
    ctaButton: 'Get My Free Quote',
    ctaTrustBadges: [
      'No travel fees',
      'Price confirmed upfront',
      '7-day re-treat guarantee',
    ],
  },
  'thousand-oaks': {
    title: 'Carpet Cleaning Services in Thousand Oaks | IQORA Cleaning',
    description:
      'Carpet cleaning in Thousand Oaks from $40 per room, for Newbury Park, Westlake, and Dos Vientos homes. Pet enzyme treatment, no travel fees, upfront pricing.',
    heroBadge: 'Conejo Valley homes',
    breadcrumbServiceLabel: 'Carpet Cleaning',
    trustStrip: [
      'Large homes & ADUs',
      'No travel fees',
      'Pet urine enzyme treatment',
      '7-day re-treat guarantee',
    ],
    introBadge: 'Thousand Oaks carpet cleaning',
    introHeading: 'Carpet Cleaning Services in Thousand Oaks',
    intro:
      'Thousand Oaks lives close to the outdoors, and that shows up on its carpet. Homes in Newbury Park, Dos Vientos, and Lynn Ranch sit next to open space and trails, so dogs come home with foxtails and burrs in their coats, and the oak trees the city is named for drop leaves and acorns that leave tea-colored stains when tracked inside. Many homes in Lang Ranch and North Ranch are large, with lofts, game rooms, home gyms, and guest houses that all add up to a lot of carpet.',
    introSecondarySegments: [
      { text: 'IQORA cleans carpet across Thousand Oaks with professional ' },
      {
        linkText: 'carpet cleaning with hot water extraction',
        href: 'https://iqoracleaningservices.com/carpet-cleaning-services/',
      },
      {
        textAfter:
          ', starting with careful vacuuming to pull out trail debris and dedicated pre-treatment for tannin stains from oak leaves. Pet urine gets an enzyme treatment that breaks down the odor at its source. Thousand Oaks is at the western edge of our service area, but there are no travel fees, so you pay $40 per room like every other city.',
      },
    ],
    ownerNote:
      'Owner Gurbaj Singh has spent 5 years cleaning carpet in Southern California homes, including large family homes where the main house, guest house, and gym all need attention in one visit.',
    priceSummary: '$40 per room',
    imageAlt: 'Carpet cleaning in a Thousand Oaks family home by IQORA Cleaning Services',
    benefitsHeading: 'What’s Included in Every Thousand Oaks Carpet Cleaning',
    benefits: [
      {
        title: 'Trail Debris Removal',
        text: 'Foxtails, burrs, and trail dust are carefully vacuumed out before cleaning, since foxtails can harm pets that step on them later.',
      },
      {
        title: 'Oak Tannin Stain Treatment',
        text: 'Tea-colored stains from wet oak leaves and acorns get a dedicated tannin pre-treatment rather than a standard cleaner.',
      },
      {
        title: 'Furniture and Equipment Dents',
        text: 'Crushed carpet under heavy furniture and gym equipment is lifted with moisture and grooming during cleaning.',
      },
      {
        title: 'Senior Pet Support',
        text: 'Repeated accidents from older pets get enzyme treatment for $36 per room, with optional protector to make future spills easier to blot.',
      },
      {
        title: 'Main House and ADU in One Visit',
        text: 'Guest houses and ADUs on the same property are cleaned in the same visit, priced together by room with the main home.',
      },
      {
        title: '7-Day Re-Treat Guarantee',
        text: 'If a treated spot reappears within 7 days, we come back to re-treat it free.',
      },
    ],
    processHeading: 'How We Clean Carpet in Thousand Oaks Homes',
    process: [
      {
        title: 'Walkthrough of Every Building',
        text: 'We walk the main house and any guest house or ADU, confirming rooms, stairs, pet areas, and tannin stains near entryways.',
      },
      {
        title: 'Careful Vacuuming and Pre-Treatment',
        text: 'Trail debris and dry soil are vacuumed out first, then tannin, pet, and traffic lane stains are pre-treated.',
      },
      {
        title: 'Hot Water Extraction',
        text: 'Each room is rinsed and extracted, lifting embedded soil, flea debris, and odor down to the carpet backing.',
      },
      {
        title: 'Grooming and Drying',
        text: 'We groom the pile to lift dents and help it dry evenly, then let you know when pets and furniture can return to each room.',
      },
    ],
    pricingHeading: 'Carpet Cleaning Prices in Thousand Oaks',
    pricingIntro:
      'A five-bedroom Lang Ranch home with a family room and loft comes to $280, and adding a hallway and 13-step staircase brings it to 375–385. Guest houses and ADUs are added room by room. For homes with pets or light carpet, ',
    pricingLinkText: 'Scotchgard protection',
    pricingLinkHref: 'https://iqoracleaningservices.com/scotchgard-protection-services/',
    pricingOutro: ' can be added to carpet, sofas, and rugs in the same visit.',
    pricingChecklist: [
      'Price confirmed before work starts',
      'No travel fees, same price as LA',
      'Clear arrival window',
    ],
    pricingRows: CARPET_CLEANING_PAGE.pricingRows,
    areasHeading: 'Carpet Cleaning Near Thousand Oaks',
    areasDescription:
      'Within Thousand Oaks, we clean homes in Newbury Park, Westlake, North Ranch, Dos Vientos, Lynn Ranch, Lang Ranch, Wildwood, and Conejo Oaks. We also serve 19 cities across Los Angeles County, Orange County, and the Inland Empire at the same prices, with no travel fees.',
    cityOrder: CARPET_CLEANING_PAGE.cityOrder.filter((slug) => slug !== 'thousand-oaks'),
    faqHeading: 'Thousand Oaks Carpet Cleaning FAQs',
    faqs: [
      {
        q: 'Which Thousand Oaks neighborhoods do you serve?',
        a: 'We clean carpet throughout Thousand Oaks, including Newbury Park, Westlake, North Ranch, Dos Vientos, Lynn Ranch, Lang Ranch, Wildwood, and Conejo Oaks. If you’re not sure whether we cover your street, send us your address and we’ll confirm.',
      },
      {
        q: 'When can you come to Thousand Oaks?',
        a: 'Thousand Oaks is at the western edge of our service area, so visits are scheduled ahead on weekdays with a clear arrival window. Booking a few days in advance gives you the widest choice of times, and there are no travel fees for the longer drive.',
      },
      {
        q: 'How much does carpet cleaning cost for a large Lang Ranch home?',
        a: 'A five-bedroom Lang Ranch home with a family room and loft comes to seven rooms at $40 each, or $280. Adding a hallway at $30 to $40 and a 13-step staircase at $65 brings it to $375 to $385. We confirm the exact price with you before starting.',
      },
      {
        q: 'Can you remove brown stains from oak leaves tracked inside?',
        a: 'Usually, yes. Wet oak leaves and acorns release tannins, natural plant dyes that leave tea-colored stains on carpet near entryways. Tannin stains need a dedicated pre-treatment rather than a standard cleaner. Fresh marks lift well, while older ones may only lighten.',
      },
      {
        q: 'Can carpet cleaning remove dents from furniture or gym equipment?',
        a: 'Often, yes. Heavy furniture and exercise equipment crush the pile into dents. Moisture and grooming during cleaning help the fibers lift back up, and most dents improve noticeably. Dents left for years under very heavy pieces may not fully recover.',
      },
      {
        q: 'Does carpet cleaning get rid of fleas?',
        a: 'It helps. Hot water extraction removes many flea eggs, larvae, and the debris they feed on from deep in the carpet. It won’t stop an infestation on its own, though. Treat pets through your vet and use pest control if needed, then clean the carpet to remove what’s left.',
      },
      {
        q: 'Can you remove foxtails and burrs from carpet?',
        a: 'Yes. Dogs coming back from trail walks often bring in foxtails and burrs that work deep into the pile, where they’re hard to spot. We vacuum carefully before cleaning to pull them out, since foxtails can be dangerous to pets that step on or sniff them later.',
      },
      {
        q: 'Can you clean carpet in a guest house or ADU in the same visit?',
        a: 'Yes. Carpet in a guest house, granny flat, or ADU on the same property can be cleaned in the same visit. Those rooms are priced by room together with the main house, so the $120 minimum is usually already covered by the time we reach the second building.',
      },
      {
        q: 'Can you help with carpet in a home with an older pet that has accidents?',
        a: 'Yes. Older pets often have repeated accidents in the same areas. Enzyme treatment breaks down the urine at its source, and carpet protector helps future accidents blot up before they soak in. Many owners of senior pets schedule cleanings more often.',
      },
      {
        q: 'Can you remove permanent marker from carpet?',
        a: 'Sometimes. Permanent marker is designed to stain, so it often lightens a lot without disappearing fully. Don’t scrub it, since that spreads the ink. Specialized spotters break down the ink before cleaning, and fresh marks give the best chance of a good result.',
      },
    ],
    ctaTitle: 'Book Carpet Cleaning in Thousand Oaks Today',
    ctaIntro:
      'Tell us how many rooms, stairs, and buildings need cleaning, and we’ll confirm your exact price and arrival window before any work begins. You can also reach us directly through',
    ctaLinkText: 'IQORA’s phone, WhatsApp, and email contact options',
    ctaLinkHref: '/contact-us/',
    ctaOutro: '.',
    ctaButton: 'Get My Free Quote',
    ctaTrustBadges: [
      'No travel fees',
      'Price confirmed upfront',
      '7-day re-treat guarantee',
    ],
  },
  glendale: {
    title: 'Carpet Cleaning Services in Glendale, CA | IQORA Cleaning',
    description:
      'Carpet cleaning in Glendale from $40 per room, for downtown apartments, Rossmoyne homes, and foothill neighborhoods. Same-day appointments and no hidden fees.',
    heroBadge: 'A short drive from our base',
    breadcrumbServiceLabel: 'Carpet Cleaning',
    trustStrip: [
      'Apartments & high-rises',
      'Same-day appointments',
      '6–12 hr typical drying',
      '7-day re-treat guarantee',
    ],
    introBadge: 'Glendale carpet cleaning',
    introHeading: 'Carpet Cleaning Services in Glendale',
    intro:
      'Glendale is two very different cities when it comes to carpet. Downtown, around the Americana at Brand and Brand Boulevard, newer apartment towers have carpeted bedrooms that change hands every time a lease ends. Up in the hills, in Rossmoyne, Verdugo Woodlands, and Chevy Chase Canyon, older Spanish Revival and Tudor-style homes often have carpet laid over original hardwood, plus pollen and dust drifting down from the Verdugo Mountains and the San Rafael Hills.',
    introSecondarySegments: [
      { text: 'Both need a different kind of care. Apartment carpet needs fast, reliable cleaning that fits building rules and move-out deadlines. Carpet over hardwood needs controlled moisture so water never reaches the wood underneath. IQORA handles both with professional ' },
      {
        linkText: 'carpet cleaning using hot water extraction',
        href: 'https://iqoracleaningservices.com/carpet-cleaning-services/',
      },
      {
        textAfter:
          ', at the same $40 per room we charge everywhere, with no travel fees.',
      },
    ],
    ownerNote:
      'Owner Gurbaj Singh has spent 5 years cleaning carpet in homes like Glendale’s, from downtown high-rise units to foothill homes where the original oak floors sit just under the carpet.',
    priceSummary: '$40 per room',
    imageAlt: 'Carpet cleaning in a Glendale apartment by IQORA Cleaning Services',
    benefitsBadge: 'What you get',
    benefitsHeading: 'What’s Included in Every Glendale Carpet Cleaning',
    benefits: [
      {
        title: 'Controlled-Moisture Extraction',
        text: 'Strong suction and careful moisture control keep water in the carpet, which matters most when there’s original hardwood underneath.',
      },
      {
        title: 'Equipment Built for Apartments',
        text: 'Portable machines fit standard elevators and narrow hallways, so high-rise and upper-floor units are as easy to clean as houses.',
      },
      {
        title: 'Move-Out Focus',
        text: 'Traffic lanes, doorways, and spots that landlords check first get extra pre-treatment before extraction.',
      },
      {
        title: 'Pollen and Allergen Removal',
        text: 'Foothill homes get the pollen and fine dust from the hillsides rinsed out of the fibers and backing, not just the surface.',
      },
      {
        title: 'Pet Urine Enzyme Treatment',
        text: 'Urine areas get an enzyme treatment for $36 per room that breaks down the source of the odor before extraction.',
      },
      {
        title: '7-Day Re-Treat Guarantee',
        text: 'If a treated spot reappears within 7 days, we return to re-treat it at no charge.',
      },
    ],
    processBadge: 'Our process',
    processHeading: 'How We Clean Carpet in Glendale Homes',
    process: [
      {
        title: 'Building Access and Setup',
        text: 'We check in with your building’s rules, reserve elevators where needed, and protect walls and corners along the route to your unit.',
      },
      {
        title: 'Inspection and Pre-Treatment',
        text: 'We check the carpet and what’s beneath it, then pre-treat stains, doorways, and traffic lanes so soil loosens before cleaning.',
      },
      {
        title: 'Hot Water Extraction',
        text: 'The carpet is rinsed and extracted with controlled moisture, removing embedded soil without soaking the padding or the floor below.',
      },
      {
        title: 'Grooming and Walkthrough',
        text: 'We groom the pile, walk through the results with you, and explain how to speed drying so the unit is ready for move-out or guests.',
      },
    ],
    pricingBadge: 'Transparent pricing',
    pricingHeading: 'Carpet Cleaning Prices in Glendale',
    pricingIntro:
      'A one- or two-bedroom Glendale apartment with a living room costs $120, since our minimum covers up to three rooms, and a hallway adds $30 to $40. Larger homes are $40 for each additional room. Sofas, rugs, and every other item have their own rates on the complete ',
    pricingLinkText: 'IQORA cleaning price list',
    pricingLinkHref: 'https://iqoracleaningservices.com/cleaning-services-pricing/',
    pricingOutro: '.',
    pricingChecklist: [
      'Price confirmed before work starts',
      'No hidden fees or travel fees',
      'Same-day appointments often available',
    ],
    pricingRows: CARPET_CLEANING_PAGE.pricingRows,
    areasBadge: 'Service areas',
    areasHeading: 'Carpet Cleaning Near Glendale',
    areasDescription:
      'Within Glendale, we clean homes Downtown and in Adams Hill, Rossmoyne, Verdugo Woodlands, Montrose, Sparr Heights, Kenneth Village, and Glenoaks Canyon. We also serve 19 nearby cities at the same prices, with no travel fees.',
    cityOrder: CARPET_CLEANING_PAGE.cityOrder.filter((slug) => slug !== 'glendale'),
    faqBadge: 'Common questions',
    faqHeading: 'Glendale Carpet Cleaning FAQs',
    faqs: [
      {
        q: 'Which Glendale neighborhoods do you serve?',
        a: 'We clean carpet throughout Glendale, including Downtown, Adams Hill, Rossmoyne, Verdugo Woodlands, Montrose, Sparr Heights, Kenneth Village, Glenoaks Canyon, and Chevy Chase Canyon. If you’re not sure whether we cover your street, just send us your address.',
      },
      {
        q: 'Can you come the same day in Glendale?',
        a: 'Often, yes. Glendale is only a short drive from our base in North Hollywood, so same-day carpet cleaning is usually possible when you reach us early in the day. Later requests are typically scheduled for the next day, depending on that day’s bookings.',
      },
      {
        q: 'How much does carpet cleaning cost for a Glendale apartment?',
        a: 'A one-bedroom Glendale apartment with a bedroom and living room costs $120, since our minimum covers up to three rooms. A two-bedroom unit with a living room is also $120. Adding a hallway is $30 to $40, and every total is confirmed before we start.',
      },
      {
        q: 'Can you clean carpet that’s laid over original hardwood floors?',
        a: 'Yes. Many older Glendale homes have carpet installed over original hardwood. We control the moisture and extract thoroughly, so water stays in the carpet and doesn’t soak through to the wood below. Most carpet over hardwood dries within the normal 6 to 12 hours.',
      },
      {
        q: 'Do you clean carpet in Downtown Glendale high-rise apartments?',
        a: 'Yes. Our portable equipment fits in standard elevators, so high-rise units are easy to reach. Many Downtown Glendale buildings require service bookings, elevator reservations, or loading dock access, so check with building management and share the details when you book.',
      },
      {
        q: 'Can you work within my Glendale building’s quiet hours?',
        a: 'Yes. Many Glendale apartment buildings limit when contractors can work or make noise. Extraction equipment does make some noise, so tell us your building’s allowed hours when you book and we’ll schedule the cleaning to finish well within them.',
      },
      {
        q: 'Do you clean carpet in Montrose and Sparr Heights foothill homes?',
        a: 'Yes. Homes near the Verdugo Mountains and the San Rafael Hills deal with more pollen, dust, and debris blowing in from the hillsides, especially in spring and during windy weather. Deep cleaning removes that buildup from the carpet fibers and backing.',
      },
      {
        q: 'Can carpet cleaning remove cooking odors in open-plan apartments?',
        a: 'It helps a lot. In open-plan Glendale apartments, carpet near the kitchen absorbs grease and cooking smells over time. Hot water extraction rinses out much of that residue. Odors that also live in curtains and sofas may need those cleaned at the same visit.',
      },
      {
        q: 'Who pays for carpet cleaning when a Glendale tenant moves out?',
        a: 'It depends on the lease. California law lets landlords charge for cleaning a unit back to its move-in condition, but not for normal wear and tear. Either the tenant or landlord can book us, as long as the person paying approves the price before we begin.',
      },
      {
        q: 'How do you protect walls and stairwells in multi-story buildings?',
        a: 'We route hoses and cords carefully along hallways and stairwells, use corner guards where hoses turn so walls and door frames aren’t scuffed, and keep walkways clear for neighbors. Tell us about narrow stairs or tight hallways so we can plan the setup.',
      },
    ],
    ctaTitle: 'Book Carpet Cleaning in Glendale Today',
    ctaIntro:
      'Tell us your neighborhood or building and how many rooms need cleaning, and we’ll confirm your exact price before any work begins. You can also reach us directly through',
    ctaLinkText: 'IQORA’s phone, WhatsApp, and email contact options',
    ctaLinkHref: '/contact-us/',
    ctaOutro: '.',
    ctaButton: 'Get My Free Quote',
    ctaTrustBadges: [
      'Same-day appointments',
      'No travel fees',
      '7-day re-treat guarantee',
    ],
  },
  pasadena: {
    title: 'Carpet Cleaning Services in Pasadena, CA | IQORA Cleaning',
    description:
      'Carpet cleaning in Pasadena from $40 per room, for Craftsman bungalows, Old Pasadena lofts, and family homes. Pet enzyme treatment and same-day appointments',
    heroBadge: 'Historic homes welcome',
    breadcrumbServiceLabel: 'Carpet Cleaning',
    trustStrip: [
      'Care for historic homes',
      'Same-day appointments',
      '6–12 hr typical drying',
      '7-day re-treat guarantee',
    ],
    introBadge: 'Pasadena carpet cleaning',
    introHeading: 'Carpet Cleaning Services in Pasadena',
    intro:
      'Pasadena’s homes tend to mix old and new. In Bungalow Heaven and Madison Heights, many Craftsman homes have original hardwood in the main rooms, area rugs in the living room, and carpet only in the bedrooms and on the stairs. Family homes in Hastings Ranch and Linda Vista are more often carpeted throughout, while lofts in Old Pasadena and apartments near Caltech and Pasadena City College turn over with every lease.',
    introSecondarySegments: [
      { text: 'Older homes also come with original baseboards, built-ins, and door frames that need protecting while we work, so we route hoses carefully and use corner guards wherever they turn. The carpet itself gets professional ' },
      {
        linkText: 'hot water extraction cleaning',
        href: 'https://iqoracleaningservices.com/carpet-cleaning-services/',
      },
      {
        textAfter:
          ', with enzyme treatment for pet urine, at the same $40 per room we charge across all 20 cities, with no travel fees.',
      },
    ],
    ownerNote:
      'Owner Gurbaj Singh has spent 5 years cleaning carpet in homes like Pasadena’s, from hundred-year-old Craftsman bungalows to newer family homes in the foothills.',
    priceSummary: '$40 per room',
    imageAlt: 'Carpet cleaning in a Pasadena Craftsman home by IQORA Cleaning Services',
    benefitsBadge: 'What you get',
    benefitsHeading: 'What’s Included in Every Pasadena Carpet Cleaning',
    benefits: [
      {
        title: 'Protection for Historic Woodwork',
        text: 'Corner guards and careful hose routing protect original baseboards, door frames, and built-in cabinets throughout the cleaning.',
      },
      {
        title: 'Bedroom and Stair Specialists',
        text: 'In homes where only the bedrooms and stairs are carpeted, every step is cleaned on the tread and riser, at $5 per step.',
      },
      {
        title: 'Rugs Over Hardwood',
        text: 'Area rugs on hardwood floors can be cleaned in the same visit, dropping to just $60 when added to carpet cleaning.',
      },
      {
        title: 'Pet Urine Enzyme Treatment',
        text: 'Urine areas get an enzyme treatment for $36 per room that breaks down the uric acid behind recurring odors.',
      },
      {
        title: 'Low-Residue Products',
        text: 'Eco-friendly products are rinsed out during extraction, so carpet stays soft instead of sticky and doesn’t attract dirt faster.',
      },
      {
        title: '7-Day Re-Treat Guarantee',
        text: 'If a treated spot reappears within 7 days, we come back and re-treat it free.',
      },
    ],
    processBadge: 'Our process',
    processHeading: 'How We Clean Carpet in Pasadena Homes',
    process: [
      {
        title: 'Setup and Protection',
        text: 'We plan a hose route that avoids delicate woodwork, add corner guards where needed, and protect hardwood floors along the path.',
      },
      {
        title: 'Inspection and Pre-Treatment',
        text: 'We check carpet condition, stairs, stains, and pet areas, then pre-treat them so embedded soil starts breaking down.',
      },
      {
        title: 'Hot Water Extraction',
        text: 'Our portable equipment rinses the carpet and extracts the dirt, residue, and moisture, including on every stair.',
      },
      {
        title: 'Grooming and Drying',
        text: 'We groom the pile for even drying and let you know when it’s safe to walk on the stairs and move furniture back.',
      },
    ],
    pricingBadge: 'Transparent pricing',
    pricingHeading: 'Carpet Cleaning Prices in Pasadena',
    pricingIntro:
      'A Craftsman home with two carpeted bedrooms costs $120, our minimum, and adding an 8×10 living room rug at the bundle rate of $60 brings it to $180. A standard 13-step staircase adds $65. For rugs on their own, wool and silk care, and sizes larger than 8×10, our ',
    pricingLinkText: 'area rug cleaning',
    pricingLinkHref: 'https://iqoracleaningservices.com/area-rug-cleaning-services/',
    pricingOutro: ' covers each fiber type and price.',
    pricingChecklist: [
      'Price confirmed before work starts',
      'No hidden fees or travel fees',
      'Same-day appointments often available',
    ],
    pricingRows: CARPET_CLEANING_PAGE.pricingRows,
    areasBadge: 'Service areas',
    areasHeading: 'Carpet Cleaning Near Pasadena',
    areasDescription:
      'Within Pasadena, we clean homes in Bungalow Heaven, Madison Heights, Old Pasadena, Playhouse Village, Linda Vista, San Rafael, Hastings Ranch, and Lower Arroyo. We also serve 19 nearby cities at the same prices, with no travel fees.',
    cityOrder: CARPET_CLEANING_PAGE.cityOrder.filter((slug) => slug !== 'pasadena'),
    faqBadge: 'Common questions',
    faqHeading: 'Pasadena Carpet Cleaning FAQs',
    faqs: [
      {
        q: 'Which Pasadena neighborhoods do you serve?',
        a: 'We clean carpet throughout Pasadena, including Bungalow Heaven, Madison Heights, Old Pasadena, Playhouse Village, Linda Vista, San Rafael, Hastings Ranch, and Lower Arroyo. If you’re not sure whether we cover your street, send us your address.',
      },
      {
        q: 'How far ahead should I book carpet cleaning in Pasadena?',
        a: 'Pasadena is a short drive east of our base, so same-day or next-day appointments are often available. Calling early in the day gives you the best chance of a same-day visit, and the weeks before major holidays fill up faster, so book those a little earlier.',
      },
      {
        q: 'How much does carpet cleaning cost for a Pasadena Craftsman home?',
        a: 'Many Craftsman homes have hardwood in the main rooms and carpet only in the bedrooms. Two carpeted bedrooms cost $120, which is our minimum, and an 8x10 area rug over the living room hardwood adds just $60 at the bundle rate, for a total of $180.',
      },
      {
        q: 'Can you clean carpet in historic homes without damaging the woodwork?',
        a: 'Yes. Historic Pasadena homes often have original baseboards, door frames, and built-in cabinets. We route hoses carefully, use corner guards where hoses turn, and keep equipment away from woodwork, so floors, trim, and walls are protected while we work.',
      },
      {
        q: 'Should I clean carpet before hosting Rose Parade or holiday guests?',
        a: 'It’s one of the most popular times to book. Many Pasadena families host guests over New Year’s and the Rose Parade. Book your cleaning at least a few days before guests arrive, so the carpet is fully dry and there’s time to put furniture back in place.',
      },
      {
        q: 'Do you clean carpet in apartments near Caltech and PCC?',
        a: 'Yes. Student and faculty rentals near Caltech and Pasadena City College often need carpet cleaned before a lease ends or a new tenant moves in. A one or two-bedroom apartment usually falls within our $120 minimum, which covers up to three rooms.',
      },
      {
        q: 'Should I clean carpet before or after refinishing hardwood floors?',
        a: 'After. Sanding hardwood creates fine dust that drifts into nearby carpeted rooms and settles into the fibers. Wait until the refinishing is finished and the dust has been cleaned up, then book carpet cleaning so the bedrooms and stairs are cleaned only once.',
      },
      {
        q: 'Can you clean carpet near a fireplace with soot stains?',
        a: 'Light soot and ash marks on carpet near a fireplace usually lift with careful pre-treatment and extraction. Don’t rub soot, since that spreads it deeper into the fibers. Heavy soot from a chimney problem should be fixed at the source before cleaning.',
      },
      {
        q: 'Do you clean carpet in Old Pasadena lofts and condos?',
        a: 'Yes. Old Pasadena buildings often have limited street parking, public parking structures, and shared elevators. Let us know about loading zones, guest parking, or elevator reservations when you book, so we can bring our equipment in without delays.',
      },
      {
        q: 'Should I clean carpet before listing my Pasadena home for sale?',
        a: 'It usually helps. Clean carpet photographs better, smells fresher at open houses, and gives buyers one less thing to question. Schedule the cleaning a few days before listing photos, so the carpet is dry and furniture is back in place for staging.',
      },
    ],
    ctaTitle: 'Book Carpet Cleaning in Pasadena Today',
    ctaIntro:
      'Tell us your neighborhood and which rooms and stairs need cleaning, and we’ll confirm your exact price before any work begins. You can also reach us directly through',
    ctaLinkText: 'IQORA’s phone, WhatsApp, and email contact options',
    ctaLinkHref: '/contact-us/',
    ctaOutro: '.',
    ctaButton: 'Get My Free Quote',
    ctaTrustBadges: [
      'Same-day appointments',
      'No travel fees',
      '7-day re-treat guarantee',
    ],
  },
  'beverly-hills': {
    title: 'Beverly Hills Carpet Cleaning Services | IQORA Cleaning',
    description:
      'Careful carpet cleaning in Beverly Hills from $40 per room, for wool carpet, large homes, and light-colored carpet. Fiber testing first and same-day visits.',
    heroBadge: 'Fiber-tested, finish-safe',
    breadcrumbServiceLabel: 'Carpet Cleaning',
    trustStrip: [
      'Fiber tested first',
      'Wool-safe methods',
      'Same-day appointments',
      '7-day re-treat guarantee',
    ],
    introBadge: 'Beverly Hills carpet cleaning',
    introHeading: 'Carpet Cleaning Services in Beverly Hills',
    intro:
      'Carpet in Beverly Hills homes is often a different material than in a typical apartment. Larger homes in the Flats and Trousdale Estates commonly have wool or natural-fiber wall-to-wall carpet, cream and ivory colors that show every traffic lane, and silk or hand-knotted rugs layered on top. Media rooms, primary suites, and staircases see plenty of use, and the wrong cleaning method on a wool carpet can leave it shrunken, fuzzy, or yellowed.',
    introSecondarySegments: [
      { text: 'That’s why every IQORA cleaning in Beverly Hills starts with a fiber check and a test in a hidden area, before any solution touches the visible carpet. We then use professional ' },
      {
        linkText: 'hot water extraction carpet cleaning',
        href: 'https://iqoracleaningservices.com/carpet-cleaning-services/',
      },
      {
        textAfter:
          ' with temperature and products matched to the fiber, and protect stone, marble, and wood floors along the way. Pricing stays simple: $40 per room, the same as every city we serve.',
      },
    ],
    ownerNote:
      'Owner Gurbaj Singh has spent 5 years cleaning carpet in Southern California homes, from apartments south of Wilshire to large estates with wool carpet throughout.',
    priceSummary: '$40 per room',
    imageAlt: 'Wool carpet cleaning in a Beverly Hills home by IQORA Cleaning Services',
    benefitsHeading: 'What’s Included in Every Beverly Hills Carpet Cleaning',
    benefits: [
      {
        title: 'Fiber Identification and Testing',
        text: 'We identify wool, nylon, or blended fibers and test a hidden area for color bleed before cleaning the visible carpet.',
      },
      {
        title: 'Wool-Safe Cleaning',
        text: 'Wool and natural fibers get lower heat and pH-balanced products, which protects their texture, color, and shape.',
      },
      {
        title: 'Finish Protection',
        text: 'Corner guards and padding protect marble, stone, and wood floors, along with walls and door frames, throughout the cleaning.',
      },
      {
        title: 'Light Carpet Care',
        text: 'Cream and white carpet gets careful pre-treatment and thorough rinsing, so no residue is left behind to attract dirt or yellow over time.',
      },
      {
        title: 'Rug Care in the Same Visit',
        text: 'Silk and fine rugs layered over carpet are cleaned separately with silk-safe products, using the rug specialists’ approach from our',
        linkText: 'area rug cleaning service',
        linkHref: 'https://iqoracleaningservices.com/area-rug-cleaning-services/',
        linkSuffix: '.',
      },
      {
        title: '7-Day Re-Treat Guarantee',
        text: 'If a treated spot reappears within 7 days, we come back to re-treat it free.',
      },
    ],
    processHeading: 'How We Clean Carpet in Beverly Hills Homes',
    process: [
      {
        title: 'Walkthrough and Fiber Testing',
        text: 'We walk the home with you or your house manager, identify the carpet fiber, and test cleaning products in a hidden area.',
      },
      {
        title: 'Protection and Pre-Treatment',
        text: 'Floors and finishes along the hose route are protected, then traffic lanes, spills, and spots are pre-treated with fiber-safe products.',
      },
      {
        title: 'Fiber-Matched Extraction',
        text: 'Each room is cleaned with temperature and moisture matched to the fiber, lifting soil without stressing wool or natural carpet.',
      },
      {
        title: 'Grooming and Final Check',
        text: 'We groom the pile so it dries evenly, check every room with you, and explain drying times for each area of the home.',
      },
    ],
    pricingHeading: 'Carpet Cleaning Prices in Beverly Hills',
    pricingIntro:
      'Carpet cleaning is $40 per room in Beverly Hills, the same as every city we serve. A larger home with eight carpeted rooms comes to $320 before hallways and stairs, and apartments south of Wilshire usually fall within the $120 minimum. Every other service is listed on the complete ',
    pricingLinkText: 'IQORA cleaning price list',
    pricingLinkHref: 'https://iqoracleaningservices.com/cleaning-services-pricing/',
    pricingOutro: '.',
    pricingChecklist: [
      'Price confirmed before work starts',
      'No hidden fees or travel fees',
      'Same-day appointments often available',
    ],
    pricingRows: CARPET_CLEANING_PAGE.pricingRows,
    areasHeading: 'Carpet Cleaning Near Beverly Hills',
    areasDescription:
      'Within Beverly Hills, we clean homes in the Flats, Trousdale Estates, the Beverly Hills Post Office area, South of Wilshire, and around Roxbury Park. We also serve 19 nearby cities at the same prices, with no travel fees.',
    cityOrder: CARPET_CLEANING_PAGE.cityOrder.filter((slug) => slug !== 'beverly-hills'),
    faqHeading: 'Beverly Hills Carpet Cleaning FAQs',
    faqs: [
      {
        q: 'Which Beverly Hills neighborhoods do you serve?',
        a: 'We clean carpet throughout Beverly Hills, including the Flats, Trousdale Estates, the Beverly Hills Post Office area, South of Wilshire, and the neighborhoods around Roxbury Park. If you’re not sure whether we cover your street, send us your address.',
      },
      {
        q: 'Do you test carpet before cleaning it?',
        a: 'Yes. Before cleaning, we identify the fiber and test a hidden area, such as inside a closet, for color bleed and how the fiber reacts. Wool and natural-fiber carpets common in Beverly Hills homes need lower heat and gentler products, and testing confirms that first.',
      },
      {
        q: 'Can you clean a large home with many rooms in one visit?',
        a: 'Yes. Larger homes are cleaned in a single visit, with an early start for homes with many rooms. Pricing stays simple at $40 per room, so an eight-room home costs $320 before hallways and stairs. We confirm the total and timing with you before we begin.',
      },
      {
        q: 'Can my house manager or housekeeper coordinate the cleaning?',
        a: 'Yes. Many Beverly Hills homes have a house manager or housekeeper who handles scheduling and access. They can book, let us in, and point out problem areas. We just need the person paying to approve the confirmed price before we start the cleaning.',
      },
      {
        q: 'Can you clean carpet and silk rugs in the same visit?',
        a: 'Yes. Rugs placed on carpet are moved and cleaned separately, since silk needs low moisture and silk-safe products. Silk and fine rugs are $5.85 per square foot, and standard wool or synthetic rugs drop to $60 when added to carpet cleaning in the same visit.',
      },
      {
        q: 'Can you clean white or cream carpet?',
        a: 'Yes. Light carpet shows traffic lanes, spills, and pet accidents faster than darker colors, so it gets careful pre-treatment and thorough rinsing to avoid leaving residue that could yellow. Carpet protector is especially worth adding to keep light carpet bright.',
      },
      {
        q: 'Do you clean carpet in home theaters and media rooms?',
        a: 'Yes. Media rooms often have wall-to-wall carpet that collects popcorn, drink spills, and dust in a room that’s kept dark, so stains go unnoticed for a long time. We pre-treat spills around seating areas and clean the full room, including the aisles and steps.',
      },
      {
        q: 'Can you clean carpet after hosting a party?',
        a: 'Yes, and sooner is better. Red wine, cocktails, and food spills set into fibers over time, so blot what you can right away without rubbing, and book a cleaning within a day or two. Same-day appointments are often available if you reach us early.',
      },
      {
        q: 'Do you clean carpet in Beverly Hills apartments south of Wilshire?',
        a: 'Yes. South of Wilshire, many Beverly Hills residents live in apartments and condos, and renters often need carpet cleaned before moving out. A one or two-bedroom unit usually falls within our $120 minimum, which covers up to three rooms.',
      },
      {
        q: 'How do you protect floors and finishes inside the home?',
        a: 'We plan a hose route that avoids delicate surfaces, use corner guards where hoses turn, and place protective padding under equipment on hard floors. Stone, wood, and marble entryways are kept clear of drips, and we walk the route with you before starting.',
      },
    ],
    ctaTitle: 'Book Carpet Cleaning in Beverly Hills Today',
    ctaIntro:
      'Tell us how many rooms need cleaning and what type of carpet you have, and we’ll confirm your exact price before any work begins. You can also reach us directly through',
    ctaLinkText: 'IQORA’s phone, WhatsApp, and email contact options',
    ctaLinkHref: '/contact-us/',
    ctaOutro: '.',
    ctaButton: 'Get My Free Quote',
    ctaTrustBadges: [
      'Fiber tested first',
      'No travel fees',
      '7-day re-treat guarantee',
    ],
  },
  'santa-monica': {
    title: 'Carpet Cleaning Services in Santa Monica | IQORA Cleaning',
    description:
      'Carpet cleaning in Santa Monica from $40 per room. Beach sand removal, pet enzyme treatment, and fast drying tips for coastal homes. Same-day appointments.',
    heroBadge: 'Coastal homes',
    breadcrumbServiceLabel: 'Carpet Cleaning',
    trustStrip: [
      'Sand & salt-air soil removal',
      'Same-day appointments',
      'Pet urine enzyme treatment',
      '7-day re-treat guarantee',
    ],
    introBadge: 'Santa Monica carpet cleaning',
    introHeading: 'Carpet Cleaning Services in Santa Monica',
    intro:
      'Living near the beach is hard on carpet in ways most people don’t notice until it shows. Sand comes in on shoes, bikes, strollers, and sandy dogs, then sinks to the front edge of every stair and the carpet near every entryway. Damp marine air keeps carpet slightly humid much of the year, so spills and pet odors linger longer, and many Santa Monica renters live with the same carpet for years in rent-controlled apartments.',
    introSecondarySegments: [
      { text: 'IQORA cleans carpet across Santa Monica, from cottages in Ocean Park and condos in Mid-City to larger homes north of Montana. Every cleaning starts with thorough dry vacuuming to pull sand out before anything gets wet, then professional ' },
      {
        linkText: 'carpet cleaning with hot water extraction',
        href: 'https://iqoracleaningservices.com/carpet-cleaning-services/',
      },
      {
        textAfter:
          ' lifts the salt-air grime and odors left behind. Santa Monica pays the same $40 per room as every city we serve, with no travel fees.',
      },
    ],
    ownerNote:
      'Owner Gurbaj Singh has spent 5 years cleaning carpet in Southern California homes, including beach-area apartments where the sand never quite stops coming in.',
    priceSummary: '$40 per room',
    imageAlt: 'Carpet cleaning in a Santa Monica condo by IQORA Cleaning Services',
    benefitsHeading: 'What’s Included in Every Santa Monica Carpet Cleaning',
    benefits: [
      {
        title: 'Sand Removal First',
        text: 'Strong dry vacuuming pulls sand from entryways and stair edges before cleaning, so it isn’t turned into gritty mud inside the fibers.',
      },
      {
        title: 'Salt-Air Grime and Odor Removal',
        text: 'Hot water extraction rinses out the soil and odors that build up faster in carpet kept slightly damp by coastal air.',
      },
      {
        title: 'Pet Urine Enzyme Treatment',
        text: 'Urine spots get an enzyme treatment for $36 per room, and beach dogs’ wet-coat odor is rinsed out along with the soil.',
      },
      {
        title: 'Tire and Track Marks',
        text: 'Rubber and road grime from bikes, strollers, and scooters is pre-treated so it lifts during extraction.',
      },
      {
        title: 'Coastal Drying Guidance',
        text: 'We explain how to dry carpet on foggy days versus sunny ones, so it dries fully and stays fresh.',
      },
      {
        title: '7-Day Re-Treat Guarantee',
        text: 'If a treated spot reappears within 7 days, we come back to re-treat it free.',
      },
    ],
    processHeading: 'How We Clean Carpet in Santa Monica Homes',
    process: [
      {
        title: 'Inspection',
        text: 'We check the carpet, stairs, entryways, and pet areas, looking for sand buildup, tire marks, and spots that need extra attention.',
      },
      {
        title: 'Deep Dry Vacuuming and Pre-Treatment',
        text: 'Sand and loose grit are vacuumed out with strong suction, then traffic lanes, marks, and pet spots are pre-treated.',
      },
      {
        title: 'Hot Water Extraction',
        text: 'Each room and stair is rinsed and extracted, removing embedded soil, salt-air residue, and odors down to the backing.',
      },
      {
        title: 'Grooming and Drying Plan',
        text: 'We groom the pile and recommend fans, AC, or a dehumidifier on foggy days, since open windows can slow drying near the coast.',
      },
    ],
    pricingHeading: 'Carpet Cleaning Prices in Santa Monica',
    pricingIntro:
      'A two-bedroom Santa Monica condo with a living room costs $120, our minimum, and adding the hallway brings it to 150–160. Two-story townhomes add $5 per step. Many beach-area homes add carpet protector at $27 per room, which helps sand release more easily, and ',
    pricingLinkText: 'Scotchgard protection',
    pricingLinkHref: 'https://iqoracleaningservices.com/scotchgard-protection-services/',
    pricingOutro: ' can also be applied to sofas and rugs in the same visit.',
    pricingChecklist: [
      'Price confirmed before work starts',
      'No hidden fees or travel fees',
      'Same-day appointments often available',
    ],
    pricingRows: CARPET_CLEANING_PAGE.pricingRows,
    areasHeading: 'Carpet Cleaning Near Santa Monica',
    areasDescription:
      'Within Santa Monica, we clean homes in North of Montana, Wilshire Montana, Mid-City, Ocean Park, Sunset Park, the Pico neighborhood, and Downtown. We also serve 19 nearby cities at the same prices, with no travel fees.',
    cityOrder: CARPET_CLEANING_PAGE.cityOrder.filter((slug) => slug !== 'santa-monica'),
    faqHeading: 'Santa Monica Carpet Cleaning FAQs',
    faqs: [
      {
        q: 'Which Santa Monica neighborhoods do you serve?',
        a: 'We clean carpet throughout Santa Monica, including North of Montana, Wilshire Montana, Mid-City, Ocean Park, Sunset Park, the Pico neighborhood, and Downtown. If you’re not sure whether we cover your street, send us your address.',
      },
      {
        q: 'Why does carpet in my Santa Monica home smell musty?',
        a: 'Damp marine air keeps coastal carpet slightly humid much of the year, which lets odors from spills, pets, and soil build up. Cleaning removes that residue and the smell with it. If a musty odor keeps returning in one spot, check for a leak or moisture problem.',
      },
      {
        q: 'Can you remove beach sand from carpeted stairs?',
        a: 'Yes. Sand settles at the front edge of each step and deep in the carpet near entryways. We vacuum thoroughly with strong suction before cleaning, since wet sand turns into gritty mud, then extract each step on the tread and riser to lift what’s left.',
      },
      {
        q: 'Is it worth cleaning carpet in a rent-controlled apartment I’ve lived in for years?',
        a: 'Usually, yes. Long-term tenants often have carpet that’s many years old, and landlords may not replace it while you live there. A deep cleaning removes years of buildup and makes it feel much fresher, and we’ll tell you honestly if it’s too worn to improve.',
      },
      {
        q: 'How much does carpet cleaning cost for a Santa Monica condo?',
        a: 'A two-bedroom Santa Monica condo with a living room costs $120, since our minimum covers up to three rooms. Adding the hallway brings it to $150 to $160, and two-story townhomes add $5 per step for stairs. We confirm the exact price before starting.',
      },
      {
        q: 'Can you remove bike and stroller tire marks from carpet?',
        a: 'Usually, yes. Tire marks from bikes, strollers, and scooters are rubber and road grime pressed into the fibers. Pre-treatment breaks down the grease, and most marks lift during extraction. Marks that have been rolled over for months may lighten without fully fading.',
      },
      {
        q: 'Can you clean carpet in homes with dogs that go to the beach?',
        a: 'Yes. Dogs coming back from the beach bring in sand, salt water, and that wet-dog smell, which carpet absorbs over time. Cleaning removes the residue and odor, and urine spots get an enzyme treatment that breaks down the source of the smell.',
      },
      {
        q: 'How soon can you get to Santa Monica?',
        a: 'Santa Monica is on the far west side of our service area, so same-day visits are possible when you reach us early, and next-day appointments are common. Westside traffic can affect arrival times, so we confirm a clear arrival window when you book.',
      },
      {
        q: 'Should I open the windows to dry carpet in Santa Monica?',
        a: 'On sunny, dry days, yes. On foggy or overcast days, opening windows lets damp ocean air in and slows drying. On those days, keep windows closed and run fans, the AC, or a dehumidifier instead, which can noticeably shorten drying time near the coast.',
      },
      {
        q: 'Is carpet protector worth it in a home near the beach?',
        a: 'It often is. Protector helps fibers resist spills and makes tracked-in sand and dirt release more easily when you vacuum, so carpet stays cleaner between professional visits. It costs $27 per room and works best applied right after cleaning.',
      },
    ],
    ctaTitle: 'Book Carpet Cleaning in Santa Monica Today',
    ctaIntro:
      'Tell us your neighborhood and how many rooms and stairs need cleaning, and we’ll confirm your exact price before any work begins. You can also reach us directly through',
    ctaLinkText: 'IQORA’s phone, WhatsApp, and email contact options',
    ctaLinkHref: '/contact-us/',
    ctaOutro: '.',
    ctaButton: 'Get My Free Quote',
    ctaTrustBadges: [
      'Same-day appointments',
      'No travel fees',
      '7-day re-treat guarantee',
    ],
  },
  torrance: {
    title: 'Torrance Carpet Cleaning Services | IQORA Cleaning Services',
    description:
      'Carpet cleaning in Torrance from $40 per room, for South Bay family homes, two-story houses, and condos. Pet urine enzyme treatment and same-day appointments',
    breadcrumbServiceLabel: 'Carpet Cleaning',
    introBadge: 'Torrance carpet cleaning',
    introHeading: 'Carpet Cleaning Services in Torrance',
    intro:
      'Torrance is mostly single-family homes, and many of them are two-story houses built from the 1950s through the 1970s, with carpeted bedrooms upstairs, a carpeted staircase, and a family room that sees daily use. Plenty of Torrance households take their shoes off at the door, which keeps out most outdoor dirt. Still, carpet picks up body oils, grass stains from weekend soccer, wet footprints from the pool, and the fine dust that drifts in from busy roads and freeways.',
    introSecondarySegments: [
      { text: 'IQORA cleans carpet across Torrance, from Walteria and Southwood to North Torrance and the Hollywood Riviera, using professional ' },
      {
        linkText: 'carpet cleaning with hot water extraction',
        href: 'https://iqoracleaningservices.com/carpet-cleaning-services/',
      },
      {
        textAfter:
          '. Every staircase is cleaned step by step, and pet urine gets an enzyme treatment that breaks down the odor at its source. Torrance pays the same $40 per room as every city we serve, with no travel fees.',
      },
    ],
    ownerNote:
      'Owner Gurbaj Singh has spent 5 years cleaning carpet in Southern California family homes, from single-story ranch houses to two-story homes with stairs that take every bit of traffic.',
    priceSummary: '$40 per room',
    imageAlt: 'Carpet cleaning on stairs in a two-story Torrance home by IQORA Cleaning Services',
    benefitsHeading: 'What’s Included in Every Torrance Carpet Cleaning',
    benefits: [
      {
        title: 'Step-by-Step Stair Cleaning',
        text: 'Every step is cleaned on the tread, riser, and front edge, where wear and soil show first, at $5 per step.',
      },
      {
        title: 'Filtration Line Treatment',
        text: 'The dark lines along baseboards and under doors get special pre-treatment and edge cleaning, since standard extraction misses them.',
      },
      {
        title: 'Grass and Field Stain Removal',
        text: 'Grass stains and dried field dirt from cleats and uniforms are vacuumed out dry and pre-treated before extraction.',
      },
      {
        title: 'Patio and Pool Traffic Lanes',
        text: 'The damp, soiled path from the back door gets extra attention, removing the dirt and musty odor that wet traffic leaves behind.',
      },
      {
        title: 'Pet Urine Enzyme Treatment',
        text: 'Urine areas get an enzyme treatment for $36 per room that targets the uric acid behind lingering pet odors.',
      },
      {
        title: '7-Day Re-Treat Guarantee',
        text: 'If a treated spot reappears within 7 days, we come back to re-treat it at no charge.',
      },
    ],
    processHeading: 'How We Clean Carpet in Torrance Homes',
    process: [
      {
        title: 'Full-Home Inspection',
        text: 'We check every room and staircase, looking for filtration lines, traffic lanes from patio and garage doors, and pet spots.',
      },
      {
        title: 'Dry Vacuuming and Pre-Treatment',
        text: 'Dry soil is vacuumed out first, then edges, traffic lanes, and stains are pre-treated with products matched to each problem.',
      },
      {
        title: 'Hot Water Extraction',
        text: 'Each room and stair is rinsed and extracted, lifting embedded soil and residue down to the carpet backing.',
      },
      {
        title: 'Grooming and Drying',
        text: 'We groom the pile for even drying and recommend keeping stairs clear until dry, since damp stairs can be slippery.',
      },
    ],
    pricingHeading: 'Carpet Cleaning Prices in Torrance',
    pricingIntro:
      'A four-bedroom two-story Torrance home with a family room comes to $200, and adding the hallway and a 13-step staircase brings it to 295–305. Single-story homes with three bedrooms and a living room come to $160. Rates for upholstery, rugs, and every other service are on the full ',
    pricingLinkText: 'IQORA cleaning price list',
    pricingLinkHref: 'https://iqoracleaningservices.com/cleaning-services-pricing/',
    pricingOutro: '.',
    pricingChecklist: [
      'Price confirmed before work starts',
      'No hidden fees or travel fees',
      'Clear arrival window',
    ],
    pricingRows: CARPET_CLEANING_PAGE.pricingRows,
    areasHeading: 'Carpet Cleaning Near Torrance',
    areasDescription:
      'Within Torrance, we clean homes in Old Torrance, North Torrance, West Torrance, Walteria, Southwood, Seaside, and the Hollywood Riviera. We also serve 19 nearby cities at the same prices, with no travel fees.',
    cityOrder: CARPET_CLEANING_PAGE.cityOrder.filter((slug) => slug !== 'torrance'),
    faqHeading: 'Torrance Carpet Cleaning FAQs',
    faqs: [
      {
        q: 'Which Torrance neighborhoods do you serve?',
        a: 'We clean carpet throughout Torrance, including Old Torrance, North Torrance, West Torrance, Walteria, Southwood, Seaside, and the Hollywood Riviera. If you’re not sure whether we cover your street, send us your address and we’ll confirm.',
      },
      {
        q: 'Does carpet need cleaning if we don’t wear shoes indoors?',
        a: 'Yes, though less often. A shoes-off home keeps out most outdoor dirt, but bare feet and socks still leave body oils on the fibers, which slowly attract dust and darken traffic areas. Most shoes-off homes do well with a professional cleaning every 12 to 18 months.',
      },
      {
        q: 'How much does carpet cleaning cost for a two-story Torrance home?',
        a: 'A four-bedroom two-story home with a family room comes to five rooms at $40 each, or $200. Adding the hallway at $30 to $40 and a 13-step staircase at $65 brings the total to $295 to $305. We confirm the exact price before any work begins.',
      },
      {
        q: 'Can carpet cleaning fix sun-faded carpet near big windows?',
        a: 'No. Sun fading is color loss caused by UV light breaking down the carpet’s dye, so there’s nothing for cleaning to remove. Cleaning can make the rest of the carpet look brighter, but faded areas stay faded. Blinds or UV window film help protect carpet in the future.',
      },
      {
        q: 'Can you remove grass and field dirt tracked in from kids’ sports?',
        a: 'Yes. Grass stains and dried field dirt from cleats and uniforms are common in busy family homes. We vacuum out the dry soil first, then pre-treat the grass stains before extraction. A boot tray by the door keeps most of the field dirt off the carpet next time.',
      },
      {
        q: 'What are the dark lines along my baseboards and under doors?',
        a: 'Those are filtration lines. As air moves under doors and along the edges of a room, the carpet traps fine particles like soot, traffic dust, and cooking smoke. They need special pre-treatment and edge cleaning, and they often lighten, though older lines may not disappear.',
      },
      {
        q: 'How far ahead should I book carpet cleaning in Torrance?',
        a: 'Torrance is in the South Bay, a longer drive from our Los Angeles base, so we usually schedule visits a day or two ahead to give you a clear arrival window. Same-day appointments are sometimes possible when you reach us early in the morning.',
      },
      {
        q: 'Can wet feet from the pool damage carpet?',
        a: 'Not right away, but repeated wet traffic from the pool leaves a damp, soiled path from the back door, and the moisture can cause a musty smell over time. Cleaning removes the soil and odor. A towel station and doormat by the patio door help keep the path drier.',
      },
      {
        q: 'Can you remove candle wax from carpet?',
        a: 'Usually, yes. Let the wax harden fully, then gently scrape off as much as you can. Don’t use an iron at home, since heat can spread colored wax and set the dye. We remove the remaining wax and treat any color it left behind before cleaning the area.',
      },
      {
        q: 'Can you remove nail polish from carpet?',
        a: 'Sometimes. Nail polish is lacquer with strong dye, so fresh spills have the best chance of lifting. Don’t use acetone or polish remover, which can dissolve synthetic carpet fibers or the backing. Older spills often lighten a lot but may not come out fully.',
      },
    ],
    ctaTitle: 'Book Carpet Cleaning in Torrance Today',
    ctaIntro:
      'Tell us how many rooms and stairs need cleaning, and we’ll confirm your exact price and a clear arrival window before any work begins. You can also reach us directly through',
    ctaLinkText: 'IQORA’s phone, WhatsApp, and email contact options',
    ctaLinkHref: '/contact-us/',
    ctaOutro: '.',
    ctaButton: 'Get My Free Quote',
    ctaTrustBadges: [
      'No travel fees',
      'Price confirmed upfront',
      '7-day re-treat guarantee',
    ],
  },
  'long-beach': {
    title: 'Carpet Cleaning Services in Long Beach | IQORA Cleaning',
    description:
      'Carpet cleaning in Long Beach from $40 per room, from Belmont Shore to Bixby Knolls. Pet enzyme treatment, no travel fees, and honest results before we start.',
    heroBadge: 'No travel fees',
    breadcrumbServiceLabel: 'Carpet Cleaning',
    trustStrip: [
      'Same price as LA',
      'Homes & multi-unit buildings',
      'Pet urine enzyme treatment',
      '7-day re-treat guarantee',
    ],
    introBadge: 'Long Beach carpet cleaning',
    introHeading: 'Carpet Cleaning Services in Long Beach',
    intro:
      'Long Beach covers a lot of ground, and its carpet problems change by neighborhood. Near Belmont Shore, Naples, and Alamitos Beach, carpet deals with beach tar on shoes, damp sea air, and a steady stream of summer renters. Inland in Bixby Knolls, California Heights, and Los Altos, family homes have carpeted bedrooms and busy family rooms, while homes closer to the port and the 710 freeway collect a fine, dark dust from truck and ship traffic that settles into traffic lanes and along the walls.',
    introSecondarySegments: [
      { text: 'IQORA cleans carpet across all of Long Beach with professional ' },
      {
        linkText: 'hot water extraction carpet cleaning',
        href: 'https://iqoracleaningservices.com/carpet-cleaning-services/',
      },
      {
        textAfter:
          ', matched to what each home is dealing with, from tar and rust stains to pet urine, which gets an enzyme treatment that breaks down the odor at its source. Long Beach is a longer drive from our base, but there are no travel fees, so you pay the same $40 per room as homes in Los Angeles.',
      },
    ],
    ownerNote:
      'Owner Gurbaj Singh has spent 5 years cleaning carpet across Southern California, including small multi-unit buildings where owners need several units turned over in one trip.',
    priceSummary: '$40 per room',
    imageAlt: 'Carpet cleaning in a Long Beach home by IQORA Cleaning Services',
    benefitsHeading: 'What’s Included in Every Long Beach Carpet Cleaning',
    benefits: [
      {
        title: 'Fine Dust and Soot Removal',
        text: 'The dark, fine dust from port and freeway traffic is rinsed out of traffic lanes, edges, and the carpet backing, not just the surface.',
      },
      {
        title: 'Tar and Rust Spot Treatment',
        text: 'Beach tar and rust marks each get their own targeted pre-treatment, since standard cleaners don’t break them down.',
      },
      {
        title: 'Pet Urine Enzyme Treatment',
        text: 'Urine areas get an enzyme treatment for $36 per room that breaks down the uric acid behind lingering odors.',
      },
      {
        title: 'Multi-Unit Scheduling',
        text: 'Owners of duplexes, triplexes, and fourplexes can have several units cleaned in one trip, each priced by its rooms.',
      },
      {
        title: 'Honest Assessment',
        text: 'We tell you before starting what will come out, what will fade, and when a problem like water damage needs a different specialist.',
      },
      {
        title: '7-Day Re-Treat Guarantee',
        text: 'If a treated spot reappears within 7 days, we come back to re-treat it free.',
      },
    ],
    processHeading: 'How We Clean Carpet in Long Beach Homes',
    process: [
      {
        title: 'Scheduled Arrival and Inspection',
        text: 'We arrive in a confirmed window, then check each room for soot lines, tar, rust, pet spots, and any signs of past water damage.',
      },
      {
        title: 'Targeted Pre-Treatment',
        text: 'Tar gets a solvent pre-treatment, rust a dedicated spotter, and pet areas enzyme treatment, before the main cleaning.',
      },
      {
        title: 'Hot Water Extraction',
        text: 'Our portable equipment rinses each room and extracts the soil, residue, and moisture down to the carpet backing.',
      },
      {
        title: 'Grooming and Drying',
        text: 'We groom the pile and recommend fans or AC on damp coastal days so the carpet dries evenly and fully.',
      },
    ],
    pricingHeading: 'Carpet Cleaning Prices in Long Beach',
    pricingIntro:
      'A three-bedroom Los Altos home with a living room and family room comes to $200, and adding a hallway brings it to 230–240. Apartments near CSULB with up to three rooms cost $120. Area rugs added to the same visit drop to $60, and our ',
    pricingLinkText: 'area rug cleaning',
    pricingLinkHref: 'https://iqoracleaningservices.com/area-rug-cleaning-services/',
    pricingOutro: ' covers larger rugs, wool, and silk.',
    pricingChecklist: [
      'Price confirmed before work starts',
      'No travel fees, same price as LA',
      'Clear arrival window',
    ],
    pricingRows: CARPET_CLEANING_PAGE.pricingRows,
    areasHeading: 'Carpet Cleaning Near Long Beach',
    areasDescription:
      'Within Long Beach, we clean homes in Belmont Shore, Belmont Heights, Naples, Bixby Knolls, California Heights, Los Altos, Alamitos Beach, Downtown, Rose Park, and Wrigley. We also serve 19 nearby cities at the same prices, with no travel fees.',
    cityOrder: CARPET_CLEANING_PAGE.cityOrder.filter((slug) => slug !== 'long-beach'),
    faqHeading: 'Long Beach Carpet Cleaning FAQs',
    faqs: [
      {
        q: 'Which Long Beach neighborhoods do you serve?',
        a: 'We clean carpet throughout Long Beach, including Belmont Shore, Belmont Heights, Naples, Bixby Knolls, California Heights, Los Altos, Alamitos Beach, Downtown, Rose Park, and Wrigley. If you’re not sure whether we cover your street, send us your address.',
      },
      {
        q: 'Do you charge extra to come to Long Beach?',
        a: 'No. There are no travel fees anywhere in our service area, so Long Beach homes pay the same $40 per room as homes near our Los Angeles base. Because Long Beach is a longer drive for us, we usually schedule visits a day or two ahead with a clear arrival window.',
      },
      {
        q: 'How much does carpet cleaning cost for a Los Altos family home?',
        a: 'A three-bedroom Los Altos home with a living room and family room comes to five rooms at $40 each, or $200. Adding a hallway at $30 to $40 brings it to $230 to $240. Area rugs added to the same visit are $60 each, and we confirm the total before starting.',
      },
      {
        q: 'Do you clean carpet in student rentals near Cal State Long Beach?',
        a: 'Yes. Apartments and shared houses near CSULB often need carpet cleaned before a lease ends, especially in late spring and summer. A one or two-bedroom unit usually falls within our $120 minimum, which covers up to three rooms, and roommates can split the cost.',
      },
      {
        q: 'Can you help after a small leak or water spill on carpet?',
        a: 'For small, clean-water spills like an overflowing sink or a knocked-over aquarium, quick extraction helps the carpet and pad dry before odor sets in. Flooding, sewage, or water sitting for more than a day or two needs a licensed water damage restoration company first.',
      },
      {
        q: 'How often should carpet be cleaned in homes near the port or the 710?',
        a: 'Homes near the port and busy freeways collect more fine, dark dust from truck and ship traffic, which shows up as gray traffic lanes and dark lines along the walls. Cleaning every 6 to 12 months, plus vacuuming with a HEPA vacuum, keeps it from building up.',
      },
      {
        q: 'Can you remove rust stains from carpet?',
        a: 'Usually, yes. Rust stains often appear when metal furniture legs are set back on damp carpet, or from metal items left on the floor. Rust needs a specific treatment rather than a standard cleaner. Most fresh rust marks come out well, while older ones may only lighten.',
      },
      {
        q: 'Do you clean carpet in boats or RVs?',
        a: 'No. We focus on carpet and furniture in homes, so we don’t clean boat cabins or RV interiors, which often need marine or mobile-specific methods. If you have a home in Long Beach as well, we’re happy to clean the carpet, rugs, and furniture there.',
      },
      {
        q: 'Can you clean several units in a Long Beach duplex or fourplex?',
        a: 'Yes. Many Long Beach owners have duplexes, triplexes, and fourplexes, and we can clean several units in one trip. Each unit is priced by its rooms, and we confirm the total for the whole building before starting, which keeps turnover simple between tenants.',
      },
      {
        q: 'Can you remove beach tar from carpet?',
        a: 'Usually, yes. Small tar spots can stick to shoes and feet at Southern California beaches and end up on carpet near entryways. Don’t rub tar, since that spreads it. We use a solvent pre-treatment that dissolves tar before cleaning, and most spots lift completely.',
      },
    ],
    ctaTitle: 'Book Carpet Cleaning in Long Beach Today',
    ctaIntro:
      'Tell us your neighborhood and how many rooms or units need cleaning, and we’ll confirm your exact price and arrival window before any work begins. You can also reach us directly through',
    ctaLinkText: 'IQORA’s phone, WhatsApp, and email contact options',
    ctaLinkHref: '/contact-us/',
    ctaOutro: '.',
    ctaButton: 'Get My Free Quote',
    ctaTrustBadges: [
      'No travel fees',
      'Price confirmed upfront',
      '7-day re-treat guarantee',
    ],
  },
};

export const UPHOLSTERY_CLEANING_PAGE = {
  title: 'Upholstery Cleaning Services in Los Angeles & SoCal | IQORA',
  description: 'Sofa and upholstery cleaning from $29 per seat across Los Angeles, Orange County, and the Inland Empire. Fabric-safe cleaning methods and same-day appointments.',
  heroBadge: 'Fabric-safe deep clean',
  heroTitle: 'Upholstery Cleaning',
  trustStrip: [
    'Fabric code checked first',
    '2–6 hr typical drying',
    'Same-day appointments',
    '7-day re-treat guarantee',
  ],
  introBadge: 'Sofas, sectionals & chairs',
  introHeading: 'Professional Upholstery Cleaning Services Across Southern California',
  intro: 'IQORA cleans sofas, sectionals, loveseats, recliners, ottomans, and dining chairs in homes across Los Angeles, Orange County, the Inland Empire, and Thousand Oaks. Furniture you sit on every day collects body oils, food spills, pet dander, and dust deep in the fabric and cushions, and a vacuum only removes what sits on the surface. Professional extraction lifts that buildup out and leaves the fabric fresh, soft, and noticeably brighter.',
  introSecondary: 'Every fabric is different, so before any cleaning starts we check the care code on the tag and match the method to what the fabric can safely handle. Fabric sofas are $29 per seat, with the same price in all 20 cities we serve and no travel fees, and most furniture dries in about 2 to 6 hours.',
  ownerNote: 'Owner Gurbaj Singh has spent 5 years cleaning upholstery in Southern California homes, from microfiber family sofas to velvet sectionals and linen accent chairs.',
  imageAlt: 'Fabric sofa upholstery cleaning in a Southern California home by IQORA Cleaning Services',
  priceSummary: '$29 per seat',
  benefitsBadge: 'What you get',
  benefitsHeading: 'What’s Included in Every Upholstery Cleaning Visit',
  benefits: [
    { title: 'Fabric Code Check', text: 'We read the care tag on every piece before cleaning, so the method and products always match what your fabric can safely handle.' },
    { title: 'Pre-Treatment for Stains and Body Oils', text: 'Food spills, drink stains, and the dark patches on arms and headrests are pre-treated before the main cleaning so they lift more easily.' },
    { title: 'Pet Hair and Odor Treatment', text: 'Loose pet hair is vacuumed out first, and urine spots get an enzyme treatment that breaks down the odor instead of masking it.' },
    { title: 'Controlled-Moisture Extraction', text: 'We clean with just enough moisture to lift the soil, then extract it thoroughly, which protects fabrics and cushions from water rings and slow drying.' },
    { title: 'Optional Fabric Protection', text: 'Scotchgard protection for $30 per seat helps freshly cleaned fabric resist spills long enough for you to blot them up.' },
    { title: '7-Day Re-Treat Guarantee', text: 'If a treated spot reappears within 7 days, we return to re-treat it free, with no extra charge and no arguments.' },
  ],
  processBadge: 'Our process',
  processHeading: 'How We Clean Your Sofa and Upholstery in 4 Steps',
  process: [
    { title: 'Fabric Check and Vacuuming', text: 'We check each piece’s fabric code, note stains and worn areas, and vacuum the cushions, crevices, and seams to remove loose dirt, crumbs, and pet hair.' },
    { title: 'Pre-Treatment', text: 'Fabric-safe pre-treatment goes onto stains, arms, headrests, and pet areas to break down oils and soil before the main cleaning.' },
    { title: 'Gentle Extraction', text: 'We clean the fabric with a controlled amount of moisture and extract it with a dedicated upholstery tool, lifting the soil without over-wetting the cushions.' },
    { title: 'Grooming and Drying', text: 'We brush the fabric so the nap dries evenly, especially on velvet and microfiber, and explain how to speed up drying before you use the furniture again.' },
  ],
  pricingBadge: 'Transparent pricing',
  pricingHeading: 'Upholstery Cleaning Prices',
  pricingIntro: 'Upholstery is priced per seat or per piece, never by the hour, and your total is confirmed before any work begins. Recliners cost less when you pair them with another service, and the same rates apply in every city we serve. All other items, including rugs and mattresses, are listed on the complete',
  pricingLinkText: 'IQORA cleaning price list',
  pricingLinkHref: '/cleaning-services-pricing/',
  pricingOutro: '.',
  pricingChecklist: [
    'Price confirmed before work starts',
    'No hidden fees or travel fees',
    'Same price in all 20 cities',
  ],
  pricingRows: [
    { item: 'Sofa', price: '$29 per seat' },
    { item: 'Loveseat', price: '$149' },
    { item: 'U-shaped sectional', price: '$200' },
    { item: 'Recliner (booked alone)', price: '$120' },
    { item: 'Recliner (with any other service)', price: '$80 each' },
    { item: 'Ottoman', price: '$30' },
    { item: 'Dining chair', price: '$25 each' },
    { item: 'Fabric protector (optional)', price: '$30 per seat' },
  ],
  areasBadge: 'Service areas',
  areasHeading: 'Upholstery Cleaning in All 20 Cities We Serve',
  areasDescription: 'Choose your city for local details about upholstery cleaning where you live. Every city has the same posted prices and no travel fees, and homes close to our Los Angeles base are often eligible for same-day appointments.',
  cityOrder: CARPET_CLEANING_PAGE.cityOrder,
  relatedHeading: 'Pair Upholstery Cleaning With Other Services',
  relatedSegments: [
    { text: 'Leather furniture can’t be cleaned with fabric methods, so a leather recliner or sofa in the same room is handled separately through our ' },
    { linkText: 'leather couch cleaning', href: '/leather-couch-cleaning-services', textAfter: ' at $40 per seat, and both can be done in one visit. The carpet under your sofa usually collects the same crumbs, spills, and pet hair, which is why many customers add ' },
    { linkText: 'carpet cleaning', href: '/carpet-cleaning-services-in-los-angeles', textAfter: ' and get their recliners at the lower bundled rate. Bedrooms are another common pairing, since ' },
    { linkText: 'mattress cleaning', href: '/mattress-cleaning-services', textAfter: ' removes the same dust mites and body oils that build up in fabric furniture.' },
  ],
  faqBadge: 'Common questions',
  faqHeading: 'Upholstery Cleaning FAQs',
  faqIntro: 'These answers cover the sofa and upholstery questions we hear most. Booking, payment, and aftercare questions are answered in our full',
  faqLinkText: 'IQORA cleaning FAQ',
  faqLinkHref: '/faq/',
  faqOutro: '.',
  faqs: [
    { q: 'How long does upholstery take to dry after cleaning?', a: 'Most fabric sofas and chairs dry in about 2 to 6 hours, depending on the fabric, cushion thickness, and airflow. Running a fan, opening windows, or turning on the AC shortens drying time. Thick cushions and humid days can take a little longer.' },
    { q: 'Can you clean microfiber sofas?', a: 'Yes. Microfiber is one of the most common sofa fabrics we clean. Many microfiber sofas carry an S code, meaning water-based cleaning can leave rings, so we check the tag first and choose a method that matches the fabric to avoid watermarks or stiffness.' },
    { q: 'Do you clean the whole sofa, including cushions?', a: 'Yes. We clean the seat cushions, back cushions, arms, and the visible outside of the frame. Loose cushions are cleaned on the exposed sides. We don’t remove zippered covers to wash separately, since many covers shrink and won’t fit back on afterward.' },
    { q: 'Can you remove pet hair and odors from a couch?', a: 'Yes. We vacuum loose hair before cleaning, then pre-treat pet stains and use an enzyme treatment on urine spots to break down the odor at its source. Fresh accidents usually come out fully, while urine soaked deep into the cushion foam may only fade.' },
    { q: 'Will cleaning shrink my cushions or leave water rings?', a: 'Not when the method matches the fabric. Shrinking, browning, and water rings usually happen when too much water or the wrong cleaner is used. We check each fabric’s code, control the moisture, and extract thoroughly so fabrics dry evenly and keep their shape.' },
    { q: 'Can you clean velvet, linen, or cotton upholstery?', a: 'Yes, with extra care. Velvet needs gentle handling so the pile doesn’t crush, and we brush it to restore its look while drying. Linen and cotton can shrink or brown if over-wet, so we use lower moisture and fabric-safe products on these natural fibers.' },
    { q: 'Do you clean dining chairs, office chairs, and headboards?', a: 'Yes. Dining chairs are $25 each, and fabric office chairs, accent chairs, and headboards can be cleaned too. Upholstered headboards and office chairs are quoted when you book, based on their size and fabric, with the price confirmed before we start.' },
    { q: 'Is there any upholstery you can’t clean?', a: 'Fabrics marked X on the care tag shouldn’t be cleaned with water or solvent, only vacuumed. Silk, very old antiques, and pieces with loose seams or fragile dyes may also be unsafe to clean. We’ll tell you before starting if an item carries a real risk.' },
    { q: 'How often should a sofa be professionally cleaned?', a: 'Most households benefit from professional upholstery cleaning every 12 to 24 months. Homes with pets, young kids, or allergies often clean every 6 to 12 months, since sofas collect body oils, dander, and food spills faster than most people expect.' },
    { q: 'Can you remove dark stains from sofa arms and headrests?', a: 'Yes. The dark patches on sofa arms and headrests come from body oils and hair products built up over time. Pre-treatment breaks down those oils before extraction, and most of these areas brighten noticeably, though very old buildup may not fully disappear.' },
  ],
  ctaTitle: 'Book Your Upholstery Cleaning Today',
  ctaIntro: 'Tell us which sofas, chairs, or sectionals need cleaning and we’ll confirm your exact price before any work begins, with no hidden fees. You can also reach us directly through',
  ctaLinkText: 'IQORA’s phone, WhatsApp, and email contact options',
  ctaLinkHref: '/contact-us/',
  ctaOutro: '.',
  ctaButton: 'Get My Free Quote',
  ctaTrustBadges: [
    'Same-day appointments',
    'No travel fees',
    '7-day re-treat guarantee',
  ],
};

/** City-specific overrides for upholstery cleaning service pages (non-parent cities). */
export const UPHOLSTERY_CLEANING_CITY_PAGES = {
  'santa-ana': {
    title: 'Santa Ana Upholstery Cleaning Services | IQORA Cleaning',
    description:
      'Upholstery cleaning in Santa Ana from $29 per seat, for vintage chairs, family sofas, and patterned fabrics. Pet and perfume odors removed, prices upfront.',
    heroBadge: 'Historic & family homes',
    breadcrumbServiceLabel: 'Upholstery Cleaning',
    heroCtaMode: 'whatsapp-call',
    trustStrip: [
      'Color-safe testing',
      'Odor treatment',
      'No travel fees',
      '7-day re-treat guarantee',
    ],
    introBadge: 'Santa Ana upholstery cleaning',
    introHeading: 'Upholstery Cleaning Services in Santa Ana',
    intro:
      'Santa Ana’s historic districts are full of furniture worth keeping. Homes in Floral Park, French Park, and Washington Square often hold vintage armchairs and floral-print sofas, sometimes kept under plastic covers for years to protect them. In family homes across Park Santiago and Morrison Park, the sofa lives a different life, with the dog’s favorite spot, a mystery stain or two, and the lingering scent of perfume or cologne in the cushions.',
    introSecondarySegments: [
      { text: 'IQORA’s ' },
      {
        linkText: 'sofa and upholstery cleaning',
        href: 'https://iqoracleaningservices.com/upholstery-cleaning-services/',
      },
      {
        textAfter:
          ' tests every color in printed and patterned fabrics before cleaning, starts with the gentlest treatment on unknown stains, and removes the oils behind pet and fragrance odors. Every price is confirmed before we start, with no travel fees anywhere in Santa Ana.',
      },
    ],
    ownerNote:
      'Owner Gurbaj Singh has spent 5 years cleaning upholstery in Southern California homes, from vintage furniture in historic Santa Ana houses to everyday family sofas.',
    priceSummary: '$29 per seat',
    imageAlt: 'Floral print sofa cleaning in a historic Santa Ana home by IQORA Cleaning Services',
    benefitsHeading: 'What’s Included in Every Santa Ana Upholstery Cleaning',
    benefits: [
      {
        title: 'Color-by-Color Testing',
        text: 'Printed and patterned fabrics are tested in a hidden area for each color, so nothing bleeds or fades.',
      },
      {
        title: 'Gentle-First Stain Treatment',
        text: 'Unknown stains get the mildest treatment first, working up only as needed to protect the fabric.',
      },
      {
        title: 'Pet and Fragrance Odor Removal',
        text: 'Skin oils from dogs and perfume oils on headrests are broken down and rinsed out of the fibers.',
      },
      {
        title: 'Honest Damage Assessment',
        text: 'Burns, flood damage, and worn areas are pointed out before we start, so you know what cleaning can and can’t do.',
      },
      {
        title: 'Leather Pieces Too',
        text: 'If the family room includes a leather recliner or loveseat,',
        linkText: 'leather couch cleaning',
        linkHref: 'https://iqoracleaningservices.com/leather-couch-cleaning-services/',
        linkSuffix: ' cleans and conditions it at $40 per seat during the same visit.',
      },
      {
        title: '7-Day Re-Treat Guarantee',
        text: 'If a treated spot reappears within 7 days, we come back to re-treat it free.',
      },
    ],
    processHeading: 'How We Clean Upholstery in Santa Ana Homes',
    process: [
      {
        title: 'Inspection and Color Test',
        text: 'We check the care code, examine stains and damage, and test each color in a hidden area.',
      },
      {
        title: 'Vacuuming and Pre-Treatment',
        text: 'Dust, pet hair, and crumbs are removed, then stains and odor sources are pre-treated, starting gently.',
      },
      {
        title: 'Low-Moisture Extraction',
        text: 'Fabrics are cleaned with controlled moisture and light agitation, so printed patterns stay sharp.',
      },
      {
        title: 'Grooming and Follow-Up',
        text: 'We groom the fabric for even drying and explain what to do if any spot wicks back up as it dries.',
      },
    ],
    pricingHeading: 'Upholstery Cleaning Prices in Santa Ana',
    pricingIntro:
      'A three-seat sofa, loveseat, and ottoman come to $266 together, and upholstered dining chairs are $25 each. Every piece is priced from our ',
    pricingLinkText: 'published upholstery and carpet cleaning price list',
    pricingLinkHref: 'https://iqoracleaningservices.com/cleaning-services-pricing/',
    pricingOutro: ', with no travel fees, and your total is confirmed before any cleaning starts.',
    pricingChecklist: [
      'Price confirmed before work starts',
      'No travel fees',
      'No hourly charges',
    ],
    pricingRows: UPHOLSTERY_CLEANING_PAGE.pricingRows,
    areasHeading: 'Upholstery Cleaning Across Santa Ana and Nearby Cities',
    hideCityCards: true,
    hideRelated: true,
    areasParagraphs: [
      [
        {
          text: 'Within Santa Ana, we clean sofas and chairs in Floral Park, French Park, Washington Square, Wilshire Square, Park Santiago, Morrison Park, Downtown Santa Ana, and South Coast Metro. Historic homes, family houses, and condos all get the same careful approach.',
        },
      ],
      [
        { text: 'Just north, family sectionals near open kitchens make ' },
        {
          linkText: 'upholstery cleaning in Anaheim',
          href: 'https://iqoracleaningservices.com/upholstery-cleaning-services-in-anaheim/',
        },
        { textAfter: ' about cooking odors, sugary spills, and muddy paw prints.' },
      ],
      [
        { text: 'Toward the coast, sand, surf gear, and salty air shape how ' },
        {
          linkText: 'upholstery cleaning in Huntington Beach',
          href: 'https://iqoracleaningservices.com/upholstery-cleaning-services-in-huntington-beach/',
        },
        { textAfter: ' is done in homes near the ocean.' },
      ],
    ],
    faqHeading: 'Santa Ana Upholstery Cleaning FAQs',
    faqs: [
      {
        q: 'Which Santa Ana neighborhoods do you serve for upholstery cleaning?',
        a: 'We clean sofas and upholstery throughout Santa Ana, including Floral Park, French Park, Washington Square, Wilshire Square, Park Santiago, Morrison Park, Downtown Santa Ana, and South Coast Metro. Send us your address if you’re unsure.',
      },
      {
        q: 'How much does it cost to clean a sofa, loveseat, and ottoman?',
        a: 'A three-seat sofa is $87, a loveseat is $149, and an ottoman is $30, so the set comes to $266. Adding Scotchgard protection is $30 per seat. Your exact total is confirmed with you before any cleaning begins, never by the hour.',
      },
      {
        q: 'Should I keep a plastic cover on my sofa?',
        a: 'It’s usually not necessary. Plastic covers trap heat and moisture against the fabric and can leave marks over time. A fabric protector applied after cleaning, along with a washable throw on the most-used seat, protects the sofa while you still enjoy it.',
      },
      {
        q: 'Can you clean a sofa with a printed or patterned fabric?',
        a: 'Yes. Printed patterns sit on the fabric’s surface, and some dyes can bleed or fade if they’re over-wet. We test each color in a hidden area, use low moisture, and avoid heavy scrubbing, so the pattern stays sharp and the colors don’t run.',
      },
      {
        q: 'Can you remove wet dog smell from a sofa?',
        a: 'Usually, yes. The smell comes from natural skin oils and yeast that dogs leave on fabric, which get stronger when damp. Cleaning removes those oils from the fibers. Washing your dog’s bedding and brushing them often helps keep the sofa fresh.',
      },
      {
        q: 'Can you remove strong perfume or cologne smell from a sofa?',
        a: 'Usually, yes. Perfume and cologne contain oils that cling to upholstery, especially on headrests and arms. Cleaning rinses most of those oils out of the fibers. Heavy buildup over years may fade gradually over a few days after cleaning.',
      },
      {
        q: 'What if a stain comes back after cleaning?',
        a: 'Some stains wick back up as the fabric dries, because residue deep in the cushion rises to the surface. If a treated spot reappears within 7 days, we come back and re-treat it free. Let us know with a photo, and we’ll schedule a quick visit.',
      },
      {
        q: 'Can you clean a sofa that was soaked in a flood?',
        a: 'No. Floodwater can carry sewage and bacteria deep into the cushions and frame, and cleaning the surface won’t make it safe. In most cases, flood-soaked upholstery should be replaced. A water damage restoration company is the right first call.',
      },
      {
        q: 'Can you remove an unknown stain from a sofa?',
        a: 'Often, yes. We look at the color, texture, and smell of the stain, then start with the gentlest treatment and work up only as needed. Knowing roughly when it happened helps, but unknown stains are a normal part of upholstery cleaning.',
      },
      {
        q: 'Can you remove a burn mark from a sofa?',
        a: 'No. Burns from cigarettes, candles, or irons melt or scorch the fibers, so it’s damage rather than a stain. Cleaning can remove soot around the mark, but the burn itself needs repair. An upholsterer may be able to patch or replace that panel.',
      },
    ],
    ctaTitle: 'Book Upholstery Cleaning in Santa Ana Today',
    ctaIntro:
      'Send us a photo of your sofa or chairs and tell us about any stains or odors, and we’ll confirm your exact price before any work begins.',
    ctaHideLink: true,
    ctaActionsMode: 'whatsapp-call',
    ctaTrustBadges: [
      'Color-safe testing',
      'No travel fees',
      '7-day re-treat guarantee',
    ],
  },
  irvine: {
    title: 'Irvine Upholstery Cleaning Services | IQORA Cleaning',
    description:
      'Upholstery cleaning in Irvine from $29 per seat, for newer sofas, light fabrics, and staged homes. Denim dye, craft paint, and everyday stains handled gently.',
    heroBadge: 'Newer homes & light fabrics',
    breadcrumbServiceLabel: 'Upholstery Cleaning',
    heroCtaMode: 'whatsapp-call',
    trustStrip: [
      'Fabric content checked',
      'No travel fees',
      'Same-day appointments',
      '7-day re-treat guarantee',
    ],
    introBadge: 'Irvine upholstery cleaning',
    introHeading: 'Upholstery Cleaning in Irvine',
    intro:
      'Most Irvine sofas are fairly new, and their owners want to keep them that way. Homes in Portola Springs, Orchard Hills, and Quail Hill are often furnished with light gray and cream sofas, eco-friendly fabrics, and counter stools along the kitchen island. Within a year or two, the factory stain-resistant finish starts to wear, new jeans leave a blue tint on the seats, and kids’ craft projects find their way onto the cushions.',
    introSecondarySegments: [
      { text: 'IQORA’s ' },
      {
        linkText: 'sofa and upholstery cleaning',
        href: 'https://iqoracleaningservices.com/upholstery-cleaning-services/',
      },
      {
        textAfter:
          ' checks each fabric’s fiber content and care code, treats dye transfer and paint by type, and cleans reversible cushions on both sides so they still match. Irvine homes pay the same prices as Los Angeles, with no travel fees.',
      },
    ],
    ownerNote:
      'Owner Gurbaj Singh has spent 5 years cleaning upholstery in Southern California homes, including newer Irvine homes where the goal is keeping recent furniture looking new.',
    priceSummary: '$29 per seat',
    imageAlt: 'Light gray sofa cleaning in an Irvine home by IQORA Cleaning Services',
    benefitsHeading: 'What’s Included in Every Irvine Upholstery Cleaning',
    benefits: [
      {
        title: 'Fiber Content Check',
        text: 'Recycled, organic, and blended fabrics are checked for fiber content and tested before cleaning.',
      },
      {
        title: 'Dye Transfer Treatment',
        text: 'Blue denim dye on light seat cushions gets a targeted pre-treatment before extraction.',
      },
      {
        title: 'Paint and Craft Stain Removal',
        text: 'Water-based kids’ paints and craft messes are pre-treated while they’re still most likely to release.',
      },
      {
        title: 'Both Sides of Reversible Cushions',
        text: 'Reversible cushions are cleaned on both faces so they wear evenly and match when flipped.',
      },
      {
        title: 'Renewed Stain Resistance',
        text: 'Once the factory finish has worn off,',
        linkText: 'Scotchgard fabric protection',
        linkHref: 'https://iqoracleaningservices.com/scotchgard-protection-services/',
        linkSuffix: ' at $30 per seat restores the spill resistance a newer sofa had when it arrived.',
      },
      {
        title: '7-Day Re-Treat Guarantee',
        text: 'If a treated spot reappears within 7 days, we come back to re-treat it free.',
      },
    ],
    processHeading: 'How We Clean Upholstery in Irvine Homes',
    process: [
      {
        title: 'Inspection and Spot Test',
        text: 'We check fiber content and care codes, note any warranty concerns, and test each fabric in a hidden area.',
      },
      {
        title: 'Vacuuming and Pre-Treatment',
        text: 'Dust and crumbs are removed, then dye transfer, paint, and spills are pre-treated by type.',
      },
      {
        title: 'Controlled Extraction',
        text: 'Each piece is cleaned with moisture matched to its fabric, then rinsed so light colors stay bright.',
      },
      {
        title: 'Grooming and Final Look',
        text: 'We groom the fabric for even drying and walk through the results with you before leaving.',
      },
    ],
    pricingHeading: 'Upholstery Cleaning Prices in Irvine',
    pricingIntro:
      'A three-seat sofa with four upholstered counter stools comes to $187, a loveseat is $149, and a U-shaped sectional is $200. Each price comes from our ',
    pricingLinkText: 'published upholstery and carpet cleaning rates',
    pricingLinkHref: 'https://iqoracleaningservices.com/cleaning-services-pricing/',
    pricingOutro: ', with no travel fees, and your total is confirmed before any cleaning starts.',
    pricingChecklist: [
      'Price confirmed before work starts',
      'No travel fees',
      'Same-day appointments often available',
    ],
    pricingRows: UPHOLSTERY_CLEANING_PAGE.pricingRows,
    areasHeading: 'Upholstery Cleaning Across Irvine and Nearby Cities',
    hideCityCards: true,
    hideRelated: true,
    areasParagraphs: [
      [
        {
          text: 'We clean sofas and chairs in villages across Irvine, including Woodbridge, Northwood, Turtle Rock, University Park, Quail Hill, Portola Springs, Westpark, and Orchard Hills. Single-family homes, townhomes, and apartments all get the same careful service.',
        },
      ],
      [
        { text: 'Just north, vintage armchairs and patterned fabrics in historic homes make ' },
        {
          linkText: 'upholstery cleaning in Santa Ana',
          href: 'https://iqoracleaningservices.com/upholstery-cleaning-services-in-santa-ana/',
        },
        { textAfter: ' about color testing and gentle stain treatment.' },
      ],
      [
        { text: 'Toward the coast, surf wax, beach tar, and salty air shape how ' },
        {
          linkText: 'upholstery cleaning in Huntington Beach',
          href: 'https://iqoracleaningservices.com/upholstery-cleaning-services-in-huntington-beach/',
        },
        { textAfter: ' is done in homes near the sand.' },
      ],
    ],
    faqHeading: 'Irvine Upholstery Cleaning FAQs',
    faqs: [
      {
        q: 'Which Irvine villages do you serve for upholstery cleaning?',
        a: 'We clean sofas and upholstery in villages across Irvine, including Woodbridge, Northwood, Turtle Rock, University Park, Quail Hill, Portola Springs, Westpark, and Orchard Hills. Send us your address if you’re not sure we cover your village.',
      },
      {
        q: 'Can you clean a sofa that’s still under warranty?',
        a: 'Yes. Many furniture warranties and fabric protection plans expect stains to be cleaned properly and may exclude damage from harsh home cleaners. Check your warranty terms first, and keep a note of when the sofa was professionally cleaned.',
      },
      {
        q: 'Does the stain-resistant finish on my new sofa still work?',
        a: 'It fades over time. Factory stain-resistant finishes wear down with use, vacuuming, and cleaning, usually within a few years. If spills soak in rather than beading up, the finish has likely worn, and fabric protection can be reapplied after cleaning.',
      },
      {
        q: 'How much does it cost to clean a sofa and four counter stools?',
        a: 'A three-seat sofa is $87, and upholstered counter stools are $25 each, so the set comes to $187. Adding Scotchgard protection is $30 per seat. Your exact total is confirmed with you before any cleaning starts, never by the hour.',
      },
      {
        q: 'Can you clean a sofa made from recycled or eco-friendly fabric?',
        a: 'Yes. Recycled polyester, organic cotton, and other eco fabrics clean like their standard versions, but blends vary. We check the care code and test a hidden area, then use controlled moisture and products matched to the fiber content.',
      },
      {
        q: 'Can you remove blue dye transfer from jeans on a light sofa?',
        a: 'Often, yes. New dark denim can rub indigo dye onto light upholstery, leaving a blue tint on seat cushions. Fresh transfer usually lifts with pre-treatment and extraction. Older or heavy transfer may lighten noticeably rather than fully disappear.',
      },
      {
        q: 'Can you clean furniture before staging or selling my home?',
        a: 'Yes. Clean, bright upholstery makes a big difference in listing photos and showings. Book cleaning a few days before photos so everything is fully dry, and let us know your deadline so we can schedule around your agent’s timeline.',
      },
      {
        q: 'Can you remove kids’ craft paint from a sofa?',
        a: 'Usually, if it’s water-based. Washable tempera and kids’ craft paints often come out with pre-treatment and extraction, especially while fresh. Acrylic paint that has dried is much harder and may only lighten. Scrape off excess gently and avoid rubbing.',
      },
      {
        q: 'Can you fix bleach spots on a sofa?',
        a: 'No. Bleach removes the fabric’s color, so the spot is color loss rather than a stain, and cleaning can’t bring the color back. Small spots can sometimes be color-touched by a specialist. Keep bleach-based cleaners away from upholstery to avoid it.',
      },
      {
        q: 'Do you clean both sides of reversible sofa cushions?',
        a: 'Yes. Reversible cushions are cleaned on both sides so they wear evenly and match when you flip them. Cleaning only one side can leave the two faces looking different, and flipping cushions regularly helps them last longer.',
      },
    ],
    ctaTitle: 'Book Upholstery Cleaning in Irvine Today',
    ctaIntro:
      'Send us a photo of your sofa or chairs and tell us about any stains, and we’ll confirm your exact price before any work begins.',
    ctaHideLink: true,
    ctaActionsMode: 'whatsapp-call',
    ctaTrustBadges: [
      'Same prices as LA',
      'No travel fees',
      '7-day re-treat guarantee',
    ],
  },
  riverside: {
    title: 'Riverside Upholstery Cleaning Services | IQORA Cleaning',
    description:
      'Upholstery cleaning in Riverside from $29 per seat, for family sofas, recliners, and older pieces. Citrus, odors, and stains handled safely, even in the heat.',
    heroBadge: 'Inland Empire homes',
    breadcrumbServiceLabel: 'Upholstery Cleaning',
    heroCtaMode: 'whatsapp-call',
    trustStrip: [
      'Odor treatment',
      'Same prices as LA',
      'No travel fees',
      '7-day re-treat guarantee',
    ],
    introBadge: 'Riverside upholstery cleaning',
    introHeading: 'Upholstery Cleaning Services in Riverside',
    intro:
      'Riverside summers bring out what’s hidden in a sofa. Heat reactivates old odors from sweat, spills, and accidents trapped in the cushions, so a couch that seemed fine in winter can smell stale by July. Older homes in the Wood Streets and around Downtown often hold inherited pieces that smell of mothballs from years in storage, while family sofas in Mission Grove and Canyon Crest pick up citrus juice, avocado, and scuffs from kids’ shoes.',
    introSecondarySegments: [
      { text: 'IQORA’s ' },
      {
        linkText: 'sofa and upholstery cleaning',
        href: 'https://iqoracleaningservices.com/upholstery-cleaning-services/',
      },
      {
        textAfter:
          ' uses enzyme treatment to remove odor sources rather than cover them, pre-treats food stains by type, and handles sensitive situations, like incontinence accidents, discreetly. Riverside homes pay the same prices as Los Angeles, with no travel fees.',
      },
    ],
    ownerNote:
      'Owner Gurbaj Singh has spent 5 years cleaning upholstery in Southern California homes, from historic Wood Streets houses to family homes in Orangecrest.',
    priceSummary: '$29 per seat',
    imageAlt: 'Family sofa and recliner cleaning in a Riverside home by IQORA Cleaning Services',
    benefitsHeading: 'What’s Included in Every Riverside Upholstery Cleaning',
    benefits: [
      {
        title: 'Odor Source Removal',
        text: 'Urine, sweat, and body oils that reactivate in the heat are broken down with enzyme treatment.',
      },
      {
        title: 'Food Stain Treatment',
        text: 'Citrus juice, avocado, and other food stains get pre-treatment matched to their acids, oils, and pigments.',
      },
      {
        title: 'Stored Furniture Freshening',
        text: 'Mothball and storage odors are rinsed from the fabric, with advice on airing out what’s left.',
      },
      {
        title: 'Discreet Care',
        text: 'Incontinence and other sensitive accidents are handled privately and professionally, with honest expectations.',
      },
      {
        title: 'Leather Recliners Too',
        text: 'Dry inland heat is hard on leather, and',
        linkText: 'leather couch cleaning',
        linkHref: 'https://iqoracleaningservices.com/leather-couch-cleaning-services/',
        linkSuffix: ' includes conditioning at $40 per seat to help keep it from cracking.',
      },
      {
        title: '7-Day Re-Treat Guarantee',
        text: 'If a treated spot reappears within 7 days, we come back to re-treat it free.',
      },
    ],
    processHeading: 'How We Clean Upholstery in Riverside Homes',
    process: [
      {
        title: 'Inspection and Odor Check',
        text: 'We check care codes, find odor sources, and test the fabric in a hidden area.',
      },
      {
        title: 'Vacuuming and Pre-Treatment',
        text: 'Dust and debris are removed, then stains and odor sources get enzyme or stain-specific pre-treatment.',
      },
      {
        title: 'Extraction and Rinse',
        text: 'The fabric is cleaned with controlled moisture and rinsed so no residue is left to attract dirt.',
      },
      {
        title: 'Grooming and Heat-Smart Drying',
        text: 'We groom the fabric and explain how to dry it with AC or fans, out of direct afternoon sun.',
      },
    ],
    pricingHeading: 'Upholstery Cleaning Prices in Riverside',
    pricingIntro:
      'A three-seat sofa, two recliners, and an ottoman come to $277, since recliners are $80 each alongside other furniture. Riverside pays the same ',
    pricingLinkText: 'upholstery and carpet cleaning rates',
    pricingLinkHref: 'https://iqoracleaningservices.com/cleaning-services-pricing/',
    pricingOutro: ' as Los Angeles, with your total confirmed before any cleaning starts.',
    pricingChecklist: [
      'Price confirmed before work starts',
      'No travel fees',
      'No hourly charges',
    ],
    pricingRows: UPHOLSTERY_CLEANING_PAGE.pricingRows,
    areasHeading: 'Upholstery Cleaning Across Riverside and Nearby Cities',
    hideCityCards: true,
    hideRelated: true,
    areasParagraphs: [
      [
        {
          text: 'We clean sofas and chairs throughout Riverside, including Mission Grove, Orangecrest, Canyon Crest, the Wood Streets, Arlington, La Sierra, Magnolia Center, and Downtown near the Mission Inn. Historic homes, family houses, and apartments all get the same care.',
        },
      ],
      [
        { text: 'Just northeast, older family couches worth saving and everyday pet messes make ' },
        {
          linkText: 'upholstery cleaning in San Bernardino',
          href: 'https://iqoracleaningservices.com/upholstery-cleaning-services-in-san-bernardino/',
        },
        { textAfter: ' about honest advice and thorough odor treatment.' },
      ],
      [
        { text: 'To the west, newer homes in Ontario Ranch and their family sectionals shape ' },
        {
          linkText: 'upholstery cleaning in Ontario',
          href: 'https://iqoracleaningservices.com/upholstery-cleaning-services-in-ontario/',
        },
        { textAfter: '.' },
      ],
    ],
    faqHeading: 'Riverside Upholstery Cleaning FAQs',
    faqs: [
      {
        q: 'Which Riverside neighborhoods do you serve for upholstery cleaning?',
        a: 'We clean sofas and upholstery throughout Riverside, including Mission Grove, Orangecrest, Canyon Crest, the Wood Streets, Arlington, La Sierra, Magnolia Center, and Downtown near the Mission Inn. Send us your address if you’re unsure.',
      },
      {
        q: 'Can you remove orange or citrus juice stains from a sofa?',
        a: 'Usually, yes. Citrus juice is acidic and sugary, and it can leave a light ring or yellow tint as it dries. Blot fresh spills with cool water. Pre-treatment and extraction usually remove it, while older stains may need a second treatment to fully fade.',
      },
      {
        q: 'How much does it cost to clean a sofa, two recliners, and an ottoman?',
        a: 'A three-seat sofa is $87, recliners are $80 each when cleaned with other furniture, and an ottoman is $30, so the set comes to $277. Adding Scotchgard is $30 per seat, and your exact total is confirmed before any cleaning begins.',
      },
      {
        q: 'Is it safe to clean upholstery during a heat wave?',
        a: 'Yes. Hot, dry weather actually helps upholstery dry faster. Keep the AC or fans running so the room doesn’t get stuffy, and keep the sofa out of direct afternoon sun while it dries, since strong sunlight on damp fabric can cause uneven fading.',
      },
      {
        q: 'Can you clean a sofa that has bed bugs?',
        a: 'No. Cleaning doesn’t reliably kill bed bugs or their eggs, and moving equipment between homes could spread them. If you suspect bed bugs, contact a licensed pest control company first. Once they’ve cleared the home, we’re happy to clean the furniture.',
      },
      {
        q: 'Can you remove avocado or guacamole stains from a sofa?',
        a: 'Usually, yes. Avocado leaves both oil and green pigment, so we lift any solids and pre-treat for both before extraction. Fresh stains come out well. Avoid rubbing, which pushes the oil deeper, and let us know how long the stain has been there.',
      },
      {
        q: 'Can you clean a sofa after an adult incontinence accident?',
        a: 'Yes, discreetly. Urine soaks into cushion foam quickly, so blot it and avoid adding water. Enzyme treatment breaks down the urine and its odor before extraction. Repeated accidents in one seat may need deeper treatment, and we’ll be upfront about results.',
      },
      {
        q: 'Can you remove mothball smell from a sofa?',
        a: 'It helps. Mothball odor comes from chemicals that soak into fabric and cushions, often in furniture that’s been stored. Cleaning removes much of the residue from the fabric, and airing the piece out in a well-ventilated room helps the rest fade.',
      },
      {
        q: 'Why does my sofa smell worse on hot days?',
        a: 'Heat and humidity reactivate odors from old urine, sweat, and body oils trapped in the cushions, which is why a sofa can smell fine in winter but stale in summer. Cleaning and enzyme treatment remove those residues, so the smell has nothing to return from.',
      },
      {
        q: 'Can you remove shoe scuff marks from a sofa?',
        a: 'Usually, yes. Scuffs from kids climbing or jumping on the sofa leave dirt and rubber marks, often on the front panel and arms. We pre-treat them before extraction, and most come out fully. Black rubber marks may need a little extra attention.',
      },
    ],
    ctaTitle: 'Book Upholstery Cleaning in Riverside Today',
    ctaIntro:
      'Send us a photo of your sofa or recliner and tell us about any stains or odors, and we’ll confirm your exact price before any work begins.',
    ctaHideLink: true,
    ctaActionsMode: 'whatsapp-call',
    ctaTrustBadges: [
      'Same prices as LA',
      'No travel fees',
      '7-day re-treat guarantee',
    ],
  },
  'san-bernardino': {
    title: 'Upholstery Cleaning in San Bernardino, CA | IQORA Cleaning',
    description:
      'Upholstery cleaning in San Bernardino from $29 per seat, for family sofas, recliners, and older couches worth saving. Same prices as LA and no travel fees',
    heroBadge: 'Honest advice, fair prices',
    breadcrumbServiceLabel: 'Upholstery Cleaning',
    heroCtaMode: 'whatsapp-call',
    trustStrip: [
      'Pay after cleaning',
      'No deposit',
      'No travel fees',
      '7-day re-treat guarantee',
    ],
    introBadge: 'San Bernardino upholstery cleaning',
    introHeading: 'Upholstery Cleaning in San Bernardino',
    intro:
      'Many San Bernardino families face the same question: is the old sofa worth cleaning, or is it time for a new one? In homes across Del Rosa, Verdemont, and Shandin Hills, a sturdy couch and a favorite recliner often have years of life left under the stains, pet accidents, and berry spills. Cleaning usually costs a fraction of replacing them, and the frame and cushions tell you whether it’s worth it.',
    introSecondarySegments: [
      { text: 'IQORA’s ' },
      {
        linkText: 'sofa and upholstery cleaning',
        href: 'https://iqoracleaningservices.com/upholstery-cleaning-services/',
      },
      {
        textAfter:
          ' starts with an honest look at each piece, then uses enzyme and stain-specific treatments to bring it back. We bring all our own portable equipment and products, prices match Los Angeles with no travel fees, and you pay only after you’ve seen the results.',
      },
    ],
    ownerNote:
      'Owner Gurbaj Singh has spent 5 years cleaning upholstery in Southern California homes, and he’ll always tell you honestly if a sofa is better replaced than cleaned.',
    priceSummary: '$29 per seat',
    imageAlt: 'Sofa and recliner cleaning in a San Bernardino home by IQORA Cleaning Services',
    benefitsHeading: 'What’s Included in Every San Bernardino Upholstery Cleaning',
    benefits: [
      {
        title: 'Honest Assessment',
        text: 'We check the frame, cushions, and fabric and tell you whether cleaning is worth it before we start.',
      },
      {
        title: 'Pet Accident Treatment',
        text: 'Feces, urine, and vomit get enzyme pre-treatment that breaks down the residue and its odor.',
      },
      {
        title: 'Dye Stain Treatment',
        text: 'Berry juice, self-tanner, and other dye-based stains get targeted pre-treatment before extraction.',
      },
      {
        title: 'Everything Brought to You',
        text: 'Portable equipment, pre-treatments, spotters, and protective pads all come with us to every visit.',
      },
      {
        title: 'Mattresses in the Same Visit',
        text: 'The pet accidents that reach the sofa often reach the bed too, and mattress cleaning starts at $89 for a single when added to your upholstery appointment.',
      },
      {
        title: '7-Day Re-Treat Guarantee',
        text: 'If a treated spot reappears within 7 days, we come back to re-treat it free.',
      },
    ],
    processHeading: 'How We Clean Upholstery in San Bernardino Homes',
    process: [
      {
        title: 'Assessment and Price Confirmation',
        text: 'We check each piece, explain what cleaning can achieve, and confirm your total before starting.',
      },
      {
        title: 'Vacuuming and Pre-Treatment',
        text: 'Debris and pet hair are removed, then stains and odor sources get matched pre-treatment.',
      },
      {
        title: 'Extraction and Rinse',
        text: 'Each piece is cleaned with controlled moisture and rinsed so no sticky residue remains.',
      },
      {
        title: 'Review and Payment',
        text: 'We walk through the results with you, and you pay only once you’re happy with the work.',
      },
    ],
    pricingHeading: 'Upholstery Cleaning Prices in San Bernardino',
    pricingIntro:
      'A three-seat sofa with a recliner comes to $167, a loveseat is $149, and a recliner on its own is $120. Every price follows our ',
    pricingLinkText: 'complete upholstery and carpet cleaning price list',
    pricingLinkHref: 'https://iqoracleaningservices.com/cleaning-services-pricing/',
    pricingOutro:
      ', with payment by cash, card, Zelle, or Venmo after the cleaning is done.',
    pricingChecklist: [
      'Price confirmed before work starts',
      'No deposit',
      'No travel fees',
    ],
    pricingRows: UPHOLSTERY_CLEANING_PAGE.pricingRows,
    areasHeading: 'Upholstery Cleaning Across San Bernardino and Nearby Cities',
    hideCityCards: true,
    hideRelated: true,
    areasParagraphs: [
      [
        {
          text: 'We clean sofas and chairs throughout San Bernardino, including Verdemont, Del Rosa, Shandin Hills, Arrowhead Farms, the University District, and Downtown San Bernardino. Family homes, apartments near CSUSB, and older houses all get the same service.',
        },
      ],
      [
        { text: 'Just southwest, summer heat that brings back old odors and citrus stains from backyard trees shape ' },
        {
          linkText: 'upholstery cleaning in Riverside',
          href: 'https://iqoracleaningservices.com/upholstery-cleaning-services-in-riverside/',
        },
        { textAfter: '.' },
      ],
      [
        { text: 'Further west, historic-home chairs and student sofas near Cal Poly keep ' },
        {
          linkText: 'upholstery cleaning in Pomona',
          href: 'https://iqoracleaningservices.com/upholstery-cleaning-services-in-pomona/',
        },
        { textAfter: ' focused on careful fabric testing.' },
      ],
    ],
    faqHeading: 'San Bernardino Upholstery Cleaning FAQs',
    faqs: [
      {
        q: 'Which San Bernardino neighborhoods do you serve for upholstery cleaning?',
        a: 'We clean sofas and upholstery throughout San Bernardino, including Verdemont, Del Rosa, Shandin Hills, Arrowhead Farms, the University District, and Downtown San Bernardino. Send us your address if you’re not sure we cover it.',
      },
      {
        q: 'How much does it cost to clean a sofa and a recliner?',
        a: 'A three-seat sofa is $87, and a recliner is $80 when it’s cleaned with other furniture, so the pair comes to $167. A recliner on its own is $120. Adding Scotchgard is $30 per seat, and your total is confirmed before any cleaning starts.',
      },
      {
        q: 'Can you clean pet feces from a sofa?',
        a: 'Yes. Remove solids carefully with a paper towel and avoid smearing or adding water. We use enzyme pre-treatment to break down the residue and odor, then extract it from the fabric. Stains from sick pets may need a second treatment to fully clear.',
      },
      {
        q: 'Is it worth cleaning an old sofa, or should I replace it?',
        a: 'If the frame is solid and the cushions still hold their shape, cleaning is usually worth it, often costing a fraction of a new sofa. If the frame is broken, the foam has collapsed, or the fabric is torn through, replacing it may make more sense.',
      },
      {
        q: 'Can you remove spray tan or self-tanner stains from a sofa?',
        a: 'Sometimes. Self-tanners contain dyes that react with fibers, leaving orange or brown marks. Fresh transfer often lifts well with pre-treatment and extraction. Older marks may lighten rather than vanish, so it helps to tell us when the stain happened.',
      },
      {
        q: 'How long does it take to clean a sofa?',
        a: 'A standard sofa usually takes about an hour, including inspection, pre-treatment, cleaning, and grooming. Large sectionals or several pieces take longer. Drying takes another 2 to 6 hours, and we’ll give you a time estimate when you book.',
      },
      {
        q: 'How do I pay for upholstery cleaning?',
        a: 'We accept cash, credit and debit cards, Zelle, and Venmo. Payment is due after the cleaning is finished and you’ve checked the results, so there’s no deposit to book. Your total is always confirmed with you before we start working.',
      },
      {
        q: 'What’s your cancellation policy?',
        a: 'You can cancel or reschedule for free with at least 24 hours’ notice. Cancellations with less than 24 hours’ notice have a $25 late fee. If something comes up, message us as soon as you can, and we’ll help you find a new time that works.',
      },
      {
        q: 'Can you remove berry stains from a sofa?',
        a: 'Usually, yes. Strawberries, blueberries, and blackberries contain strong natural dyes that can set into fabric. Fresh stains come out well with pre-treatment and extraction. Older berry stains may need a second treatment and sometimes lighten rather than vanish.',
      },
      {
        q: 'Do you bring your own equipment and cleaning products?',
        a: 'Yes. We bring our portable hot water extraction equipment, pre-treatments, spotters, and protective pads to every visit. All we need is a clear path to the furniture and access to the room. You don’t need to buy or prepare any products.',
      },
    ],
    ctaTitle: 'Book Upholstery Cleaning in San Bernardino Today',
    ctaIntro:
      'Send us a photo of your sofa or recliner, and we’ll tell you honestly whether it’s worth cleaning and confirm your exact price before any work begins.',
    ctaHideLink: true,
    ctaActionsMode: 'whatsapp-call',
    ctaTrustBadges: [
      'Pay after cleaning',
      'No travel fees',
      '7-day re-treat guarantee',
    ],
  },
  ontario: {
    title: 'Upholstery Cleaning in Ontario, CA | Sofa Cleaning | IQORA',
    description:
      'Upholstery cleaning in Ontario from $29 per seat, for new-home sofas, sectionals, and family seating. Fabric-tested, low-moisture cleaning with no travel fees.',
    heroBadge: 'New homes & family seating',
    breadcrumbServiceLabel: 'Upholstery Cleaning',
    heroCtaMode: 'whatsapp-call',
    trustStrip: [
      'Care codes followed',
      'No travel fees',
      'Same prices as LA',
      '7-day re-treat guarantee',
    ],
    introBadge: 'Ontario upholstery cleaning',
    introHeading: 'Upholstery Cleaning Services in Ontario',
    intro:
      'Ontario has grown fast, and many of its homes are filled with furniture that’s only a few years old. Family sectionals in Ontario Ranch and Creekside carry the marks of busy households, including pet dander, makeup, school glue, and the gray film that builds up when a sofa is used every day. Many owners have already tried rental machines or freshener sprays, and are looking for something that actually works.',
    introSecondarySegments: [
      { text: 'IQORA’s ' },
      {
        linkText: 'sofa and upholstery cleaning',
        href: 'https://iqoracleaningservices.com/upholstery-cleaning-services/',
      },
      {
        textAfter:
          ' checks each fabric’s care code to choose between water-based and solvent cleaning, then uses controlled moisture that won’t soak cushions the way rental machines can. Ontario homes pay the same prices as Los Angeles, with no travel fees.',
      },
    ],
    ownerNote:
      'Owner Gurbaj Singh has spent 5 years cleaning upholstery in Southern California homes, including newer Inland Empire homes where families want their furniture to last.',
    priceSummary: '$29 per seat',
    imageAlt: 'Family sectional cleaning in an Ontario Ranch home by IQORA Cleaning Services',
    benefitsHeading: 'What’s Included in Every Ontario Upholstery Cleaning',
    benefits: [
      {
        title: 'Care Code Method Choice',
        text: 'Each fabric’s care code decides whether it gets water-based or solvent cleaning.',
      },
      {
        title: 'Dander and Allergen Reduction',
        text: 'Deep extraction removes much of the pet dander and dust that vacuuming leaves in the cushions.',
      },
      {
        title: 'Residue Rinse',
        text: 'Leftover soap from rental machines and freshener sprays is rinsed out so fabric stops attracting dirt.',
      },
      {
        title: 'Makeup and Glue Removal',
        text: 'Foundation, school glue, and other everyday stains get pre-treatment matched to each one.',
      },
      {
        title: 'Dust in the Drapes',
        text: 'The same inland dust that dulls a sofa settles into window fabrics, and',
        linkText: 'curtain cleaning',
        linkHref: 'https://iqoracleaningservices.com/curtain-cleaning-services/',
        linkSuffix: ' for standard windows is $120 each when booked with your upholstery.',
      },
      {
        title: '7-Day Re-Treat Guarantee',
        text: 'If a treated spot reappears within 7 days, we come back to re-treat it free.',
      },
    ],
    processHeading: 'How We Clean Upholstery in Ontario Homes',
    process: [
      {
        title: 'Care Code Check and Spot Test',
        text: 'We read each care code, ask what’s been used on the fabric before, and test a hidden area.',
      },
      {
        title: 'Vacuuming and Pre-Treatment',
        text: 'Dust, dander, and crumbs are removed, then stains and old residue are pre-treated.',
      },
      {
        title: 'Controlled Extraction',
        text: 'Fabrics are cleaned with just enough moisture to lift soil, without soaking the cushions.',
      },
      {
        title: 'Grooming and Care Tips',
        text: 'We groom the fabric and share simple habits that keep it clean between professional visits.',
      },
    ],
    pricingHeading: 'Upholstery Cleaning Prices in Ontario',
    pricingIntro:
      'A three-seat sofa and loveseat come to $236, or $386 with Scotchgard on all five seats, and a U-shaped sectional is $200. Ontario homes pay our standard ',
    pricingLinkText: 'upholstery and carpet cleaning prices',
    pricingLinkHref: 'https://iqoracleaningservices.com/cleaning-services-pricing/',
    pricingOutro: ', with no travel fees, and your total is confirmed before any cleaning starts.',
    pricingChecklist: [
      'Price confirmed before work starts',
      'No travel fees',
      'No hourly charges',
    ],
    pricingRows: UPHOLSTERY_CLEANING_PAGE.pricingRows,
    areasHeading: 'Upholstery Cleaning Across Ontario and Nearby Cities',
    hideCityCards: true,
    hideRelated: true,
    areasParagraphs: [
      [
        {
          text: 'We clean sofas and chairs throughout Ontario, including Ontario Ranch, Creekside, Edenglen, Downtown Ontario, the Euclid Avenue area, and the neighborhoods around Ontario Airport. New homes, townhomes, and older houses all get the same service.',
        },
      ],
      [
        { text: 'To the east, families deciding whether an older couch is worth saving often start with ' },
        {
          linkText: 'upholstery cleaning in San Bernardino',
          href: 'https://iqoracleaningservices.com/upholstery-cleaning-services-in-san-bernardino/',
        },
        { textAfter: ', where every piece gets an honest assessment first.' },
      ],
      [
        { text: 'Just west, jacquard chairs in historic homes and student sofas near campus make ' },
        {
          linkText: 'upholstery cleaning in Pomona',
          href: 'https://iqoracleaningservices.com/upholstery-cleaning-services-in-pomona/',
        },
        { textAfter: ' a mix of careful testing and tough stains.' },
      ],
    ],
    faqHeading: 'Ontario Upholstery Cleaning FAQs',
    faqs: [
      {
        q: 'Which Ontario neighborhoods do you serve for upholstery cleaning?',
        a: 'We clean sofas and upholstery throughout Ontario, including Ontario Ranch, Creekside, Edenglen, Downtown Ontario, the Euclid Avenue area, and the neighborhoods around Ontario Airport. Send us your address if you’re unsure we cover it.',
      },
      {
        q: 'How much does it cost to clean a sofa and loveseat with Scotchgard?',
        a: 'A three-seat sofa is $87 and a loveseat is $149, which comes to $236. Scotchgard is $30 per seat, so protecting all five seats adds $150, for a total of $386. Your exact total is confirmed with you before any cleaning begins.',
      },
      {
        q: 'Should I vacuum my sofa before you arrive?',
        a: 'You don’t need to. Vacuuming is part of every cleaning, and we use narrow tools to reach seams and crevices. It does help to remove blankets, pillows, toys, and anything stored under the cushions, so we can start working right away.',
      },
      {
        q: 'What’s the difference between steam cleaning and dry cleaning upholstery?',
        a: 'Steam cleaning, or hot water extraction, rinses soil out with water and works well for most fabrics. Dry cleaning uses solvents and is meant for fabrics that water can damage. We check each care code to decide which approach is safe for your sofa.',
      },
      {
        q: 'How do I keep my sofa clean between professional cleanings?',
        a: 'Vacuum it weekly, blot spills right away with a dry cloth, and rotate cushions every few weeks so wear stays even. A washable throw on the most-used seat helps too. Fabric protection after cleaning makes everyday spills easier to deal with.',
      },
      {
        q: 'Can I use a fabric freshener spray on my sofa?',
        a: 'Occasionally is fine, but frequent use can leave a residue that attracts dirt and dulls the fabric. Many sprays mask odors rather than removing them. If a sofa needs freshening often, the odor source is usually in the cushions and needs cleaning.',
      },
      {
        q: 'Can I use a rental machine to clean my sofa?',
        a: 'You can, but rental machines often put down more water than they pull back up. That can soak cushions, cause brown rings, and leave soap residue that attracts dirt. If you do use one, test a hidden spot first and avoid over-wetting the fabric.',
      },
      {
        q: 'Will upholstery cleaning remove pet dander?',
        a: 'It helps a lot. Pet dander settles deep into upholstery fibers and cushions, where regular vacuuming can’t fully reach. Hot water extraction removes much of it, though dander builds up again with pets in the home, so regular vacuuming still matters.',
      },
      {
        q: 'Can you remove dried glue from a sofa?',
        a: 'Usually, yes. Water-based school glue softens with moisture and lifts out with pre-treatment and extraction. Super glue and hot glue are much harder and may need a solvent or careful removal, so let us know which kind of glue it was before we start.',
      },
      {
        q: 'Can you remove makeup foundation from a sofa?',
        a: 'Usually, yes. Liquid foundation contains oils and pigments, often left on cushions and pillows. We use a solvent-safe pre-treatment for the oils, then extract the pigment. Fresh marks come out well, while older ones may need a second treatment.',
      },
    ],
    ctaTitle: 'Book Upholstery Cleaning in Ontario Today',
    ctaIntro:
      'Send us a photo of your sofa or sectional and tell us what’s been tried on it, and we’ll confirm your exact price before any work begins.',
    ctaHideLink: true,
    ctaActionsMode: 'whatsapp-call',
    ctaTrustBadges: [
      'Same prices as LA',
      'No travel fees',
      '7-day re-treat guarantee',
    ],
  },
  pomona: {
    title: 'Upholstery Cleaning in Pomona, CA | Sofa Cleaning | IQORA',
    description:
      'Upholstery cleaning in Pomona from $29 per seat, for historic-home chairs, student sofas, and family sectionals. Fabric-tested, with prices confirmed upfront',
    heroBadge: 'Historic homes & student sofas',
    breadcrumbServiceLabel: 'Upholstery Cleaning',
    heroCtaMode: 'whatsapp-call',
    trustStrip: [
      'Every fabric tested',
      'No travel fees',
      'Prices confirmed upfront',
      '7-day re-treat guarantee',
    ],
    introBadge: 'Pomona upholstery cleaning',
    introHeading: 'Upholstery Cleaning Services in Pomona',
    intro:
      'Pomona’s furniture covers a wide range. Victorian and Craftsman homes in Lincoln Park and Wilton Heights often hold inherited chairs in jacquard and tapestry weaves, and sofas that have slowly yellowed with age. Student rentals near Cal Poly Pomona put secondhand couches through a hard school year, while family homes in Phillips Ranch and Westmont have sectionals marked by pasta sauce, gum, and the occasional DIY stain removal that didn’t quite work.',
    introSecondarySegments: [
      { text: 'IQORA’s ' },
      {
        linkText: 'fabric-tested upholstery cleaning',
        href: 'https://iqoracleaningservices.com/upholstery-cleaning-services/',
      },
      {
        textAfter:
          ' checks each weave and color in a hidden spot, rinses out old cleaner residue before treating stains, and tells you honestly what will and won’t come out. Pomona homes pay no travel fees, and morning appointments usually mean the sofa is dry by evening.',
      },
    ],
    ownerNote:
      'Owner Gurbaj Singh has spent 5 years cleaning upholstery in Southern California homes, from historic Lincoln Park houses to student apartments near campus.',
    priceSummary: '$29 per seat',
    imageAlt: 'Tapestry armchair cleaning in a historic Pomona home by IQORA Cleaning Services',
    benefitsHeading: 'What’s Included in Every Pomona Upholstery Cleaning',
    benefits: [
      {
        title: 'Weave and Color Testing',
        text: 'Jacquard, tapestry, and multi-color fabrics are tested color by color in a hidden area before cleaning.',
      },
      {
        title: 'Residue Rinse',
        text: 'Soap and household cleaner residue from earlier stain attempts is rinsed out first, so treatments work as they should.',
      },
      {
        title: 'Food and Gum Removal',
        text: 'Tomato sauce, salsa, and gum each get a pre-treatment matched to the stain, without stretching the fibers.',
      },
      {
        title: 'Yellowing Assessment',
        text: 'We tell you honestly whether yellowing comes from oils that will clean out or from sun and age that won’t.',
      },
      {
        title: 'Protection After Cleaning',
        text: 'For a sectional that sees daily meals and snacks,',
        linkText: 'Scotchgard fabric protection',
        linkHref: 'https://iqoracleaningservices.com/scotchgard-protection-services/',
        linkSuffix: ' at $30 per seat gives you a few extra minutes to blot spills before they soak in.',
      },
      {
        title: '7-Day Re-Treat Guarantee',
        text: 'If a treated spot reappears within 7 days, we come back to re-treat it free.',
      },
    ],
    processHeading: 'How We Clean Upholstery in Pomona Homes',
    process: [
      {
        title: 'Inspection and Stain History',
        text: 'We check the care code and ask what caused each stain and whether anything was already used on it.',
      },
      {
        title: 'Spot Test and Pre-Treatment',
        text: 'Each color is tested in a hidden area, then stains are pre-treated with products that won’t react with old residue.',
      },
      {
        title: 'Controlled Extraction',
        text: 'The fabric is cleaned and rinsed with controlled moisture, keeping wood frames on older chairs dry.',
      },
      {
        title: 'Grooming and Drying',
        text: 'The weave is groomed so patterns stay crisp, and we let you know when the furniture is ready to use.',
      },
    ],
    pricingHeading: 'Upholstery Cleaning Prices in Pomona',
    pricingIntro:
      'Two three-seat sofas come to $174, a sofa with a loveseat is $236, and upholstered dining chairs are $25 each. Those prices come from our ',
    pricingLinkText: 'complete upholstery and carpet cleaning price list',
    pricingLinkHref: 'https://iqoracleaningservices.com/cleaning-services-pricing/',
    pricingOutro: ', and your total is confirmed with you before any cleaning starts.',
    pricingChecklist: [
      'Price confirmed before work starts',
      'No travel fees',
      'No hourly charges',
    ],
    pricingRows: UPHOLSTERY_CLEANING_PAGE.pricingRows,
    areasHeading: 'Upholstery Cleaning Across Pomona and Nearby Cities',
    hideCityCards: true,
    hideRelated: true,
    areasParagraphs: [
      [
        {
          text: 'Within Pomona, we clean sofas and chairs in Lincoln Park, Wilton Heights, Phillips Ranch, Ganesha Hills, Westmont, and the Downtown Arts Colony. Historic houses, hillside homes, and student apartments all get the same fabric-first approach.',
        },
      ],
      [
        { text: 'Just east, newer homes in Ontario Ranch and family sectionals across the city make ' },
        {
          linkText: 'upholstery cleaning in Ontario',
          href: 'https://iqoracleaningservices.com/upholstery-cleaning-services-in-ontario/',
        },
        { textAfter: ' about everyday stains, dust, and kids’ messes.' },
      ],
      [
        { text: 'To the west, Pasadena’s Craftsman homes share Pomona’s antique chairs and older fabrics, and ' },
        {
          linkText: 'upholstery cleaning in Pasadena',
          href: 'https://iqoracleaningservices.com/upholstery-cleaning-services-in-pasadena/',
        },
        { textAfter: ' protects wood finishes and delicate fillings as part of every visit.' },
      ],
    ],
    faqHeading: 'Pomona Upholstery Cleaning FAQs',
    faqs: [
      {
        q: 'Which Pomona neighborhoods do you serve for upholstery cleaning?',
        a: 'We clean sofas and upholstery throughout Pomona, including Lincoln Park, Wilton Heights, Phillips Ranch, Ganesha Hills, Westmont, and the Downtown Arts Colony. Send us your address if you’re not sure we cover your street.',
      },
      {
        q: 'Can you clean a sofa before I move out of a student rental?',
        a: 'Yes. Sofas in student rentals near Cal Poly Pomona often collect food spills, body oils, and odors over a school year. Cleaning before move-out freshens the fabric, and booking a few days ahead of your inspection leaves time for drying.',
      },
      {
        q: 'Can you remove tomato sauce or salsa stains from a sofa?',
        a: 'Usually, yes. Tomato-based sauces leave red-orange pigment and oil, so we pre-treat for both before extraction. Fresh stains come out well. Scrape off any solids, blot with cool water, and avoid heat, which can set the color into the fabric.',
      },
      {
        q: 'How much does it cost to clean two sofas?',
        a: 'Sofas are priced at $29 per seat, so two three-seat sofas come to $174. A three-seat sofa and a loveseat would be $236 instead. Adding Scotchgard protection is $30 per seat, and your exact total is confirmed before any cleaning begins.',
      },
      {
        q: 'Can you remove chewing gum from a sofa?',
        a: 'Usually, yes. We harden the gum, lift as much as possible without pulling the fibers, then use a solvent-safe spotter to dissolve what’s left. Avoid tugging at it yourself, which can stretch or snag the fabric and push the gum deeper.',
      },
      {
        q: 'Can you clean jacquard or tapestry upholstery?',
        a: 'Yes. Jacquard and tapestry weaves often combine several fibers and colors, so some threads can bleed or shrink differently. We test each color in a hidden area, use low moisture, and groom the weave carefully so the pattern stays crisp.',
      },
      {
        q: 'Can cleaning brighten a sofa that has yellowed with age?',
        a: 'Sometimes. Yellowing from body oils, smoke, or old cleaning residue often improves a lot with cleaning. Yellowing caused by sun damage or fibers aging can’t be reversed. We’ll look at the fabric and give you an honest idea of what to expect.',
      },
      {
        q: 'Can you remove hair dye stains from a sofa?',
        a: 'Sometimes. Hair dye is designed to bond permanently with fibers, so it’s one of the hardest stains to remove. We pre-treat it carefully, and fresh marks may lighten noticeably. Older dye stains often fade rather than fully come out.',
      },
      {
        q: 'Can you remove a stain I already tried to clean myself?',
        a: 'Often, yes. Household cleaners can leave soapy residue or lighten the fabric, which makes a stain harder to treat. Let us know which product you used, so we can rinse out the residue first and choose a treatment that won’t react with it.',
      },
      {
        q: 'If you clean my sofa in the morning, will it be dry by evening?',
        a: 'In most cases, yes. Our visits run from 9 AM to 5 PM, and most sofas dry in 2 to 6 hours. A morning appointment usually means the sofa is ready by early evening, especially in warm Inland weather or with a fan or AC running.',
      },
    ],
    ctaTitle: 'Book Upholstery Cleaning in Pomona Today',
    ctaIntro:
      'Send us a photo of your sofa or chairs and tell us what’s been tried on the stains, and we’ll confirm your exact price before any work begins.',
    ctaHideLink: true,
    ctaActionsMode: 'whatsapp-call',
    ctaTrustBadges: [
      'Every fabric tested',
      'No travel fees',
      '7-day re-treat guarantee',
    ],
  },
  anaheim: {
    title: 'Upholstery Cleaning in Anaheim, CA | Sofa Cleaning | IQORA',
    description:
      'Upholstery cleaning in Anaheim from $29 per seat, for family sectionals, dining chairs, and busy Orange County homes. Food spills, cooking odors, and paw prints handled gently.',
    heroBadge: 'Orange County family homes',
    breadcrumbServiceLabel: 'Upholstery Cleaning',
    heroCtaMode: 'whatsapp-call',
    trustStrip: [
      'Same prices as LA',
      'No travel fees',
      'Odor treatment',
      '7-day re-treat guarantee',
    ],
    introBadge: 'Anaheim upholstery cleaning',
    introHeading: 'Upholstery Cleaning in Anaheim',
    intro:
      'Anaheim living rooms are busy places. In West Anaheim and East Anaheim, a family sectional often sits a few steps from an open kitchen, picking up cooking smells, soda spills, and ice cream from movie nights. Dogs coming in from the yard leave muddy paw prints, while family homes in Anaheim Hills and historic houses in the Colony District often keep upholstered dining chairs that see daily meals and holiday gatherings.',
    introSecondarySegments: [
      { text: 'IQORA’s ' },
      {
        linkText: 'sofa and upholstery cleaning',
        href: 'https://iqoracleaningservices.com/upholstery-cleaning-services/',
      },
      {
        textAfter:
          ' pre-treats food, sugar, and soil by type, removes the oily film that holds cooking odors, and uses controlled moisture so fabrics don’t shrink on their cushions. Anaheim homes pay the same prices as Los Angeles, with no travel fees.',
      },
    ],
    ownerNote:
      'Owner Gurbaj Singh has spent 5 years cleaning upholstery in Southern California homes, and Orange County family rooms with a sectional and a dog are a familiar part of his work.',
    priceSummary: '$29 per seat',
    imageAlt: 'Family sectional cleaning in an Anaheim home by IQORA Cleaning Services',
    benefitsHeading: 'What’s Included in Every Anaheim Upholstery Cleaning',
    benefits: [
      {
        title: 'Food and Sugar Stain Removal',
        text: 'Ice cream, soda, and food spills get enzyme and sugar-dissolving pre-treatment so they don’t stay sticky.',
      },
      {
        title: 'Cooking Odor Removal',
        text: 'The oily film from frying and spices is broken down and rinsed out, taking the lingering smell with it.',
      },
      {
        title: 'Paw Print and Soil Treatment',
        text: 'Dried mud is vacuumed off first, then soil and red clay are pre-treated and extracted.',
      },
      {
        title: 'Shrink-Safe Cleaning',
        text: 'Natural fabrics are tested and cleaned with controlled moisture so covers keep their fit.',
      },
      {
        title: 'Guest Beds for Visiting Family',
        text: 'When relatives come to stay,',
        linkText: 'mattress cleaning',
        linkHref: 'https://iqoracleaningservices.com/mattress-cleaning-services/',
        linkSuffix: ' freshens the guest bed in the same visit, from $89 for a single to $119 for a king.',
      },
      {
        title: '7-Day Re-Treat Guarantee',
        text: 'If a treated spot reappears within 7 days, we come back to re-treat it free.',
      },
    ],
    processHeading: 'How We Clean Upholstery in Anaheim Homes',
    process: [
      {
        title: 'Walkthrough and Spot Test',
        text: 'We check care codes, ask what caused each stain, and test the fabric in a hidden area.',
      },
      {
        title: 'Vacuuming and Pre-Treatment',
        text: 'Dried mud, crumbs, and pet hair are removed, then stains and odor sources are pre-treated.',
      },
      {
        title: 'Extraction and Rinse',
        text: 'Each piece is cleaned with controlled moisture and rinsed thoroughly, so sugar and residue don’t stay behind.',
      },
      {
        title: 'Grooming and Ready Time',
        text: 'We groom the fabric for even drying and tell you when the sofa is ready for family and pets again.',
      },
    ],
    pricingHeading: 'Upholstery Cleaning Prices in Anaheim',
    pricingIntro:
      'A U-shaped sectional with four upholstered dining chairs comes to $300, a three-seat sofa is $87, and a loveseat is $149. Anaheim pays the same ',
    pricingLinkText: 'upholstery and carpet cleaning prices',
    pricingLinkHref: 'https://iqoracleaningservices.com/cleaning-services-pricing/',
    pricingOutro: ' as Los Angeles, and your total is confirmed before any cleaning starts.',
    pricingChecklist: [
      'Price confirmed before work starts',
      'No travel fees',
      'No hourly charges',
    ],
    pricingRows: UPHOLSTERY_CLEANING_PAGE.pricingRows,
    areasHeading: 'Upholstery Cleaning Across Anaheim and Nearby Cities',
    hideCityCards: true,
    hideRelated: true,
    areasParagraphs: [
      [
        {
          text: 'Within Anaheim, we clean sofas and chairs in Anaheim Hills, the Colony District, West Anaheim, East Anaheim, the Platinum Triangle, and the area around the Anaheim Resort. Family homes, townhomes, and apartments all get the same service.',
        },
      ],
      [
        { text: 'Just south, historic homes in French Park and Floral Park share Anaheim’s patterned fabrics and well-used family sofas, which shape ' },
        {
          linkText: 'upholstery cleaning in Santa Ana',
          href: 'https://iqoracleaningservices.com/upholstery-cleaning-services-in-santa-ana/',
        },
        { textAfter: '.' },
      ],
      [
        { text: 'Further south, newer homes with light-colored and performance fabrics make ' },
        {
          linkText: 'upholstery cleaning in Irvine',
          href: 'https://iqoracleaningservices.com/upholstery-cleaning-services-in-irvine/',
        },
        { textAfter: ' more about keeping newer furniture looking its best.' },
      ],
    ],
    faqHeading: 'Anaheim Upholstery Cleaning FAQs',
    faqs: [
      {
        q: 'Which Anaheim neighborhoods do you serve for upholstery cleaning?',
        a: 'We clean sofas and upholstery throughout Anaheim, including Anaheim Hills, the Colony District, West Anaheim, East Anaheim, the Platinum Triangle, and the area around the Anaheim Resort. Send us your address if you’re unsure.',
      },
      {
        q: 'Can you remove melted ice cream from a sofa?',
        a: 'Usually, yes. Ice cream combines milk proteins, fat, and sugar, and can sour if it’s left to dry. Scoop up what you can and blot with cool water. We use enzyme pre-treatment for the dairy and rinse out the sugar so the spot doesn’t turn sticky.',
      },
      {
        q: 'How much does it cost to clean a sectional and four dining chairs?',
        a: 'A U-shaped sectional is $200, and upholstered dining chairs are $25 each, so the set comes to $300. Adding Scotchgard protection is $30 per seat. Your exact total is confirmed with you before any cleaning starts, never by the hour.',
      },
      {
        q: 'Can you remove cooking smells from a sofa?',
        a: 'Usually, yes. Frying and spices release oily vapor that settles into upholstery, especially near open kitchens. Cleaning removes that oily film along with the smell. Running a range hood while cooking helps keep the smell from building up again.',
      },
      {
        q: 'Can you remove a sticky soda spill from a sofa?',
        a: 'Yes. Soda leaves sugar behind that turns sticky and attracts dirt, and colas can leave a brown tint. Blot with cool water as soon as possible. We pre-treat the sugar and any dye, then rinse thoroughly so the spot doesn’t stay sticky.',
      },
      {
        q: 'Can you remove nail polish from a sofa?',
        a: 'Sometimes. Nail polish dries hard and bonds to fibers, and acetone can dissolve some fabrics. Don’t use remover on the sofa yourself. We test a hidden area, then use a fabric-safe solvent. Small, fresh spots usually lighten or come out.',
      },
      {
        q: 'Will my sofa shrink after cleaning?',
        a: 'Not with the right method. Shrinking happens when natural fabrics like cotton or linen are over-wet or dried too slowly. We check the care code, test first, and use controlled moisture, so the fabric keeps its fit on the cushions and frame.',
      },
      {
        q: 'Can you remove the chemical smell from a new sofa?',
        a: 'Partly. New furniture often releases odors from foam, glues, and fabric finishes, which fade over weeks as the materials air out. Cleaning the fabric can help, but most of the smell comes from inside. Fresh airflow is often the best fix.',
      },
      {
        q: 'How should I prepare my sofa before you arrive?',
        a: 'Remove blankets, throw pillows, toys, and anything stored under the cushions, and clear a small path around the sofa. Keep pets in another room during the visit. If you’ve used any cleaners on stains, let us know which ones when we arrive.',
      },
      {
        q: 'Can you remove muddy paw prints from a sofa?',
        a: 'Yes. Let the mud dry completely, then vacuum off as much as possible, since wet mud smears deeper. We pre-treat the remaining soil and extract it. Red clay soil can tint light fabric, so it may need a second pass to fully remove.',
      },
    ],
    ctaTitle: 'Book Upholstery Cleaning in Anaheim Today',
    ctaIntro:
      'Send us a photo of your sofa or chairs and tell us about any spills or odors, and we’ll confirm your exact price before any work begins.',
    ctaHideLink: true,
    ctaActionsMode: 'whatsapp-call',
    ctaTrustBadges: [
      'Same prices as LA',
      'No travel fees',
      '7-day re-treat guarantee',
    ],
  },
  'huntington-beach': {
    title: 'Upholstery Cleaning in Huntington Beach | IQORA Cleaning',
    description:
      'Upholstery cleaning in Huntington Beach from $29 per seat, for beach-house sofas and sectionals. Surf wax, tar, and bike grease removed with careful testing.',
    heroBadge: 'Beach-house sofas',
    breadcrumbServiceLabel: 'Upholstery Cleaning',
    heroCtaMode: 'whatsapp-call',
    trustStrip: [
      'Wax and tar removal',
      'No travel fees',
      'Same-day appointments',
      '7-day re-treat guarantee',
    ],
    introBadge: 'Huntington Beach upholstery cleaning',
    introHeading: 'Upholstery Cleaning Services in Huntington Beach',
    intro:
      'In Huntington Beach, the beach comes home with you. Surf wax melts into sofa cushions on warm afternoons, tar from the sand rides in on feet and towels, and bike chain grease ends up on the arm of the couch after a ride along the coast. Homes in Downtown, Seacliff, and Huntington Harbour also face salty, sandy air that settles into fabric and slowly wears it down.',
    introSecondarySegments: [
      { text: 'IQORA’s ' },
      {
        linkText: 'sofa and upholstery cleaning',
        href: 'https://iqoracleaningservices.com/upholstery-cleaning-services/',
      },
      {
        textAfter:
          ' uses solvent-safe spotters on wax, tar, and grease, then rinses out the salt and fine sand that ocean air leaves behind. Beach-house sofas made with outdoor-grade fabric are cleaned too, along with the arm caps that collect sunscreen and body oils.',
      },
    ],
    ownerNote:
      'Owner Gurbaj Singh has spent 5 years cleaning upholstery in Southern California homes, including beach houses where surf wax and sand are part of everyday life.',
    priceSummary: '$29 per seat',
    imageAlt: 'Beach house sofa cleaning in Huntington Beach by IQORA Cleaning Services',
    benefitsHeading: 'What’s Included in Every Huntington Beach Upholstery Cleaning',
    benefits: [
      {
        title: 'Wax, Tar, and Grease Removal',
        text: 'Surf wax, beach tar, and bike grease get solvent-safe treatment before extraction, without heat.',
      },
      {
        title: 'Salt and Sand Rinse',
        text: 'Fine sand and salt from sea air are vacuumed and rinsed out before they wear down the fibers.',
      },
      {
        title: 'Outdoor-Grade Fabric Care',
        text: 'Indoor sofas made with solution-dyed acrylic are cleaned like any indoor upholstery, inside your home.',
      },
      {
        title: 'Arm Caps Included',
        text: 'Arm caps and armrest covers are cleaned with the sofa at no extra charge, so everything matches.',
      },
      {
        title: 'Sandy Area Rugs',
        text: 'Rugs near sliding doors catch the most sand in a beach home, and',
        linkText: 'area rug cleaning',
        linkHref: 'https://iqoracleaningservices.com/area-rug-cleaning-services/',
        linkSuffix: ' is $60 when the rug is cleaned in the same visit as your sofa.',
      },
      {
        title: '7-Day Re-Treat Guarantee',
        text: 'If a treated spot reappears within 7 days, we come back to re-treat it free.',
      },
    ],
    processHeading: 'How We Clean Upholstery in Huntington Beach Homes',
    process: [
      {
        title: 'Inspection and Spot Test',
        text: 'We check care codes, note wax, tar, and grease spots, and test each fabric in a hidden area.',
      },
      {
        title: 'Deep Vacuuming',
        text: 'Cushions are lifted and seams vacuumed to remove sand before any moisture touches the fabric.',
      },
      {
        title: 'Spotting and Extraction',
        text: 'Wax, tar, and grease are dissolved with solvent-safe spotters, then the fabric is cleaned and rinsed.',
      },
      {
        title: 'Grooming and Drying',
        text: 'We groom the fabric for even drying and give you tips for drying it on cool, damp coastal days.',
      },
    ],
    pricingHeading: 'Upholstery Cleaning Prices in Huntington Beach',
    pricingIntro:
      'A U-shaped sectional is $200, and adding Scotchgard to a six-seat sectional brings the total to $380, while a three-seat sofa is $87. Huntington Beach homes pay the same ',
    pricingLinkText: 'upholstery and carpet cleaning prices',
    pricingLinkHref: 'https://iqoracleaningservices.com/cleaning-services-pricing/',
    pricingOutro: ' as Los Angeles, and your total is confirmed before any cleaning starts.',
    pricingChecklist: [
      'Price confirmed before work starts',
      'No travel fees',
      'No hourly charges',
    ],
    pricingRows: UPHOLSTERY_CLEANING_PAGE.pricingRows,
    areasHeading: 'Upholstery Cleaning Across Huntington Beach and Nearby Cities',
    hideCityCards: true,
    hideRelated: true,
    areasParagraphs: [
      [
        {
          text: 'We clean sofas and chairs throughout Huntington Beach, including Huntington Harbour, Downtown, Seacliff, Sunset Beach, Southeast Huntington Beach, Central Park, and the Bolsa Chica area. Beach cottages, waterfront homes, and condos all get the same service.',
        },
      ],
      [
        { text: 'Up the coast, bungalow sofas and recliners that turn gray from fine soil keep ' },
        {
          linkText: 'upholstery cleaning in Long Beach',
          href: 'https://iqoracleaningservices.com/upholstery-cleaning-services-in-long-beach/',
        },
        { textAfter: ' focused on bringing back each fabric’s real color.' },
      ],
      [
        { text: 'A short drive inland, newer sofas with light fabrics and worn factory finishes shape ' },
        {
          linkText: 'upholstery cleaning in Irvine',
          href: 'https://iqoracleaningservices.com/upholstery-cleaning-services-in-irvine/',
        },
        { textAfter: '.' },
      ],
    ],
    faqHeading: 'Huntington Beach Upholstery Cleaning FAQs',
    faqs: [
      {
        q: 'Which Huntington Beach neighborhoods do you serve for upholstery cleaning?',
        a: 'We clean sofas and upholstery throughout Huntington Beach, including Huntington Harbour, Downtown, Seacliff, Sunset Beach, Southeast Huntington Beach, Central Park, and the Bolsa Chica area. Send us your address if you’re unsure.',
      },
      {
        q: 'Can you remove surf wax from a sofa?',
        a: 'Usually, yes. Surf wax melts into fabric on warm days and holds sand and dirt. We gently lift what’s on the surface, then use a solvent-safe spotter to break down the waxy residue before extraction. Avoid heat or ironing, which spreads it deeper.',
      },
      {
        q: 'Can you remove beach tar from upholstery?',
        a: 'Often, yes. Tar from the beach sticks to feet and towels, then ends up on sofa cushions. We loosen it with a solvent-safe product, lift it gently, and clean the area. Small spots usually come out fully, while larger smears may need extra work.',
      },
      {
        q: 'How much does it cost to clean a sectional and add Scotchgard?',
        a: 'A U-shaped sectional is $200, and Scotchgard protection is $30 per seat. For a six-seat sectional, protection adds $180, bringing the total to $380. We count the seats together with you and confirm your exact price before we start.',
      },
      {
        q: 'Can you clean an indoor sofa made with outdoor-grade fabric?',
        a: 'Yes. Solution-dyed acrylic fabrics, often used in beach homes, resist fading and water stains and clean well. They still collect oily soil and sand, so we pre-treat, extract, and rinse them like any indoor sofa, with the cushions staying inside.',
      },
      {
        q: 'Can you remove barbecue sauce stains from a sofa?',
        a: 'Usually, yes. Barbecue sauce combines tomato, sugar, oil, and sometimes smoke coloring, so we pre-treat for each before extraction. Fresh stains come out well. Scrape off the excess, blot with cool water, and avoid heat, which can set the color.',
      },
      {
        q: 'Does ocean air make upholstery wear out faster?',
        a: 'It can. Salt and fine sand carried on sea air settle into fabric, and sitting grinds them against the fibers, slowly wearing them down. Regular vacuuming and a professional cleaning every 12 to 18 months help remove that buildup before it causes damage.',
      },
      {
        q: 'Do you clean sofa arm caps and armrest covers?',
        a: 'Yes. Arm caps and armrest covers collect body oils, food, and sunscreen faster than the rest of the sofa. We clean them along with the sofa at no extra charge, so they match the arms underneath instead of looking darker or lighter afterward.',
      },
      {
        q: 'Can you remove bike chain grease from a sofa?',
        a: 'Usually, yes. Chain grease is oily and full of black metal particles, so we lift what we can, then use a degreasing pre-treatment before extraction. Avoid rubbing, which spreads the black residue, and let us know how long it’s been there.',
      },
      {
        q: 'Can you clean my sofa before guests arrive this weekend?',
        a: 'Usually, yes. We work Monday to Friday, 9 AM to 5 PM, so booking a Thursday or Friday visit gives the sofa time to dry before weekend guests. Same-day appointments are often available, so message us as early in the week as you can.',
      },
    ],
    ctaTitle: 'Book Upholstery Cleaning in Huntington Beach Today',
    ctaIntro:
      'Send us a photo of your sofa and tell us about any wax, tar, or grease spots, and we’ll confirm your exact price before any work begins.',
    ctaHideLink: true,
    ctaActionsMode: 'whatsapp-call',
    ctaTrustBadges: [
      'Same prices as LA',
      'No travel fees',
      '7-day re-treat guarantee',
    ],
  },
  'long-beach': {
    title: 'Long Beach Upholstery Cleaning Services | IQORA Cleaning',
    description:
      'Upholstery cleaning in Long Beach from $29 per seat, for bungalow sofas, recliners, and canvas slipcovers. Gray, dingy fabric brightened, with prices upfront.',
    heroBadge: 'Bungalows to beach condos',
    breadcrumbServiceLabel: 'Upholstery Cleaning',
    heroCtaMode: 'whatsapp-call',
    trustStrip: [
      'Dingy fabric brightened',
      'Prices set upfront',
      'Same-day appointments',
      '7-day re-treat guarantee',
    ],
    introBadge: 'Long Beach upholstery cleaning',
    introHeading: 'Upholstery Cleaning Services in Long Beach',
    intro:
      'Long Beach furniture lives in very different homes. Craftsman bungalows in California Heights and Bixby Knolls are often furnished with canvas-covered sofas and well-loved recliners. Beach cottages in Belmont Shore and Naples deal with sand and salty air, and apartments in Alamitos Beach and Wrigley put a single sofa through daily use. A common complaint links them all: the sofa has turned gray, even though it gets vacuumed every week.',
    introSecondarySegments: [
      { text: 'IQORA’s ' },
      {
        linkText: 'sofa and upholstery cleaning',
        href: 'https://iqoracleaningservices.com/upholstery-cleaning-services/',
      },
      {
        textAfter:
          ' pre-treats the film of fine soil and body oils that vacuuming leaves behind, then rinses it out with controlled moisture, so the fabric’s real color comes back. Every piece is priced before we start, and same-day or next-day appointments are often available from Los Altos to Bluff Park.',
      },
    ],
    ownerNote:
      'Owner Gurbaj Singh has spent 5 years cleaning upholstery in Southern California homes, from beach cottages in Naples to family homes in Los Altos.',
    priceSummary: '$29 per seat',
    imageAlt: 'Sofa and recliner cleaning in a Long Beach bungalow by IQORA Cleaning Services',
    benefitsHeading: 'What’s Included in Every Long Beach Upholstery Cleaning',
    benefits: [
      {
        title: 'Deep Soil and Oil Removal',
        text: 'Pre-treatment breaks down the gray film of fine soil and body oils that vacuuming can’t reach.',
      },
      {
        title: 'Canvas and Cotton Care',
        text: 'Heavy cotton and canvas get controlled moisture and an acid rinse to prevent shrinking and browning.',
      },
      {
        title: 'Food, Drink, and Makeup Stains',
        text: 'Beer, chocolate, lipstick, and blood each get a pre-treatment matched to the stain before extraction.',
      },
      {
        title: 'Tight-Back Sofa Cleaning',
        text: 'Attached back cushions and tufted areas are cleaned in place, with moisture kept low so the filling dries fast.',
      },
      {
        title: 'Leather Recliners Too',
        text: 'Many family rooms pair a fabric sofa with a leather recliner, and',
        linkText: 'leather couch cleaning',
        linkHref: 'https://iqoracleaningservices.com/leather-couch-cleaning-services/',
        linkSuffix: ' cleans and conditions it at $40 per seat in the same visit.',
      },
      {
        title: '7-Day Re-Treat Guarantee',
        text: 'If a treated spot reappears within 7 days, we come back to re-treat it free.',
      },
    ],
    processHeading: 'How We Clean Upholstery in Long Beach Homes',
    process: [
      {
        title: 'Walkthrough and Fabric Check',
        text: 'We check each piece’s care code, note stains and worn areas, and confirm your total before starting.',
      },
      {
        title: 'Vacuuming and Pre-Treatment',
        text: 'Sand, crumbs, and dust are vacuumed out, then soil and stains are pre-treated with the right products.',
      },
      {
        title: 'Controlled Extraction',
        text: 'The fabric is cleaned and rinsed with enough moisture to lift grime, but not enough to soak the cushions.',
      },
      {
        title: 'Grooming and Final Look',
        text: 'We groom the fabric for even drying and walk through the results with you before we leave.',
      },
    ],
    pricingHeading: 'Upholstery Cleaning Prices in Long Beach',
    pricingIntro:
      'A loveseat with two recliners comes to $309, since recliners are $80 each alongside other furniture, and a three-seat sofa is $87. Every price is taken from our ',
    pricingLinkText: 'published upholstery and carpet cleaning rates',
    pricingLinkHref: 'https://iqoracleaningservices.com/cleaning-services-pricing/',
    pricingOutro: ', with your total confirmed before any cleaning starts.',
    pricingChecklist: [
      'Price confirmed before work starts',
      'No hourly charges',
      'Same-day or next-day appointments',
    ],
    pricingRows: UPHOLSTERY_CLEANING_PAGE.pricingRows,
    areasHeading: 'Upholstery Cleaning Across Long Beach and Nearby Cities',
    hideCityCards: true,
    hideRelated: true,
    areasParagraphs: [
      [
        {
          text: 'Within Long Beach, we clean sofas and chairs in Belmont Shore, Naples, Bixby Knolls, California Heights, Los Altos, Alamitos Beach, Bluff Park, and Wrigley. Street parking near the beach can be tight, so we plan extra time for it and never charge for travel.',
        },
      ],
      [
        { text: 'Just west, single-story family homes with sectionals, recliners, and dogs make ' },
        {
          linkText: 'upholstery cleaning in Torrance',
          href: 'https://iqoracleaningservices.com/upholstery-cleaning-services-in-torrance/',
        },
        { textAfter: ' mostly about pet hair, food spills, and odors.' },
      ],
      [
        { text: 'Down the coast, surf gear, sandy towels, and damp ocean air shape how ' },
        {
          linkText: 'upholstery cleaning in Huntington Beach',
          href: 'https://iqoracleaningservices.com/upholstery-cleaning-services-in-huntington-beach/',
        },
        { textAfter: ' handles sofas near the sand.' },
      ],
    ],
    faqHeading: 'Long Beach Upholstery Cleaning FAQs',
    faqs: [
      {
        q: 'Which Long Beach neighborhoods do you serve for upholstery cleaning?',
        a: 'We clean sofas and upholstery throughout Long Beach, including Belmont Shore, Naples, Bixby Knolls, California Heights, Los Altos, Alamitos Beach, Bluff Park, and Wrigley. Send us your address if you’re not sure we cover your street.',
      },
      {
        q: 'Why does my sofa look gray even after vacuuming?',
        a: 'Vacuuming removes loose dust, but fine soil, body oils, and airborne grime bond to the fibers and dull the color over time. Hot water extraction with pre-treatment breaks that film down and rinses it out, which is why sofas often look a shade lighter afterward.',
      },
      {
        q: 'Can you clean a canvas or cotton duck sofa?',
        a: 'Yes. Heavy cotton canvas is durable but can shrink or brown if it’s over-wet. We check the care code, test a hidden area, and clean with controlled moisture and an acid rinse, then groom the fabric so it dries evenly without rings.',
      },
      {
        q: 'Can you remove beer stains from a sofa?',
        a: 'Usually, yes. Beer leaves a sticky, light-brown stain and a sour smell as it dries, and darker beers can tint light fabric. Fresh spills come out well with pre-treatment and extraction. Blot a spill right away and avoid rubbing it deeper.',
      },
      {
        q: 'How much does it cost to clean two recliners and a loveseat?',
        a: 'A loveseat is $149, and recliners are $80 each when cleaned with other furniture, so the set comes to $309. A single recliner on its own is $120, and Scotchgard protection is $30 per seat. Your exact total is confirmed before any cleaning starts.',
      },
      {
        q: 'Can you remove lipstick from a sofa?',
        a: 'Usually, yes. Lipstick combines oils, waxes, and dyes, so it needs a solvent-safe pre-treatment rather than water alone. Avoid rubbing, which spreads the color. Most lipstick marks come out, though deep reds on light fabric may lighten rather than vanish.',
      },
      {
        q: 'Can you clean a sofa with attached back cushions?',
        a: 'Yes. Attached or tight-back cushions can’t be removed, so we clean them in place, working into the seams and tufted areas carefully. We keep moisture controlled so the filling inside doesn’t stay damp, and groom the fabric for even drying.',
      },
      {
        q: 'Can you remove chocolate stains from a sofa?',
        a: 'Usually, yes. Chocolate leaves both a brown dye and a greasy residue, so we gently lift any solid pieces, then pre-treat for the oils before extraction. Avoid hot water or heat at home, which can set the stain deeper into the fabric.',
      },
      {
        q: 'Where will you park for an appointment in Belmont Shore?',
        a: 'Street parking in Belmont Shore and Naples can be tight, so we plan extra time to find a spot near your home. If your street has permit parking or meters, let us know when booking, and a guest pass or driveway space helps if you have one.',
      },
      {
        q: 'Can you remove blood stains from upholstery?',
        a: 'Often, yes. Blood is a protein stain, so it should only be blotted with cold water, since heat sets it. We use enzyme pre-treatment to break it down before extraction. Fresh spots come out best, while older dried stains may lighten rather than vanish.',
      },
    ],
    ctaTitle: 'Book Upholstery Cleaning in Long Beach Today',
    ctaIntro:
      'Send us a photo of your sofa or recliner and tell us about any stains, and we’ll confirm your exact price before any work begins.',
    ctaHideLink: true,
    ctaActionsMode: 'whatsapp-call',
    ctaTrustBadges: [
      'Prices set upfront',
      'No travel fees',
      '7-day re-treat guarantee',
    ],
  },
  torrance: {
    title: 'Upholstery Cleaning in Torrance, CA | Sofa Cleaning | IQORA',
    description:
      'Upholstery cleaning in Torrance from $29 per seat, for family sofas, recliners, and dining chairs. Pet hair, spills, and odors handled, with prices set upfront',
    heroBadge: 'South Bay family homes',
    breadcrumbServiceLabel: 'Upholstery Cleaning',
    heroCtaMode: 'whatsapp-call',
    trustStrip: [
      'Pet odor treatment',
      'Prices set upfront',
      'Same-day appointments',
      '7-day re-treat guarantee',
    ],
    introBadge: 'Torrance upholstery cleaning',
    introHeading: 'Upholstery Cleaning Services in Torrance',
    intro:
      'Torrance is a city of family homes, and family furniture works hard. Sectionals in the ranch houses of Southwood and West Torrance hold movie nights, dog naps, and after-school snacks, while a favorite recliner slowly collects sweat and body oils in the headrest. Upholstered dining chairs around a big family table see their share of spills too, and homes near the Hollywood Riviera add a little beach sand to the mix.',
    introSecondarySegments: [
      { text: 'IQORA’s ' },
      {
        linkText: 'family-friendly sofa and upholstery cleaning',
        href: 'https://iqoracleaningservices.com/upholstery-cleaning-services/',
      },
      {
        textAfter:
          ' works through pet hair, food, vomit, and odors with treatments matched to each stain, and the price for every piece is set before we start. Same-day or next-day appointments are often available from Old Torrance to Walteria.',
      },
    ],
    ownerNote:
      'Owner Gurbaj Singh has spent 5 years cleaning upholstery in Southern California homes, and South Bay family rooms with a sectional, a recliner, and a dog are a regular part of his week.',
    priceSummary: '$29 per seat',
    imageAlt: 'Family sectional and recliner cleaning in a Torrance home by IQORA Cleaning Services',
    benefitsHeading: 'What’s Included in Every Torrance Upholstery Cleaning',
    benefits: [
      {
        title: 'Pet Hair Removal',
        text: 'Woven-in dog and cat hair is loosened with a rubber brush and vacuumed out before any cleaning begins.',
      },
      {
        title: 'Recliner Freshening',
        text: 'Headrests, arms, and seats get pre-treatment for sweat and body oils, so the whole chair smells fresh again.',
      },
      {
        title: 'Food, Juice, and Vomit Treatment',
        text: 'Enzyme and dye-specific pre-treatments break down kids’ and pets’ messes before extraction.',
      },
      {
        title: 'Dining Chair Cleaning',
        text: 'Upholstered dining chairs are cleaned seat and back at $25 each, with wood frames kept dry.',
      },
      {
        title: 'Rugs in the Family Room',
        text: 'The rug under the coffee table takes the same spills as the sectional, and',
        linkText: 'area rug cleaning',
        linkHref: 'https://iqoracleaningservices.com/area-rug-cleaning-services/',
        linkSuffix: ' is $60 when it’s added to an upholstery visit.',
      },
      {
        title: '7-Day Re-Treat Guarantee',
        text: 'If a treated spot reappears within 7 days, we come back to re-treat it free.',
      },
    ],
    processHeading: 'How We Clean Upholstery in Torrance Homes',
    process: [
      {
        title: 'Walkthrough and Price Confirmation',
        text: 'We look at every piece, note stains, tears, and pet damage, and confirm your total before starting.',
      },
      {
        title: 'Hair and Debris Removal',
        text: 'Pet hair, crumbs, and sand are brushed and vacuumed from cushions, seams, and the deck below.',
      },
      {
        title: 'Pre-Treatment and Extraction',
        text: 'Each stain is pre-treated with the right product, then the fabric is cleaned with controlled moisture.',
      },
      {
        title: 'Grooming and Care Tips',
        text: 'We groom the fabric for even drying and show you how to rotate cushions so they wear evenly.',
      },
    ],
    pricingHeading: 'Upholstery Cleaning Prices in Torrance',
    pricingIntro:
      'A three-seat sofa with six upholstered dining chairs comes to $237, and a U-shaped sectional is $200. A recliner is $120 on its own or $80 with other furniture. Each figure comes from our ',
    pricingLinkText: 'published upholstery and carpet cleaning prices',
    pricingLinkHref: 'https://iqoracleaningservices.com/cleaning-services-pricing/',
    pricingOutro: ', confirmed with you before any cleaning starts.',
    pricingChecklist: [
      'Price confirmed before work starts',
      'No hourly charges',
      'Same-day or next-day appointments',
    ],
    pricingRows: UPHOLSTERY_CLEANING_PAGE.pricingRows,
    areasHeading: 'Upholstery Cleaning Across Torrance and Nearby Cities',
    hideCityCards: true,
    hideRelated: true,
    areasParagraphs: [
      [
        {
          text: 'Within Torrance, we clean sofas and chairs in Old Torrance, North Torrance, West Torrance, Walteria, Southwood, Seaside, the Hollywood Riviera, and El Prado. Single-story ranch homes, townhomes, and condos near Del Amo all get the same family-friendly service.',
        },
      ],
      [
        { text: 'A short drive east, older bungalows and duplexes with well-used family furniture keep ' },
        {
          linkText: 'upholstery cleaning in Long Beach',
          href: 'https://iqoracleaningservices.com/upholstery-cleaning-services-in-long-beach/',
        },
        { textAfter: ' focused on stains, odors, and fabrics that have seen years of daily life.' },
      ],
      [
        { text: 'Further north, velvet and microfiber sofas in homes with young kids make ' },
        {
          linkText: 'upholstery cleaning in Culver City',
          href: 'https://iqoracleaningservices.com/upholstery-cleaning-services-in-culver-city/',
        },
        { textAfter: ' a lot about coffee, marker, and potty training accidents.' },
      ],
    ],
    faqHeading: 'Torrance Upholstery Cleaning FAQs',
    faqs: [
      {
        q: 'Which Torrance neighborhoods do you serve for upholstery cleaning?',
        a: 'We clean sofas and upholstery throughout Torrance, including Old Torrance, North Torrance, West Torrance, Walteria, Southwood, Seaside, the Hollywood Riviera, and El Prado. Send us your address if you’re not sure we cover your street.',
      },
      {
        q: 'How much does it cost to clean a sofa and six dining chairs?',
        a: 'A three-seat sofa is $87 and upholstered dining chairs are $25 each, so a sofa with six chairs comes to $237. Adding Scotchgard protection is $30 per seat. Your total is confirmed before we start, and nothing is charged by the hour.',
      },
      {
        q: 'Can you remove pet hair woven into sofa fabric?',
        a: 'Mostly, yes. Short, stiff dog and cat hairs can weave into textured fabric and resist a regular vacuum. We loosen them with a rubber brush and vacuum before cleaning, and extraction lifts more. Regular brushing at home keeps it from building up.',
      },
      {
        q: 'Can you clean vomit from a sofa?',
        a: 'Yes. Vomit from kids or pets contains acids and proteins that can stain and smell. Scoop up what you can, blot gently, and avoid household cleaners. We use enzyme pre-treatment to break down the residue and odor, then rinse it out of the fabric.',
      },
      {
        q: 'Can you remove sweat and body odor from a recliner?',
        a: 'Usually, yes. Recliners are often one person’s favorite seat, so sweat and body oils build up in the headrest, arms, and seat. Pre-treatment breaks down the oils behind the smell, and cleaning freshens the whole chair rather than just the stained spots.',
      },
      {
        q: 'Should I rotate my sofa cushions after cleaning?',
        a: 'Yes. Flipping and rotating loose cushions every few weeks spreads out the wear, so one favorite seat doesn’t sag or darken faster than the others. It’s also worth fluffing the cushions while they finish drying so they keep their shape.',
      },
      {
        q: 'How often should a family sofa be cleaned?',
        a: 'For a sofa used daily by kids or pets, every 12 to 18 months keeps body oils and dirt from building up and wearing the fabric. Sofas in quieter homes can usually go 18 to 24 months. Spills and accidents are best treated as soon as they happen.',
      },
      {
        q: 'Can you clean a sofa with a tear or a loose seam?',
        a: 'Usually, yes. We clean carefully around the damaged area so it doesn’t get worse, and we’ll point it out before we start. Cleaning won’t repair a tear or seam, so for larger damage, it may be worth having an upholsterer fix it first.',
      },
      {
        q: 'Can you remove juice and popsicle stains from a sofa?',
        a: 'Usually, yes. Red and purple juices and popsicles contain dyes that can set into fabric. Fresh stains come out well with pre-treatment and extraction. Older dye stains may need a second treatment and sometimes lighten rather than fully disappear.',
      },
      {
        q: 'Can you clean a sofa stained by a leaking window or AC unit?',
        a: 'Often, yes. Water from a leak can leave brown rings as it dries, pulling dirt and color to the edges. We treat and clean the whole panel evenly so the ring blends in. If the cushion stayed wet for days, we’ll check for mildew first.',
      },
    ],
    ctaTitle: 'Book Upholstery Cleaning in Torrance Today',
    ctaIntro:
      'Tell us which sofas, recliners, and chairs need cleaning, or send a photo, and we’ll confirm your exact price before any work begins.',
    ctaHideLink: true,
    ctaActionsMode: 'whatsapp-call',
    ctaTrustBadges: [
      'Pet odor treatment',
      'No travel fees',
      '7-day re-treat guarantee',
    ],
  },
  'santa-monica': {
    title: 'Upholstery Cleaning in Santa Monica, CA | IQORA Cleaning',
    description:
      'Upholstery cleaning in Santa Monica from $29 per seat, for linen sofas, beach sand, and musty coastal cushions. Fabric-tested, low-moisture, same-day visits.',
    heroBadge: 'Coastal homes & condos',
    breadcrumbServiceLabel: 'Upholstery Cleaning',
    heroCtaMode: 'whatsapp-call',
    trustStrip: [
      'Sand removed first',
      'Low-moisture cleaning',
      'Same-day appointments',
      '7-day re-treat guarantee',
    ],
    introBadge: 'Santa Monica upholstery cleaning',
    introHeading: 'Upholstery Cleaning in Santa Monica',
    intro:
      'Living close to the beach is hard on furniture. Sand from towels and swimsuits works into the seams of sofa cushions, salt water dries into white rings on the arms, and damp marine air keeps upholstery slightly humid in condos across Ocean Park and Mid-City. Linen and light cotton sofas, which suit Santa Monica’s relaxed style, also show sunscreen marks and sun fading faster than heavier fabrics.',
    introSecondarySegments: [
      { text: 'IQORA’s ' },
      {
        linkText: 'low-moisture sofa and upholstery cleaning',
        href: 'https://iqoracleaningservices.com/upholstery-cleaning-services/',
      },
      {
        textAfter:
          ' removes the sand before any water touches the fabric, tests linen and delicate weaves in a hidden spot, and leaves cushions only slightly damp, so they dry well even on gray, cool days. Same-day appointments are often available from Sunset Park to North of Montana.',
      },
    ],
    ownerNote:
      'Owner Gurbaj Singh has spent 5 years cleaning upholstery in Southern California homes, including beach condos where sand and salt reach every cushion.',
    priceSummary: '$29 per seat',
    imageAlt: 'Linen sofa cleaning in a Santa Monica beach condo by IQORA Cleaning Services',
    benefitsHeading: 'What’s Included in Every Santa Monica Upholstery Cleaning',
    benefits: [
      {
        title: 'Sand and Grit Removal',
        text: 'Seams, crevices, and the deck under the cushions are vacuumed thoroughly, so no sand is left to grind against the fabric.',
      },
      {
        title: 'Linen and Cotton Care',
        text: 'Natural fabrics are spot-tested and cleaned with low moisture and an acid rinse to prevent browning and water marks.',
      },
      {
        title: 'Salt and Sunscreen Treatment',
        text: 'White salt rings rinse out with warm water, and oily sunscreen marks get a solvent-safe pre-treatment before extraction.',
      },
      {
        title: 'Musty Odor Removal',
        text: 'Trapped body oils and dust that turn stale in humid coastal air are rinsed out of the fabric, taking the smell with them.',
      },
      {
        title: 'Guest Beds and Mattresses',
        text: 'Sand travels from beach bags to the bedroom too, and',
        linkText: 'mattress cleaning',
        linkHref: 'https://iqoracleaningservices.com/mattress-cleaning-services/',
        linkSuffix: ' for a queen bed is $99 when it’s added to the same visit as your sofa.',
      },
      {
        title: '7-Day Re-Treat Guarantee',
        text: 'If a treated spot reappears within 7 days, we come back to re-treat it free.',
      },
    ],
    processHeading: 'How We Clean Upholstery in Santa Monica Homes',
    process: [
      {
        title: 'Inspection and Spot Test',
        text: 'We check each fabric’s care code, note salt marks, sunscreen, and mildew, and test natural fabrics in a hidden area.',
      },
      {
        title: 'Deep Vacuuming',
        text: 'Cushions are lifted and every seam is vacuumed to pull out sand, grit, and crumbs before cleaning starts.',
      },
      {
        title: 'Pre-Treatment and Low-Moisture Cleaning',
        text: 'Stains are pre-treated, then the fabric is cleaned with controlled moisture suited to coastal drying conditions.',
      },
      {
        title: 'Grooming and Drying Advice',
        text: 'We groom the fabric for even drying and tell you how to speed it up with a fan, the AC, or open windows on a dry afternoon.',
      },
    ],
    pricingHeading: 'Upholstery Cleaning Prices in Santa Monica',
    pricingIntro:
      'A U-shaped sectional with an ottoman comes to $230, a three-seat sofa is $87, and a loveseat is $149. Each piece is priced from our ',
    pricingLinkText: 'standard upholstery and carpet cleaning price list',
    pricingLinkHref: 'https://iqoracleaningservices.com/cleaning-services-pricing/',
    pricingOutro: ', and your total is confirmed before any cleaning starts.',
    pricingChecklist: [
      'Price confirmed before work starts',
      'No hourly charges',
      'Same-day appointments often available',
    ],
    pricingRows: UPHOLSTERY_CLEANING_PAGE.pricingRows,
    areasHeading: 'Upholstery Cleaning Across Santa Monica and Nearby Cities',
    hideCityCards: true,
    hideRelated: true,
    areasParagraphs: [
      [
        {
          text: 'Within Santa Monica, we clean sofas and chairs in Ocean Park, Sunset Park, Mid-City, Wilshire Montana, North of Montana, the Pico neighborhood, and Downtown Santa Monica. Condos with tight parking and apartments without elevators are no problem, since our portable equipment is carried in by hand.',
        },
      ],
      [
        { text: 'A few miles inland, velvet sofas, microfiber sectionals, and busy family furniture make ' },
        {
          linkText: 'upholstery cleaning in Culver City',
          href: 'https://iqoracleaningservices.com/upholstery-cleaning-services-in-culver-city/',
        },
        { textAfter: ' about everyday spills, coffee, and kids’ accidents.' },
      ],
      [
        { text: 'Toward the hills, mohair, silk, and custom pieces in formal living rooms call for fabric-by-fabric testing, which is central to ' },
        {
          linkText: 'upholstery cleaning in Beverly Hills',
          href: 'https://iqoracleaningservices.com/upholstery-cleaning-services-in-beverly-hills/',
        },
        { textAfter: '.' },
      ],
    ],
    faqHeading: 'Santa Monica Upholstery Cleaning FAQs',
    faqs: [
      {
        q: 'Which Santa Monica neighborhoods do you serve for upholstery cleaning?',
        a: 'We clean sofas and upholstery throughout Santa Monica, including Ocean Park, Sunset Park, Mid-City, Wilshire Montana, North of Montana, the Pico neighborhood, and Downtown Santa Monica. Send us your address if you’re not sure we cover it.',
      },
      {
        q: 'Can you remove beach sand from sofa cushions?',
        a: 'Yes. Sand works into seams and under cushions, where it grinds against the fabric every time someone sits. We vacuum seams, crevices, and the deck under the cushions before cleaning, so the sand is gone before any moisture touches the fabric.',
      },
      {
        q: 'Can you clean a linen sofa?',
        a: 'Yes, with care. Linen can shrink, brown, or water-mark if it’s over-wet or dried slowly. We check the care code, test a hidden area, and use low moisture with an acid rinse to prevent browning, then groom the fabric so it dries evenly.',
      },
      {
        q: 'Why does my sofa smell musty in a home near the ocean?',
        a: 'Damp marine air keeps cushions slightly humid, especially in rooms with little sun or airflow, and trapped body oils and dust then start to smell stale. Cleaning removes that residue, and opening windows on dry afternoons helps keep it away.',
      },
      {
        q: 'How much does it cost to clean a sectional and an ottoman?',
        a: 'A U-shaped sectional is $200 and an ottoman is $30, so the pair comes to $230. Adding Scotchgard protection is $30 per seat. Your exact total is confirmed before any cleaning begins, and nothing is ever charged by the hour.',
      },
      {
        q: 'Can you remove sunscreen stains from a sofa?',
        a: 'Usually, yes. Sunscreen leaves oily, yellowish marks on sofa arms and cushions, and some formulas react with fabric over time. We pre-treat with a solvent-safe spotter before extraction. Older stains that have already yellowed may lighten rather than fully disappear.',
      },
      {
        q: 'Can you remove mildew spots from a sofa?',
        a: 'Sometimes. Cleaning removes surface mildew and its musty smell, but the dark spots can stain fibers permanently if they’ve been there for a while. If mildew has grown into the cushion foam, we’ll tell you honestly, since replacing the foam may be the better fix.',
      },
      {
        q: 'Can you remove white salt marks from upholstery?',
        a: 'Usually, yes. Wet swimsuits and towels leave white rings on sofa fabric when the salt water dries. Salt dissolves easily in warm water, so these marks normally rinse out completely with extraction, sometimes with a light pre-treatment first.',
      },
      {
        q: 'Will cleaning bring back color on a sun-faded sofa?',
        a: 'No. Sun fading is permanent color loss, so cleaning can’t restore it. Cleaning does remove the dull layer of dust and body oils that makes faded fabric look worse. Window film or rotating the sofa’s position helps slow further fading in sunny rooms.',
      },
      {
        q: 'How long does a sofa take to dry in a coastal home?',
        a: 'Most sofas dry in 2 to 6 hours, though cool, damp days near the beach can push that toward the longer end. Running a fan, the AC, or opening windows on a dry afternoon speeds drying, and we use low moisture so cushions don’t stay damp.',
      },
    ],
    ctaTitle: 'Book Upholstery Cleaning in Santa Monica Today',
    ctaIntro:
      'Send us a photo of your sofa and tell us about any sand, salt marks, or musty smells, and we’ll confirm your exact price before any work begins.',
    ctaHideLink: true,
    ctaActionsMode: 'whatsapp-call',
    ctaTrustBadges: [
      'Same-day appointments',
      'No travel fees',
      '7-day re-treat guarantee',
    ],
  },
  'los-angeles': {
    title: 'Upholstery Cleaning Services in Los Angeles | IQORA Cleaning',
    description:
      'Sofa and upholstery cleaning in Los Angeles from $29 per seat. Fabric-safe cleaning for sectionals, loveseats, and recliners, with prices confirmed upfront.',
    heroBadge: 'Our home base',
    breadcrumbServiceLabel: 'Upholstery Cleaning',
    heroCtaMode: 'whatsapp-call',
    trustStrip: [
      'Fabric code checked first',
      '2–6 hr typical drying',
      'Same-day appointments',
      '7-day re-treat guarantee',
    ],
    introBadge: 'Los Angeles upholstery cleaning',
    introHeading: 'Upholstery Cleaning Services in Los Angeles',
    intro:
      'In a city where many people live in apartments, the sofa does a lot of work. It’s the dining table on busy nights, the guest bed when friends stay over, the home office during the day, and the favorite napping spot for the dog. Over time, fabric soaks up body oils, food, and dust that a vacuum and a quick wipe can’t reach, and the darkening on the arms and seat cushions gets harder to ignore.',
    introSecondarySegments: [
      { text: 'IQORA cleans sofas, sectionals, loveseats, recliners, and dining chairs in homes across Los Angeles, checking each fabric’s cleaning code before using any product. Our ' },
      {
        linkText: 'fabric-safe upholstery cleaning process',
        href: 'https://iqoracleaningservices.com/upholstery-cleaning-services/',
      },
      {
        textAfter:
          ' uses controlled moisture, so cushions dry in a few hours instead of staying damp overnight. Being based in Los Angeles also means same-day appointments are often available across the city.',
      },
    ],
    ownerNote:
      'Owner Gurbaj Singh has spent 5 years cleaning upholstery in Los Angeles homes, from secondhand apartment couches to boucle sofas and sleeper sectionals.',
    priceSummary: '$29 per seat',
    imageAlt: 'Fabric sofa cleaning in a Los Angeles apartment by IQORA Cleaning Services',
    benefitsBadge: 'What you get',
    benefitsHeading: 'What’s Included in Every Los Angeles Upholstery Cleaning',
    benefits: [
      {
        title: 'Fabric Code Check',
        text: 'Every piece’s care tag is read before cleaning, so the method matches what boucle, linen, microfiber, or performance fabric can safely handle.',
      },
      {
        title: 'Crevice and Seam Vacuuming',
        text: 'Crumbs, dust, and pet hair are vacuumed from every seam and crevice first, since that’s where much of a sofa’s dirt is hiding.',
      },
      {
        title: 'Body Oil and Spill Pre-Treatment',
        text: 'Darkened arms, headrests, and seat cushions get pre-treatment that breaks down oils and spills before the main cleaning.',
      },
      {
        title: 'Leather Pieces Handled Separately',
        text: 'A leather recliner or sofa in the same room can’t be cleaned like fabric, so it’s cleaned and conditioned through our',
        linkText: 'leather couch cleaning',
        linkHref: 'https://iqoracleaningservices.com/leather-couch-cleaning-services/',
        linkSuffix: ' service in the same visit.',
      },
      {
        title: 'Controlled-Moisture Extraction',
        text: 'Just enough moisture lifts the soil, and thorough extraction removes it, so fabrics dry evenly without water rings.',
      },
      {
        title: '7-Day Re-Treat Guarantee',
        text: 'If a treated spot reappears within 7 days, we come back to re-treat it free.',
      },
    ],
    processBadge: 'Our process',
    processHeading: 'How We Clean Upholstery in Los Angeles Homes',
    process: [
      {
        title: 'Fabric Check and Inspection',
        text: 'We read each care tag, note stains, worn areas, and loose threads, and test a hidden spot on delicate or older fabrics.',
      },
      {
        title: 'Vacuuming and Pre-Treatment',
        text: 'Seams and crevices are vacuumed, then arms, headrests, and spills are pre-treated with products matched to the fabric.',
      },
      {
        title: 'Gentle Extraction',
        text: 'We clean with controlled moisture using an upholstery tool, lifting soil without soaking the cushions or padding.',
      },
      {
        title: 'Grooming and Drying',
        text: 'We brush the fabric so it dries evenly, then explain how to speed drying before the sofa goes back into daily use.',
      },
    ],
    pricingHeading: 'Upholstery Cleaning Prices in Los Angeles',
    pricingIntro:
      'A three-seat sofa and loveseat come to $236, a U-shaped sectional is $200, and dining chairs are $25 each. Every total follows our ',
    pricingLinkText: 'posted upholstery and carpet cleaning prices',
    pricingLinkHref: 'https://iqoracleaningservices.com/cleaning-services-pricing/',
    pricingOutro: '.',
    pricingChecklist: [
      'Price confirmed before work starts',
      'No hourly charges',
      'Same-day appointments often available',
    ],
    pricingRows: UPHOLSTERY_CLEANING_PAGE.pricingRows,
    areasBadge: 'Service areas',
    areasHeading: 'Upholstery Cleaning Across Los Angeles and Nearby Cities',
    hideCityCards: true,
    hideRelated: true,
    areasParagraphs: [
      [
        {
          text: 'We clean sofas and chairs throughout the city, from Hollywood, Los Feliz, and Silver Lake to Koreatown, Westwood, Venice, Eagle Rock, Highland Park, and San Pedro. Apartment sofas in older buildings are cleaned right where they sit, so there’s no need to move heavy furniture down narrow stairs.',
        },
      ],
      [
        { text: 'Just west of the city, many renters in compact apartments rely on a single sofa for everything, and ' },
        {
          linkText: 'upholstery cleaning in West Hollywood',
          href: 'https://iqoracleaningservices.com/upholstery-cleaning-services-in-west-hollywood/',
        },
        { textAfter: ' often focuses on pet hair and move-out freshening.' },
      ],
      [
        { text: 'To the southwest, family homes with playrooms and busy living rooms keep ' },
        {
          linkText: 'upholstery cleaning in Culver City',
          href: 'https://iqoracleaningservices.com/upholstery-cleaning-services-in-culver-city/',
        },
        { textAfter: ' centered on juice spills, crumbs, and kid-friendly products.' },
      ],
    ],
    faqBadge: 'Common questions',
    faqHeading: 'Los Angeles Upholstery Cleaning FAQs',
    faqs: [
      {
        q: 'Which Los Angeles neighborhoods do you serve for upholstery cleaning?',
        a: 'We clean sofas and upholstery throughout the city, including Hollywood, Los Feliz, Silver Lake, Echo Park, Koreatown, Mid-City, Westwood, Venice, Eagle Rock, Highland Park, Downtown, and San Pedro. Send us your address if you’re not sure we cover it.',
      },
      {
        q: 'How much does it cost to clean a sofa and loveseat in Los Angeles?',
        a: 'A three-seat fabric sofa costs $87 at $29 per seat, and a loveseat is $149, so the pair comes to $236. Adding Scotchgard protection to both is $30 per seat. Every price is confirmed with you before we start, with no hourly charges.',
      },
      {
        q: 'Should I clean a secondhand couch before using it?',
        a: 'Yes. A used couch from a marketplace or thrift store carries the previous owner’s body oils, spills, and dust. Check the seams and cushions for any signs of bed bugs before bringing it inside, then have it cleaned so it’s fresh before your family uses it.',
      },
      {
        q: 'Do you clean sofas in furnished rentals between guests?',
        a: 'Yes. Hosts and landlords with furnished apartments often book sofa and chair cleaning between guests or tenants, since upholstery holds odors and spills that a quick wipe can’t reach. Same-day appointments help when turnovers are tight.',
      },
      {
        q: 'Can you clean boucle upholstery?',
        a: 'Yes, with care. Boucle’s looped texture traps dust and crumbs deep in the loops and can fuzz or snag if scrubbed hard. We vacuum it thoroughly, use gentle, low-moisture cleaning, and groom the loops afterward so the fabric keeps its texture.',
      },
      {
        q: 'Can you clean performance fabric sofas?',
        a: 'Yes. Performance fabrics are made to resist stains, but they still collect body oils, dust, and odors over time. They clean up well with water-based methods, and cleaning removes the oily film that slowly makes even stain-resistant fabric look dull.',
      },
      {
        q: 'Can you clean a sleeper sofa and its mattress?',
        a: 'Yes. The sofa is cleaned like any other, priced per seat, and the pull-out mattress can be cleaned in the same visit at our mattress rates by size. Sleeper mattresses often get forgotten, so cleaning both refreshes the guest bed at the same time.',
      },
      {
        q: 'Can you clean tufted sofas with buttons?',
        a: 'Yes. Tufted and button-back sofas trap dust and crumbs in every fold around the buttons. We vacuum each tuft first, then clean carefully around the buttons so we don’t loosen their threads or over-wet the padding underneath.',
      },
      {
        q: 'Do I need to move my sofa before you arrive?',
        a: 'No. We clean sofas and chairs right where they sit. Just clear off pillows, blankets, and anything stored on or under the furniture, and let us know if you want us to clean the back of a sofa that’s against a wall so we can plan the space.',
      },
      {
        q: 'Can you remove red wine from a fabric sofa?',
        a: 'Often, yes. Blot red wine right away with a clean white cloth and cold water, without rubbing. A targeted dye treatment then lifts most of the color. Fresh spills usually come out well, while wine that dried for days may leave a faint mark.',
      },
    ],
    ctaTitle: 'Book Upholstery Cleaning in Los Angeles Today',
    ctaIntro:
      'Send us a photo of your sofa or tell us how many seats and pieces need cleaning, and we’ll confirm your exact price before any work begins.',
    ctaHideLink: true,
    ctaActionsMode: 'whatsapp-call',
    ctaTrustBadges: [
      'Same-day appointments',
      'No travel fees',
      '7-day re-treat guarantee',
    ],
  },
  pasadena: {
    title: 'Upholstery Cleaning in Pasadena, CA | Sofa Cleaning | IQORA',
    description:
      'Upholstery cleaning in Pasadena from $29 per seat, for Craftsman furniture, antique chairs, and family sofas. Gentle, fabric-tested cleaning with no surprises',
    heroBadge: 'Historic homes welcome',
    breadcrumbServiceLabel: 'Upholstery Cleaning',
    heroCtaMode: 'whatsapp-call',
    trustStrip: [
      'Antique-safe testing',
      'Wood finishes protected',
      'Same-day appointments',
      '7-day re-treat guarantee',
    ],
    introBadge: 'Pasadena upholstery cleaning',
    introHeading: 'Upholstery Cleaning in Pasadena',
    intro:
      'Upholstery cleaning in Pasadena often means caring for furniture with history. Craftsman bungalows in Bungalow Heaven and Madison Heights are commonly furnished with Mission-style settles and armchairs, their fabric cushions resting on original wood frames. Antique chairs with traditional stuffing, sofas with nailhead trim, and down-filled cushions are all common here, and each reacts differently to moisture and cleaning products.',
    introSecondarySegments: [
      { text: 'IQORA’s ' },
      {
        linkText: 'fabric-tested sofa and upholstery cleaning',
        href: 'https://iqoracleaningservices.com/upholstery-cleaning-services/',
      },
      {
        textAfter:
          ' starts with the care code and a hidden-spot test on every piece, then uses low moisture that keeps wood finishes, metal trim, and delicate fillings safe. Family sofas in Hastings Ranch and Linda Vista get the same careful approach, and same-day or next-day appointments are often available across Pasadena.',
      },
    ],
    ownerNote:
      'Owner Gurbaj Singh has spent 5 years cleaning upholstery in Southern California homes, including historic Pasadena houses where the furniture is often as old as the home itself.',
    priceSummary: '$29 per seat',
    imageAlt: 'Upholstery cleaning on a Craftsman armchair in a Pasadena home by IQORA Cleaning Services',
    benefitsHeading: 'What’s Included in Every Pasadena Upholstery Cleaning',
    benefits: [
      {
        title: 'Fabric and Filling Check',
        text: 'We check the fabric, the care code, and what’s inside the cushions, since horsehair, down, and foam each need a different amount of moisture.',
      },
      {
        title: 'Wood Finish Protection',
        text: 'Cushions on Mission and Craftsman frames are cleaned without letting water or solution touch the original wood finish.',
      },
      {
        title: 'Nailhead and Trim Care',
        text: 'Moisture is kept away from nailheads and metal trim and edges are dried by hand, so no rust marks reach the fabric.',
      },
      {
        title: 'Water Ring Correction',
        text: 'Rings and brown edges left by earlier cleanings are evened out with browning treatment and controlled cleaning across the panel.',
      },
      {
        title: 'Rugs Beneath the Furniture',
        text: 'Many Craftsman living rooms pair upholstered pieces with a wool rug over hardwood, and',
        linkText: 'area rug cleaning',
        linkHref: 'https://iqoracleaningservices.com/area-rug-cleaning-services/',
        linkSuffix: ' drops to $60 when the rug is cleaned in the same visit.',
      },
      {
        title: '7-Day Re-Treat Guarantee',
        text: 'If a treated spot reappears within 7 days, we come back to re-treat it free.',
      },
    ],
    processHeading: 'How We Clean Upholstery in Pasadena Homes',
    process: [
      {
        title: 'Inspection and Spot Test',
        text: 'We check fabrics, fillings, trim, and wood frames, then test a hidden area on antique and older pieces.',
      },
      {
        title: 'Floor and Finish Protection',
        text: 'Protective pads go under our equipment and furniture legs, keeping original hardwood floors and wood finishes dry.',
      },
      {
        title: 'Low-Moisture Cleaning',
        text: 'Each piece is cleaned with just enough moisture to lift soil, keeping down, horsehair, and older padding mostly dry.',
      },
      {
        title: 'Hand Drying and Grooming',
        text: 'Trim and edges are dried by hand, the fabric is brushed for even drying, and down cushions are fluffed so they don’t clump.',
      },
    ],
    pricingHeading: 'Upholstery Cleaning Prices in Pasadena',
    pricingIntro:
      'A loveseat is $149 and upholstered dining chairs are $25 each, so a loveseat with four dining chairs comes to $249, and a three-seat sofa is $87. Every piece is priced from our ',
    pricingLinkText: 'published upholstery and carpet cleaning rates',
    pricingLinkHref: 'https://iqoracleaningservices.com/cleaning-services-pricing/',
    pricingOutro: ', with the total confirmed before any cleaning begins.',
    pricingChecklist: [
      'Price confirmed before work starts',
      'No hourly charges',
      'Same-day or next-day appointments',
    ],
    pricingRows: UPHOLSTERY_CLEANING_PAGE.pricingRows,
    areasHeading: 'Upholstery Cleaning Across Pasadena and Nearby Cities',
    hideCityCards: true,
    hideRelated: true,
    areasParagraphs: [
      [
        {
          text: 'Within Pasadena, we clean sofas and chairs in Bungalow Heaven, Madison Heights, Old Pasadena, Playhouse Village, Linda Vista, San Rafael, Hastings Ranch, and Lower Arroyo. Lofts in Old Pasadena and family homes in the foothills are cleaned the same day or next day in most cases.',
        },
      ],
      [
        { text: 'Just west, older homes in Rossmoyne and Adams Hill share Pasadena’s love of inherited chairs and formal dining sets, and ' },
        {
          linkText: 'upholstery cleaning in Glendale',
          href: 'https://iqoracleaningservices.com/upholstery-cleaning-services-in-glendale/',
        },
        { textAfter: ' handles them with the same spot testing.' },
      ],
      [
        { text: 'Further west, apartment sofas that serve as guest beds and home offices make ' },
        {
          linkText: 'upholstery cleaning in Los Angeles',
          href: 'https://iqoracleaningservices.com/upholstery-cleaning-services-in-los-angeles/',
        },
        { textAfter: ' more about body oils, spills, and secondhand couches.' },
      ],
    ],
    faqHeading: 'Pasadena Upholstery Cleaning FAQs',
    faqs: [
      {
        q: 'Which Pasadena neighborhoods do you serve for upholstery cleaning?',
        a: 'We clean sofas and upholstery throughout Pasadena, including Bungalow Heaven, Madison Heights, Old Pasadena, Playhouse Village, Linda Vista, San Rafael, Hastings Ranch, and Lower Arroyo. Send us your address if you’re not sure we cover your street.',
      },
      {
        q: 'How much does it cost to clean a loveseat and four dining chairs?',
        a: 'A loveseat is $149 and upholstered dining chairs are $25 each, so a loveseat with four chairs comes to $249. Adding Scotchgard protection is $30 per seat. Your total is confirmed with you before we start, and nothing is ever charged by the hour.',
      },
      {
        q: 'Can you clean Mission and Craftsman furniture with loose cushions?',
        a: 'Yes. Mission-style settles and armchairs often have loose fabric cushions resting on wood frames. We clean the cushions with controlled moisture and keep water and cleaning solution off the wood, so original finishes aren’t marked or dulled.',
      },
      {
        q: 'Can you fix water rings left by a previous cleaning?',
        a: 'Often, yes. Rings and brown edges usually form when upholstery was over-wet or dried unevenly, pulling soil and color to the edge of the damp area. A browning treatment and even, controlled cleaning across the whole panel usually blend them away.',
      },
      {
        q: 'Can you clean antique furniture with horsehair or traditional stuffing?',
        a: 'Sometimes. Antique pieces stuffed with horsehair, cotton, or tow can be damaged by too much moisture. We inspect the fabric and stuffing, test a hidden area, and use very low moisture. If cleaning puts a piece at real risk, we’ll tell you and not clean it.',
      },
      {
        q: 'Can you clean sofas with down-filled cushions?',
        a: 'Yes, with care. Down and feather cushions absorb moisture quickly and can smell or clump if they stay damp. We clean the fabric with low moisture so the filling stays mostly dry, and recommend fluffing and rotating the cushions while they finish drying.',
      },
      {
        q: 'Can you clean furniture with nailhead trim?',
        a: 'Yes. Nailhead trim can rust or leave dark marks on fabric if it gets wet. We clean carefully around the nailheads, keep moisture away from the metal, and dry the edges by hand, so the trim and the fabric next to it stay clean and unmarked.',
      },
      {
        q: 'Can you clean a sofa that’s been stored in a garage?',
        a: 'Usually, yes. Furniture stored in a garage or storage unit collects dust, stale odors, and sometimes cobwebs. We vacuum and clean it thoroughly. If there are signs of rodents or visible mold, those need to be dealt with first, and we’ll tell you honestly.',
      },
      {
        q: 'Will cleaning my sofa damage the hardwood floor underneath it?',
        a: 'No. Before cleaning, we place protective pads under our equipment and the sofa’s legs where needed, and we keep moisture on the fabric rather than letting it drip onto the floor. Original hardwood in older Pasadena homes stays dry and protected.',
      },
      {
        q: 'Can I sit on my sofa while it’s still slightly damp?',
        a: 'It’s best to wait until it’s fully dry, usually 2 to 6 hours. If you must sit sooner, lay a clean, light-colored sheet over the seat, and avoid dark denim, since damp fabric can pick up dye or leave marks where the cushions are pressed down.',
      },
    ],
    ctaTitle: 'Book Upholstery Cleaning in Pasadena Today',
    ctaIntro:
      'Tell us which sofas, chairs, or antique pieces need cleaning, or send a photo, and we’ll confirm your exact price before any work begins.',
    ctaHideLink: true,
    ctaActionsMode: 'whatsapp-call',
    ctaTrustBadges: [
      'Antique-safe testing',
      'No travel fees',
      '7-day re-treat guarantee',
    ],
  },
  'thousand-oaks': {
    title: 'Upholstery Cleaning in Thousand Oaks, CA | IQORA Cleaning',
    description:
      'Upholstery cleaning in Thousand Oaks from $29 per seat, for great-room sectionals, wingback chairs, and counter stools. Fabric-tested, with no travel fees.',
    heroBadge: 'Conejo Valley homes',
    breadcrumbServiceLabel: 'Upholstery Cleaning',
    heroCtaMode: 'whatsapp-call',
    trustStrip: [
      'Every fabric tested',
      'No travel fees',
      'Prices set upfront',
      '7-day re-treat guarantee',
    ],
    introBadge: 'Thousand Oaks upholstery cleaning',
    introHeading: 'Upholstery Cleaning in Thousand Oaks',
    intro:
      'Homes in Thousand Oaks tend to have plenty of upholstery. Open great rooms in Dos Vientos and North Ranch often hold two sectionals, formal living rooms in Lynn Ranch keep a sofa with matching wingback chairs, and kitchen islands are lined with upholstered counter stools. With oak trees and open windows, light fabrics also pick up pollen in spring, along with the everyday spills of busy family homes.',
    introSecondarySegments: [
      { text: 'IQORA’s ' },
      {
        linkText: 'sofa and upholstery cleaning',
        href: 'https://iqoracleaningservices.com/upholstery-cleaning-services/',
      },
      {
        textAfter:
          ' identifies each fabric, from olefin and cotton blends to delicate formal weaves, and matches the cleaning method to it. Prices are the same as in Los Angeles, with no travel fees for the drive to the Conejo Valley.',
      },
    ],
    ownerNote:
      'Owner Gurbaj Singh has spent 5 years cleaning upholstery in Southern California homes, including large Conejo Valley houses where a single visit can cover several rooms of furniture.',
    priceSummary: '$29 per seat',
    imageAlt: 'Sectional sofa cleaning in a Thousand Oaks great room by IQORA Cleaning Services',
    benefitsHeading: 'What’s Included in Every Thousand Oaks Upholstery Cleaning',
    benefits: [
      {
        title: 'Fabric Identification',
        text: 'Olefin, cotton, linen, and blended fabrics are identified and tested, since each needs its own cleaning approach.',
      },
      {
        title: 'Pollen and Dust Removal',
        text: 'Pollen is vacuumed gently, never rubbed, and any remaining yellow marks are pre-treated before extraction.',
      },
      {
        title: 'Formal Seating Care',
        text: 'Wingback chairs and formal sofas are cleaned with low moisture and groomed so the fabric dries smooth.',
      },
      {
        title: 'Kitchen Stool Cleaning',
        text: 'Counter and bar stools are pre-treated for food and grease, with wood and metal frames kept dry.',
      },
      {
        title: 'Wool Rugs in Formal Rooms',
        text: 'Formal living rooms often pair upholstered pieces with a wool rug, and',
        linkText: 'area rug cleaning',
        linkHref: 'https://iqoracleaningservices.com/area-rug-cleaning-services/',
        linkSuffix: ' is $60 when it’s done in the same visit as your furniture.',
      },
      {
        title: '7-Day Re-Treat Guarantee',
        text: 'If a treated spot reappears within 7 days, we come back to re-treat it free.',
      },
    ],
    processHeading: 'How We Clean Upholstery in Thousand Oaks Homes',
    process: [
      {
        title: 'Walkthrough and Price Confirmation',
        text: 'We go room by room through every piece, test the fabrics, and confirm your total before starting.',
      },
      {
        title: 'Vacuuming and Pre-Treatment',
        text: 'Pollen, dust, and crumbs are removed, then stains are pre-treated with products matched to each fabric.',
      },
      {
        title: 'Controlled Extraction',
        text: 'Each piece is cleaned with the right moisture and temperature for its fabric, then rinsed thoroughly.',
      },
      {
        title: 'Grooming and Final Check',
        text: 'We groom the fabric for even drying and check every piece with you before we leave.',
      },
    ],
    pricingHeading: 'Upholstery Cleaning Prices in Thousand Oaks',
    pricingIntro:
      'Two U-shaped sectionals come to $400, a sofa with two wingback chairs is $145, and upholstered counter stools are $25 each. These prices follow our ',
    pricingLinkText: 'standard upholstery and carpet cleaning rates',
    pricingLinkHref: 'https://iqoracleaningservices.com/cleaning-services-pricing/',
    pricingOutro: ', with no travel fees added, and your total is confirmed before any cleaning starts.',
    pricingChecklist: [
      'Price confirmed before work starts',
      'No travel fees',
      'No hourly charges',
    ],
    pricingRows: UPHOLSTERY_CLEANING_PAGE.pricingRows,
    areasHeading: 'Upholstery Cleaning Across Thousand Oaks and Nearby Cities',
    hideCityCards: true,
    hideRelated: true,
    areasParagraphs: [
      [
        {
          text: 'We clean sofas and chairs throughout Thousand Oaks, including Newbury Park, Dos Vientos, Lynn Ranch, Wildwood, North Ranch, and the Thousand Oaks side of Westlake Village. Large family homes and townhomes get the same careful service.',
        },
      ],
      [
        { text: 'Across the hills to the northeast, family sectionals, nursery gliders, and valley dust make ' },
        {
          linkText: 'upholstery cleaning in Santa Clarita',
          href: 'https://iqoracleaningservices.com/upholstery-cleaning-services-in-santa-clarita/',
        },
        { textAfter: ' about kids’ stains and fast-drying warm weather.' },
      ],
      [
        { text: 'Down the 101, apartment sofas, secondhand couches, and guest-bed sofas keep ' },
        {
          linkText: 'upholstery cleaning in Los Angeles',
          href: 'https://iqoracleaningservices.com/upholstery-cleaning-services-in-los-angeles/',
        },
        { textAfter: ' focused on body oils and everyday wear.' },
      ],
    ],
    faqHeading: 'Thousand Oaks Upholstery Cleaning FAQs',
    faqs: [
      {
        q: 'Which Thousand Oaks neighborhoods do you serve for upholstery cleaning?',
        a: 'We clean sofas and upholstery throughout Thousand Oaks, including Newbury Park, Dos Vientos, Lynn Ranch, Wildwood, North Ranch, and the Thousand Oaks side of Westlake Village. Send us your address if you’re not sure we cover it.',
      },
      {
        q: 'How much does it cost to clean two sectionals?',
        a: 'A U-shaped sectional is $200, so two come to $400. Smaller L-shaped sectionals are priced at $29 per seat, which often works out lower. Adding Scotchgard is $30 per seat, and your exact total is confirmed before any cleaning begins.',
      },
      {
        q: 'How much does it cost to clean a sofa and two wingback chairs?',
        a: 'A three-seat sofa is $87, and wingback chairs are priced at $29 per seat, so the set comes to $145. Adding Scotchgard protection is $30 per seat. Your exact total is confirmed with you before any cleaning starts, never by the hour.',
      },
      {
        q: 'Can you remove pollen stains from upholstery?',
        a: 'Usually, yes. Pollen from oaks, flowers, and open windows can leave yellow or orange marks on light fabric. Vacuum it gently first and never rub, since rubbing pushes the pigment in. Pre-treatment and extraction usually lift what’s left.',
      },
      {
        q: 'Can you clean an olefin sofa?',
        a: 'Yes. Olefin, or polypropylene, resists water stains but attracts oily soil, so arms and seats can look dingy. We use a degreasing pre-treatment and keep heat moderate, since olefin can be sensitive to high temperatures, then rinse it thoroughly.',
      },
      {
        q: 'Do I need to be home during the upholstery cleaning?',
        a: 'Someone should be there at the start to walk through the pieces and confirm the price, and at the end to check the results. In between, you’re welcome to work or run errands. A family member or housekeeper can also let us in.',
      },
      {
        q: 'Will cleaning make flat sofa cushions fluffy again?',
        a: 'Not really. Flat cushions are usually caused by foam or fiber filling breaking down over time, which cleaning can’t reverse. Cleaning and fluffing can help fiber-filled cushions a little, but for foam that’s gone flat, an upholsterer can replace it.',
      },
      {
        q: 'Can you clean upholstered counter stools?',
        a: 'Yes. Upholstered counter and bar stools are priced like dining chairs, at $25 each. Kitchen stools collect food, grease, and drink spills, so we pre-treat the seats and backs before cleaning and keep wood or metal frames dry.',
      },
      {
        q: 'Should I clean my sofa before or after painting a room?',
        a: 'After. Painting raises dust from sanding and can lead to paint drips, so it’s best to cover the sofa while the work is done and book cleaning once the room is finished. That way, the fabric stays clean and any paint specks can be treated together.',
      },
      {
        q: 'Can you remove candle wax from a sofa?',
        a: 'Usually, yes. We gently lift the hardened wax, then use a solvent-safe spotter to break down the oily residue and any dye from colored candles. Avoid using a hot iron on upholstery yourself, since heat can melt the wax deeper into the cushion.',
      },
    ],
    ctaTitle: 'Book Upholstery Cleaning in Thousand Oaks Today',
    ctaIntro:
      'Tell us which rooms and pieces need cleaning, or send a few photos, and we’ll confirm your exact price before any work begins.',
    ctaHideLink: true,
    ctaActionsMode: 'whatsapp-call',
    ctaTrustBadges: [
      'Every fabric tested',
      'No travel fees',
      '7-day re-treat guarantee',
    ],
  },
  'beverly-hills': {
    title: 'Upholstery Cleaning in Beverly Hills, CA | IQORA Cleaning',
    description:
      'Careful upholstery cleaning in Beverly Hills from $29 per seat, for mohair, linen, designer sofas, and theater seating. Every fabric tested before cleaning.',
    heroBadge: 'Fiber-tested, finish-safe',
    breadcrumbServiceLabel: 'Upholstery Cleaning',
    heroCtaMode: 'whatsapp-call',
    trustStrip: [
      'Every fabric tested',
      'Mixed-material pieces',
      'Same-day appointments',
      '7-day re-treat guarantee',
    ],
    introBadge: 'Beverly Hills upholstery cleaning',
    introHeading: 'Upholstery Cleaning Services in Beverly Hills',
    intro:
      'Upholstery in Beverly Hills homes is rarely simple. Formal living rooms in the Flats often have mohair and linen sofas that are used a few times a year, custom pieces reupholstered without a care tag, and accent chairs finished with fringe and decorative trim. Media rooms in Trousdale Estates add power recliners with built-in motors, and many designer pieces combine leather arms with fabric cushions in a single frame.',
    introSecondarySegments: [
      { text: 'Every one of those needs its own approach, which is why IQORA’s ' },
      {
        linkText: 'careful upholstery cleaning',
        href: 'https://iqoracleaningservices.com/upholstery-cleaning-services/',
      },
      {
        textAfter:
          ' begins with identifying the fabric and testing a hidden area on each piece before any product touches the visible surface. Pricing stays simple at $29 per seat, the same as every city we serve, however large or formal the home.',
      },
    ],
    ownerNote:
      'Owner Gurbaj Singh has spent 5 years cleaning upholstery in Southern California homes, from apartments south of Wilshire to formal living rooms filled with designer and custom pieces.',
    priceSummary: '$29 per seat',
    imageAlt: 'Mohair sofa cleaning in a Beverly Hills living room by IQORA Cleaning Services',
    benefitsHeading: 'What’s Included in Every Beverly Hills Upholstery Cleaning',
    benefits: [
      {
        title: 'Fabric Identification and Testing',
        text: 'Mohair, silk, linen, and custom fabrics are identified and tested in a hidden area before cleaning begins.',
      },
      {
        title: 'Pile-Safe Cleaning',
        text: 'Mohair and velvet are cleaned with low moisture and brushed in the pile’s natural direction, so they keep their sheen.',
      },
      {
        title: 'Trim and Fringe by Hand',
        text: 'Fringe, cording, and decorative trim are tested for color bleed and cleaned by hand, separately from the main fabric.',
      },
      {
        title: 'Leather and Fabric, Each Done Right',
        text: 'On pieces that combine both, fabric cleaners stay off the leather, which is cleaned and conditioned through our',
        linkText: 'leather couch cleaning service',
        linkHref: 'https://iqoracleaningservices.com/leather-couch-cleaning-services/',
        linkSuffix: ' at $40 per seat.',
      },
      {
        title: 'Electronics-Safe Theater Seating',
        text: 'Power recliners are cleaned with low moisture kept well away from motors, wiring, and charging ports.',
      },
      {
        title: '7-Day Re-Treat Guarantee',
        text: 'If a treated spot reappears within 7 days, we come back to re-treat it free.',
      },
    ],
    pricingHeading: 'Upholstery Cleaning Prices in Beverly Hills',
    pricingIntro:
      'A U-shaped sectional is $200 and loveseats are $149 each, so a large living room with a sectional and two loveseats comes to $498. Beverly Hills homes pay exactly the same ',
    pricingLinkText: 'upholstery and carpet cleaning rates',
    pricingLinkHref: 'https://iqoracleaningservices.com/cleaning-services-pricing/',
    pricingOutro: ' as every other city we serve, and your total is confirmed before we start.',
    pricingChecklist: [
      'Price confirmed before work starts',
      'No hourly charges',
      'Same-day appointments often available',
    ],
    pricingRows: UPHOLSTERY_CLEANING_PAGE.pricingRows,
    areasHeading: 'Upholstery Cleaning Across Beverly Hills and Nearby Cities',
    hideCityCards: true,
    hideRelated: true,
    areasParagraphs: [
      [
        {
          text: 'Within Beverly Hills, we clean sofas and chairs in the Flats, Trousdale Estates, the Beverly Hills Post Office area, South of Wilshire, and the neighborhoods around Roxbury Park. Apartments south of Wilshire and large estates receive the same fabric-first care.',
        },
      ],
      [
        { text: 'Just east, designer showroom pieces and pet-friendly apartments make ' },
        {
          linkText: 'upholstery cleaning in West Hollywood',
          href: 'https://iqoracleaningservices.com/upholstery-cleaning-services-in-west-hollywood/',
        },
        { textAfter: ' about following care labels and removing pet odors at the source.' },
      ],
      [
        { text: 'Toward the coast, sand from beach towels and damp sea air settle into sofa fabric, which shapes how ' },
        {
          linkText: 'upholstery cleaning in Santa Monica',
          href: 'https://iqoracleaningservices.com/upholstery-cleaning-services-in-santa-monica/',
        },
        { textAfter: ' is done.' },
      ],
    ],
    faqHeading: 'Beverly Hills Upholstery Cleaning FAQs',
    faqs: [
      {
        q: 'Which Beverly Hills neighborhoods do you serve for upholstery cleaning?',
        a: 'We clean sofas and upholstery throughout Beverly Hills, including the Flats, Trousdale Estates, the Beverly Hills Post Office area, South of Wilshire, and the neighborhoods around Roxbury Park. Send us your address if you’re not sure we cover it.',
      },
      {
        q: 'Can you clean mohair upholstery?',
        a: 'Yes. Mohair is a durable, luxurious pile fabric, but it can crush, felt, or lose its sheen if it’s over-wet or scrubbed. We use low moisture and gentle agitation, then brush the pile in its natural direction so it dries soft and even.',
      },
      {
        q: 'Can you clean silk upholstery?',
        a: 'Sometimes. Silk weakens and loses its sheen when wet, and many silk fabrics are labeled for solvent or specialist cleaning only. We check the care code and test a hidden area. If water-based cleaning would put the silk at risk, we’ll tell you before we start.',
      },
      {
        q: 'Does furniture in a rarely used formal room still need cleaning?',
        a: 'Yes, though less often. Even unused sofas collect dust, airborne oils, and sun exposure that slowly dull the fabric. Formal living room pieces usually do well with a cleaning every 18 to 24 months, which also keeps dust from settling deep into the fibers.',
      },
      {
        q: 'How much does it cost to clean a large living room?',
        a: 'A U-shaped sectional is $200, and two loveseats are $149 each, so the room comes to $498. Adding Scotchgard protection is $30 per seat. Pricing stays simple however large the home is, and we confirm your exact total before any cleaning begins.',
      },
      {
        q: 'Can you clean upholstery with fringe or decorative trim?',
        a: 'Yes. Fringe, cording, and decorative trim can tangle or bleed color if cleaned like the main fabric. We clean trim by hand with gentle products, test it for color bleed first, and groom it straight as it dries, so it keeps its shape and color.',
      },
      {
        q: 'Can you clean a custom sofa with no care tag?',
        a: 'Yes. Custom and reupholstered pieces often have no care tag. We identify the fabric as best we can, test a hidden area, and treat it as delicate until we know how it reacts. If the fabric can’t be identified safely, we’ll explain the risk before cleaning.',
      },
      {
        q: 'Can you clean furniture that mixes leather and fabric?',
        a: 'Yes. Many designer pieces combine leather arms or trim with fabric cushions. Each material is cleaned with its own method, and we keep water-based fabric cleaners away from the leather, so both surfaces come out clean without marks or dry spots.',
      },
      {
        q: 'Can you clean power recliners in a home theater?',
        a: 'Yes. Power recliners and theater seats often have motors, wiring, and charging ports built in. We clean the fabric with low moisture and keep it well away from the electronics, so the seating is clean without any risk to the motors or controls.',
      },
      {
        q: 'Do you clean outdoor and poolside cushions?',
        a: 'No. We focus on indoor upholstery, carpet, and rugs. Outdoor cushions with removable covers are usually best washed following the care tag. If your home has indoor sunroom or patio-room furniture with standard upholstery, we’re happy to clean that.',
      },
    ],
    ctaTitle: 'Book Upholstery Cleaning in Beverly Hills Today',
    ctaIntro:
      'Tell us which rooms and pieces need cleaning, or have your house manager send photos, and we’ll confirm your exact price before any work begins.',
    ctaHideLink: true,
    ctaActionsMode: 'whatsapp-call',
    ctaTrustBadges: [
      'Every fabric tested',
      'No travel fees',
      '7-day re-treat guarantee',
    ],
  },
  'west-hollywood': {
    title: 'West Hollywood Upholstery Cleaning Services | IQORA Cleaning',
    description:
      'Sofa and upholstery cleaning in West Hollywood from $29 per seat, for apartment sofas, designer pieces, and pet-friendly homes. Fabric-safe, same-day visits',
    heroBadge: 'Apartments & designer pieces',
    breadcrumbServiceLabel: 'Upholstery Cleaning',
    heroCtaMode: 'whatsapp-call',
    trustStrip: [
      'Care labels followed',
      'Pet odor treatment',
      'Same-day appointments',
      '7-day re-treat guarantee',
    ],
    introBadge: 'West Hollywood upholstery cleaning',
    introHeading: 'Upholstery Cleaning Services in West Hollywood',
    intro:
      'In West Hollywood, the sofa is often the centerpiece of a small apartment and a big investment. Many residents furnish their homes from the showrooms along the Design District, with modular sofas, white and cream fabrics, and pieces that come with their own care instructions. Add one of the area’s many dogs or cats, and that sofa ends up holding drool, fur, and odors alongside everyday spills and glitter from nights out.',
    introSecondarySegments: [
      { text: 'IQORA’s ' },
      {
        linkText: 'sofa and upholstery cleaning',
        href: 'https://iqoracleaningservices.com/upholstery-cleaning-services/',
      },
      {
        textAfter:
          ' follows each maker’s care label, tests delicate fabrics first, and uses enzyme treatment on pet odors at their source. Our equipment is carried up by hand, so walk-up and courtyard apartments are no problem, and same-day appointments are often available across West Hollywood.',
      },
    ],
    ownerNote:
      'Owner Gurbaj Singh has spent 5 years cleaning upholstery in apartment homes across Los Angeles, from designer sofas to the couch the dog has quietly claimed.',
    priceSummary: '$29 per seat',
    imageAlt: 'Designer sofa cleaning in a West Hollywood apartment by IQORA Cleaning Services',
    benefitsHeading: 'What’s Included in Every West Hollywood Upholstery Cleaning',
    benefits: [
      {
        title: 'Care Labels Followed',
        text: 'Designer and showroom pieces are cleaned according to the maker’s care label and instructions, with a hidden-spot test first.',
      },
      {
        title: 'Pet Odor and Drool Treatment',
        text: 'Dog drool, cat spray, and urine get enzyme pre-treatment that breaks down the proteins and uric acid behind the smell.',
      },
      {
        title: 'Glitter and Fur Removal',
        text: 'Fur and glitter are vacuumed from cushions, seams, and crevices with narrow tools before any cleaning begins.',
      },
      {
        title: 'Light Fabric Care',
        text: 'White and cream fabrics get thorough rinsing so no residue is left behind to yellow or attract dirt.',
      },
      {
        title: 'Protection for Light Sofas',
        text: 'A freshly cleaned white or cream sofa stays brighter for longer with',
        linkText: 'Scotchgard protection',
        linkHref: 'https://iqoracleaningservices.com/scotchgard-protection-services/',
        linkSuffix: ', applied in the same visit at $30 per seat.',
      },
      {
        title: '7-Day Re-Treat Guarantee',
        text: 'If a treated spot reappears within 7 days, we come back to re-treat it free.',
      },
    ],
    processHeading: 'How We Clean Upholstery in West Hollywood Homes',
    process: [
      {
        title: 'Care Label Check and Spot Test',
        text: 'We read care labels and maker instructions, then test delicate or unusual fabrics in a hidden area.',
      },
      {
        title: 'Fur, Glitter, and Debris Removal',
        text: 'Seams, crevices, and cushions are vacuumed thoroughly to remove fur, glitter, and crumbs.',
      },
      {
        title: 'Pre-Treatment and Extraction',
        text: 'Pet spots, drool, and spills are pre-treated, then the fabric is cleaned with controlled moisture.',
      },
      {
        title: 'Grooming and Drying',
        text: 'We brush the fabric for even drying and explain how long before the sofa, and your pets, can return to it.',
      },
    ],
    pricingHeading: 'Upholstery Cleaning Prices in West Hollywood',
    pricingIntro:
      'In a studio, a loveseat at $149 and an ottoman at $30 come to $179, while a three-seat sofa is $87 and each modular section is $29. These figures come straight from our ',
    pricingLinkText: 'posted upholstery and carpet cleaning prices',
    pricingLinkHref: 'https://iqoracleaningservices.com/cleaning-services-pricing/',
    pricingOutro: ', and your total is confirmed before any cleaning starts.',
    pricingChecklist: [
      'Price confirmed before work starts',
      'No hourly charges',
      'Same-day appointments often available',
    ],
    pricingRows: UPHOLSTERY_CLEANING_PAGE.pricingRows,
    areasHeading: 'Upholstery Cleaning Across West Hollywood and Nearby Cities',
    hideCityCards: true,
    hideRelated: true,
    areasParagraphs: [
      [
        {
          text: 'Within West Hollywood, we clean sofas and chairs in the Norma Triangle, West Hollywood West, West Hollywood North, the Rainbow District, the Sunset Strip area, and the Design District. Walk-up apartments are cleaned at no extra charge, since our equipment is carried in by hand.',
        },
      ],
      [
        { text: 'Just west, larger homes with mohair, silk, and designer pieces need fabric-by-fabric testing, which is central to ' },
        {
          linkText: 'upholstery cleaning in Beverly Hills',
          href: 'https://iqoracleaningservices.com/upholstery-cleaning-services-in-beverly-hills/',
        },
        { textAfter: '.' },
      ],
      [
        { text: 'To the east, apartment sofas that double as guest beds and home offices keep ' },
        {
          linkText: 'upholstery cleaning in Los Angeles',
          href: 'https://iqoracleaningservices.com/upholstery-cleaning-services-in-los-angeles/',
        },
        { textAfter: ' focused on body oils, spills, and secondhand couches.' },
      ],
    ],
    faqHeading: 'West Hollywood Upholstery Cleaning FAQs',
    faqs: [
      {
        q: 'Which West Hollywood neighborhoods do you serve for upholstery cleaning?',
        a: 'We clean sofas and upholstery throughout West Hollywood, including the Norma Triangle, West Hollywood West, West Hollywood North, the Rainbow District, the Sunset Strip area, and the Design District. Send us your address if you’re unsure.',
      },
      {
        q: 'How much does it cost to clean a loveseat and ottoman in a studio?',
        a: 'In a studio or small apartment, a loveseat at $149 and an ottoman at $30 come to $179. A three-seat sofa instead of a loveseat would be $87. Adding Scotchgard protection is $30 per seat, and your exact total is confirmed before we start.',
      },
      {
        q: 'Can you clean designer furniture with special care instructions?',
        a: 'Yes. Designer and showroom pieces often come with their own care instructions or unusual fabric blends. We follow the maker’s care label and instructions, test a hidden area, and match our method to them. If a piece is labeled for specialist cleaning only, we’ll tell you.',
      },
      {
        q: 'Can you remove dog drool stains from a sofa?',
        a: 'Usually, yes. Dog drool leaves dull, sticky patches on sofa arms and cushions that attract dirt and hold odor. Enzyme pre-treatment breaks down the proteins in saliva before extraction. Fresh spots come out well, while older patches may need a second pass.',
      },
      {
        q: 'Can you clean a white fabric sofa?',
        a: 'Yes. White fabric shows body oils, dust, and spills faster than any other color, so it gets careful pre-treatment and thorough rinsing to avoid leaving residue that can yellow. Fabric protection right after cleaning helps a white sofa stay bright longer.',
      },
      {
        q: 'Can you remove glitter from a sofa?',
        a: 'Mostly, yes. Glitter clings to fabric fibers and hides in seams. We vacuum the cushions and crevices with narrow tools before cleaning, and extraction lifts much of the rest. Very fine glitter in textured fabrics can take a little extra effort to fully remove.',
      },
      {
        q: 'Can you clean a modular sofa?',
        a: 'Yes. Modular sofas are cleaned section by section, and each seat section is priced like a sofa seat at $29. We clean the sides where sections join, since crumbs and dust collect there, and let you know before starting what the total will be.',
      },
      {
        q: 'Can you remove smoke smell from a sofa?',
        a: 'It helps a lot. Smoke from cigarettes, incense, or candles settles into upholstery fibers and cushions over time. Cleaning removes much of that residue and the smell with it. Long-term heavy smoke can soak into the foam, so it may take more than one cleaning.',
      },
      {
        q: 'Can you remove cat spray odor from upholstery?',
        a: 'Often, yes. Cat spray is more concentrated than regular urine, so the odor is strong and cats tend to return to the same spot. Enzyme treatment breaks down the uric acid behind the smell. Spray that soaked deep into the cushion foam may need repeat treatment.',
      },
      {
        q: 'Can cleaning remove pilling from a sofa?',
        a: 'No. Pilling, the small fuzz balls on fabric, comes from fibers rubbing and breaking over time, so it’s wear rather than dirt. Cleaning won’t remove pills. A fabric shaver used gently can tidy them, and we can clean the sofa afterward so it looks fresh.',
      },
    ],
    ctaTitle: 'Book Upholstery Cleaning in West Hollywood Today',
    ctaIntro:
      'Send us a photo of your sofa and tell us about any pets or care labels, and we’ll confirm your exact price before any work begins.',
    ctaHideLink: true,
    ctaActionsMode: 'whatsapp-call',
    ctaTrustBadges: [
      'Same-day appointments',
      'No travel fees',
      '7-day re-treat guarantee',
    ],
  },
  'culver-city': {
    title: 'Upholstery Cleaning in Culver City, CA | IQORA Cleaning',
    description:
      'Upholstery cleaning in Culver City from $29 per seat, for velvet, microfiber, and busy family sofas. Coffee, marker, and potty accident stains handled gently.',
    heroBadge: 'Family & home office sofas',
    breadcrumbServiceLabel: 'Upholstery Cleaning',
    heroCtaMode: 'whatsapp-call',
    trustStrip: [
      'Kid and pet safe',
      'Care codes followed',
      'Same-day appointments',
      '7-day re-treat guarantee',
    ],
    introBadge: 'Culver City upholstery cleaning',
    introHeading: 'Upholstery Cleaning Services in Culver City',
    intro:
      'Many Culver City homes ask a lot of one sofa. In the family houses of Carlson Park and Sunkist Park, the couch is a play area, a snack table, and a spot for potty training mishaps. In condos around Downtown Culver City and Fox Hills, it often doubles as a home office seat where morning coffee gets spilled between video calls. Velvet and microfiber sofas are popular here, and both need the right method to avoid water marks and crushed pile.',
    introSecondarySegments: [
      { text: 'IQORA’s ' },
      {
        linkText: 'sofa and upholstery cleaning',
        href: 'https://iqoracleaningservices.com/upholstery-cleaning-services/',
      },
      {
        textAfter:
          ' checks each fabric’s care code, uses enzyme treatment on urine and food residue, and rinses thoroughly so little residue is left behind where kids and pets sit. Most sofas are dry and ready to use again within 2 to 6 hours, and same-day appointments are often available across Culver City.',
      },
    ],
    ownerNote:
      'Owner Gurbaj Singh has spent 5 years cleaning upholstery in Southern California homes, and family sofas with kids’ stains are some of the most common pieces he cleans.',
    priceSummary: '$29 per seat',
    imageAlt: 'Family sofa cleaning in a Culver City home by IQORA Cleaning Services',
    benefitsHeading: 'What’s Included in Every Culver City Upholstery Cleaning',
    benefits: [
      {
        title: 'Care Code Check',
        text: 'Velvet, microfiber, and blended fabrics are checked for their care code and tested in a hidden area first.',
      },
      {
        title: 'Kid Stain Treatment',
        text: 'Washable marker, juice, food, and potty accidents get targeted pre-treatment matched to each stain.',
      },
      {
        title: 'Coffee and Spill Removal',
        text: 'Coffee, tea, and drink spills are treated to lift both the stain and the brown edge that older spills leave behind.',
      },
      {
        title: 'Arm and Headrest Brightening',
        text: 'Dark, shiny patches from body oils and hair products get a degreasing pre-treatment before extraction.',
      },
      {
        title: 'Protection for Busy Sofas',
        text: 'In homes where spills happen weekly,',
        linkText: 'Scotchgard fabric protection',
        linkHref: 'https://iqoracleaningservices.com/scotchgard-protection-services/',
        linkSuffix: ' at $30 per seat helps new spills bead up long enough to blot them away.',
      },
      {
        title: '7-Day Re-Treat Guarantee',
        text: 'If a treated spot reappears within 7 days, we come back to re-treat it free.',
      },
    ],
    processHeading: 'How We Clean Upholstery in Culver City Homes',
    process: [
      {
        title: 'Inspection and Spot Test',
        text: 'We check the care code, ask what caused each stain and how old it is, and test the fabric in a hidden spot.',
      },
      {
        title: 'Vacuuming and Pre-Treatment',
        text: 'Crumbs and dust are vacuumed out, then each stain is pre-treated with a product matched to it.',
      },
      {
        title: 'Extraction and Rinse',
        text: 'The fabric is cleaned with controlled moisture and rinsed thoroughly, so no sticky residue is left to attract new dirt.',
      },
      {
        title: 'Grooming and Ready Time',
        text: 'Velvet and microfiber are brushed for a soft finish, and we tell you when the sofa is safe for kids and pets again.',
      },
    ],
    pricingHeading: 'Upholstery Cleaning Prices in Culver City',
    pricingIntro:
      'A three-seat sofa is $87, a loveseat is $149, and a recliner is $80 when cleaned alongside other furniture, so the set comes to $316. Those prices match our ',
    pricingLinkText: 'full list of upholstery and carpet cleaning prices',
    pricingLinkHref: 'https://iqoracleaningservices.com/cleaning-services-pricing/',
    pricingOutro: ', and your total is confirmed before any cleaning starts.',
    pricingChecklist: [
      'Price confirmed before work starts',
      'No hourly charges',
      'Same-day appointments often available',
    ],
    pricingRows: UPHOLSTERY_CLEANING_PAGE.pricingRows,
    areasHeading: 'Upholstery Cleaning Across Culver City and Nearby Cities',
    hideCityCards: true,
    hideRelated: true,
    areasParagraphs: [
      [
        {
          text: 'Within Culver City, we clean sofas and chairs in Downtown Culver City, Carlson Park, Blair Hills, Culver Crest, Fox Hills, Sunkist Park, Lindberg Park, and Culver West. Hillside homes in Blair Hills and Culver Crest and condos near the Expo Line get the same careful service.',
        },
      ],
      [
        { text: 'Toward the coast, beach sand, salt marks, and musty cushions from damp marine air make ' },
        {
          linkText: 'upholstery cleaning in Santa Monica',
          href: 'https://iqoracleaningservices.com/upholstery-cleaning-services-in-santa-monica/',
        },
        { textAfter: ' a little different from cleaning inland.' },
      ],
      [
        { text: 'Across the wider city, apartment sofas that serve as guest beds and secondhand couches that need a fresh start keep ' },
        {
          linkText: 'upholstery cleaning in Los Angeles',
          href: 'https://iqoracleaningservices.com/upholstery-cleaning-services-in-los-angeles/',
        },
        { textAfter: ' focused on body oils and everyday wear.' },
      ],
    ],
    faqHeading: 'Culver City Upholstery Cleaning FAQs',
    faqs: [
      {
        q: 'Which Culver City neighborhoods do you serve for upholstery cleaning?',
        a: 'We clean sofas and upholstery throughout Culver City, including Downtown Culver City, Carlson Park, Blair Hills, Culver Crest, Fox Hills, Sunkist Park, Lindberg Park, and Culver West. Send us your address if you’re not sure we cover it.',
      },
      {
        q: 'Can you clean a velvet sofa?',
        a: 'Yes. Velvet’s short pile can crush, mark, or show water spots if it’s cleaned the wrong way. We test a hidden area, use low moisture, and brush the pile in one direction as it dries, so the velvet keeps its soft, even sheen and color.',
      },
      {
        q: 'Can you clean a microfiber sofa?',
        a: 'Yes. Many microfiber sofas are solvent-code fabrics that water-mark easily, while others clean well with water. We check the care code and test first, then use the right method and brush the fibers afterward so they dry soft rather than stiff.',
      },
      {
        q: 'Can you remove coffee stains from a sofa?',
        a: 'Usually, yes. Fresh coffee spills come out well, while older stains, especially with milk or sugar, can leave a brown edge that takes extra treatment. Blot a fresh spill with a dry cloth, avoid rubbing, and let us know how old the stain is.',
      },
      {
        q: 'Can you clean dark marks on sofa arms and headrests?',
        a: 'Yes. The dark, shiny patches on sofa arms and headrests come from body oils, hair products, and skin contact building up over time. A degreasing pre-treatment breaks down the oils before extraction, and these areas usually brighten noticeably.',
      },
      {
        q: 'How much does it cost to clean a sofa, loveseat, and recliner?',
        a: 'A three-seat sofa is $87, a loveseat is $149, and a recliner is $80 when it’s cleaned with other furniture, so the set comes to $316. A recliner on its own is $120. Your exact total is confirmed with you before any cleaning starts.',
      },
      {
        q: 'Can you clean a sofa after a potty training accident?',
        a: 'Yes. Urine soaks into the cushion quickly, so blot it right away and don’t add water. We use enzyme treatment to break down the urine and its odor, then extract it. If it soaked deep into the foam, a second treatment may be needed.',
      },
      {
        q: 'Can you remove washable marker from a sofa?',
        a: 'Usually, yes. Washable marker is designed to release with water, so it often comes out completely with pre-treatment and extraction. Permanent marker is much harder. Let us know which kind it was, and avoid scrubbing, which can spread the color.',
      },
      {
        q: 'Should I take off my cushion covers and wash them myself?',
        a: 'It’s usually better not to. Many zippered covers shrink or fade in a washing machine, and a washed cover rarely matches the rest of the sofa afterward. Zippers are often there to help with manufacturing, not washing, so check the care tag first.',
      },
      {
        q: 'Is your upholstery cleaning safe for kids and pets?',
        a: 'Yes. We use products made for home upholstery and rinse thoroughly so little residue stays in the fabric. Keep children and pets off the sofa until it’s dry, usually 2 to 6 hours, and we’ll let you know when it’s ready to use again.',
      },
    ],
    ctaTitle: 'Book Upholstery Cleaning in Culver City Today',
    ctaIntro:
      'Send us a photo of your sofa and tell us what caused the stains, and we’ll confirm your exact price before any work begins.',
    ctaHideLink: true,
    ctaActionsMode: 'whatsapp-call',
    ctaTrustBadges: [
      'Kid and pet safe',
      'No travel fees',
      '7-day re-treat guarantee',
    ],
  },
  'glendale': {
    title: 'Upholstery Cleaning Services in Glendale | IQORA Cleaning',
    description:
      'Sofa and upholstery cleaning in Glendale from $29 per seat, for apartment sofas, dining chairs, and older homes. Fabric code checked before every cleaning.',
    heroBadge: 'A short drive from our base',
    breadcrumbServiceLabel: 'Upholstery Cleaning',
    heroCtaMode: 'whatsapp-call',
    trustStrip: [
      'Fabric code checked first',
      'Dining chair sets',
      'Same-day appointments',
      '7-day re-treat guarantee',
    ],
    introBadge: 'Glendale upholstery cleaning',
    introHeading: 'Upholstery Cleaning Services in Glendale',
    intro:
      'Glendale’s upholstery is as varied as its homes. Downtown apartments often have a compact sofa and a storage ottoman doing double duty in a small living room. Older homes in Rossmoyne and Adams Hill tend to have formal dining rooms with full sets of upholstered chairs, plus armchairs and accent pieces that have been in the family for years, often in wool, chenille, or older fabrics that need a careful touch.',
    introSecondarySegments: [
      { text: 'IQORA’s ' },
      {
        linkText: 'upholstery cleaning for sofas, sectionals, and chairs',
        href: 'https://iqoracleaningservices.com/upholstery-cleaning-services/',
      },
      {
        textAfter:
          ' starts with the fabric code on every piece, so chenille, wool, and older fabrics get the low-moisture, fabric-matched care they need. Glendale is a short drive from our base, so same-day appointments are often available.',
      },
    ],
    ownerNote:
      'Owner Gurbaj Singh has spent 5 years cleaning upholstery in Southern California homes, from apartment sofas to full sets of dining chairs passed down through families.',
    priceSummary: '$29 per seat',
    imageAlt: 'Upholstered dining chair cleaning in a Glendale home by IQORA Cleaning Services',
    benefitsHeading: 'What’s Included in Every Glendale Upholstery Cleaning',
    benefits: [
      {
        title: 'Fabric Code and Spot Test',
        text: 'Care tags are checked on every piece, and older or inherited fabrics are tested in a hidden spot before cleaning.',
      },
      {
        title: 'Pile-Safe Cleaning',
        text: 'Chenille, velvet, and other raised-pile fabrics are cleaned with low moisture and brushed in one direction so they dry soft.',
      },
      {
        title: 'Dining Chair Sets',
        text: 'Upholstered seats and backs are cleaned at $25 per chair, with wood frames protected throughout.',
      },
      {
        title: 'Dust Mite Removal',
        text: 'Sofas collect the same dust mites and skin cells as beds, which is why many allergy-prone households pair their sofa with',
        linkText: 'mattress cleaning',
        linkHref: 'https://iqoracleaningservices.com/mattress-cleaning-services/',
        linkSuffix: ' in a single visit.',
      },
      {
        title: 'Careful Work Around Damage',
        text: 'Pet scratches and pulled threads are cleaned around gently, so loose loops don’t catch and get worse.',
      },
      {
        title: '7-Day Re-Treat Guarantee',
        text: 'If a treated spot reappears within 7 days, we come back to re-treat it free.',
      },
    ],
    processHeading: 'How We Clean Upholstery in Glendale Homes',
    process: [
      {
        title: 'Fabric Check and Testing',
        text: 'We read each care tag and test older, inherited, or delicate fabrics in a hidden area before cleaning.',
      },
      {
        title: 'Vacuuming and Pre-Treatment',
        text: 'Dust and debris are vacuumed from seams and crevices, then spills, ink, and worn areas are pre-treated.',
      },
      {
        title: 'Gentle Extraction',
        text: 'Each piece is cleaned with controlled moisture, protecting wood frames, raised pile, and older seams.',
      },
      {
        title: 'Brushing and Drying',
        text: 'We brush the fabric so the pile dries evenly and explain how long each piece needs before you sit on it.',
      },
    ],
    pricingHeading: 'Upholstery Cleaning Prices in Glendale',
    pricingIntro:
      'Upholstered dining chairs are $25 each, so a set of six is $150 and a set of eight is $200. Sofas, loveseats, and sectionals follow our ',
    pricingLinkText: 'upholstery and carpet cleaning prices',
    pricingLinkHref: 'https://iqoracleaningservices.com/cleaning-services-pricing/',
    pricingOutro: ', and your total is confirmed before any cleaning starts.',
    pricingChecklist: [
      'Price confirmed before work starts',
      'No hourly charges',
      'Same-day appointments often available',
    ],
    pricingRows: UPHOLSTERY_CLEANING_PAGE.pricingRows,
    areasHeading: 'Upholstery Cleaning Across Glendale and Nearby Cities',
    hideCityCards: true,
    hideRelated: true,
    areasParagraphs: [
      [
        {
          text: 'Within Glendale, we clean sofas and chairs Downtown and in Adams Hill, Rossmoyne, Verdugo Woodlands, Montrose, Sparr Heights, Kenneth Village, and Glenoaks Canyon. Downtown apartment sofas are cleaned right where they sit, with no need to move furniture through tight hallways.',
        },
      ],
      [
        { text: 'A short drive east, many historic Craftsman homes pair hardwood floors with upholstered armchairs and window seats, and ' },
        {
          linkText: 'upholstery cleaning in Pasadena',
          href: 'https://iqoracleaningservices.com/upholstery-cleaning-services-in-pasadena/',
        },
        { textAfter: ' often means caring for vintage fabrics like these.' },
      ],
      [
        { text: 'To the west, family rooms built around big sectionals and recliners keep ' },
        {
          linkText: 'upholstery cleaning in Burbank',
          href: 'https://iqoracleaningservices.com/upholstery-cleaning-services-in-burbank/',
        },
        { textAfter: ' focused on crumbs, grease, and recliner wear.' },
      ],
    ],
    faqHeading: 'Glendale Upholstery Cleaning FAQs',
    faqs: [
      {
        q: 'Which Glendale neighborhoods do you serve for upholstery cleaning?',
        a: 'We clean sofas and upholstery throughout Glendale, including Downtown, Adams Hill, Rossmoyne, Verdugo Woodlands, Montrose, Sparr Heights, Kenneth Village, and Glenoaks Canyon. If you’re not sure we cover your street, send us your address.',
      },
      {
        q: 'How much does it cost to clean a set of dining chairs?',
        a: 'Upholstered dining chairs are $25 each, so a set of six costs $150 and a set of eight costs $200. We clean the seat and any upholstered back, and protect the wood frames while we work. Your total is confirmed before we start cleaning.',
      },
      {
        q: 'Do you clean sofa slipcovers?',
        a: 'It depends on the slipcover. Removable slipcovers labeled machine washable are usually best washed following the care tag. Fitted slipcovers that can’t come off are cleaned in place like regular upholstery. We check the tag and advise you before cleaning.',
      },
      {
        q: 'Can you clean chenille upholstery?',
        a: 'Yes. Chenille has a soft, raised pile that can crush or lose its texture if it’s over-wet or scrubbed. We use low moisture and gentle agitation, then brush the pile in one direction so it dries soft and even instead of matted or patchy.',
      },
      {
        q: 'Can you clean wool upholstery?',
        a: 'Yes. Wool upholstery is durable but sensitive to heat and harsh cleaners, which can cause shrinking or a rough feel. We clean it with lower temperatures and wool-safe products, and control moisture carefully so the fabric dries soft and keeps its shape.',
      },
      {
        q: 'Can you remove ink from a fabric sofa?',
        a: 'Sometimes. Ink from pens or markers is designed to stain, so results depend on the ink and fabric. Don’t rub it or use rubbing alcohol at home, since that can spread it or damage the fabric. A targeted treatment often lightens ink a lot, even if it won’t fully disappear.',
      },
      {
        q: 'Can you clean a storage ottoman?',
        a: 'Yes. Storage ottomans are cleaned on the top, sides, and any upholstered lid, at $30 each. Please empty the storage area before we arrive, since we’ll need to open the lid and clean around the hinges without anything inside getting damp.',
      },
      {
        q: 'Does sofa cleaning remove dust mites?',
        a: 'It removes a large share of them. Sofas collect dead skin, dust, and dust mite debris much like mattresses do. Vacuuming and cleaning lift most of that buildup out, which helps people with dust allergies. Regular vacuuming afterward keeps it from building back up.',
      },
      {
        q: 'Can cleaning fix cat scratches on a sofa?',
        a: 'No. Scratches and pulled threads are physical damage, so cleaning won’t repair them. We clean carefully around snagged areas so loose loops don’t catch and get worse. Trimming loose threads with small scissors, not pulling them, keeps scratched areas neater.',
      },
      {
        q: 'Can you clean upholstered chairs from an older Glendale home?',
        a: 'Yes. Older homes in Rossmoyne and Adams Hill often have upholstered armchairs and accent chairs passed down for years. We check the fabric and test a hidden area first, since older dyes and fabrics can react differently than modern upholstery.',
      },
    ],
    ctaTitle: 'Book Upholstery Cleaning in Glendale Today',
    ctaIntro:
      'Tell us which sofas, chairs, or dining sets need cleaning, or send a photo, and we’ll confirm your exact price before any work begins.',
    ctaHideLink: true,
    ctaActionsMode: 'whatsapp-call',
    ctaTrustBadges: [
      'Same-day appointments',
      'No travel fees',
      '7-day re-treat guarantee',
    ],
  },
  'burbank': {
    title: 'Upholstery Cleaning Services in Burbank, CA | IQORA Cleaning',
    description:
      'Upholstery and sofa cleaning in Burbank from $29 per seat, for mid-century sofas, family sectionals, and recliners. Fabric-safe methods and same-day visits',
    heroBadge: 'Next door to our base',
    breadcrumbServiceLabel: 'Upholstery Cleaning',
    heroCtaMode: 'whatsapp-call',
    trustStrip: [
      'Vintage-safe testing',
      'Recliners & sectionals',
      'Same-day appointments',
      '7-day re-treat guarantee',
    ],
    introBadge: 'Burbank upholstery cleaning',
    introHeading: 'Upholstery Cleaning Services in Burbank',
    intro:
      'Burbank living rooms tend to fall into two camps. Some are filled with mid-century sofas and armchairs that suit the city’s 1940s and 1950s ranch homes, sometimes original pieces with decades of history in the fabric. Others are built around a big family sectional with a recliner or two, where weekend movie nights, takeout dinners, and the kids’ crumbs all end up between the cushions.',
    introSecondarySegments: [
      { text: 'Both need different handling. Vintage fabric needs a spot test and gentle cleaning, while a busy sectional needs crevice vacuuming and grease-breaking pre-treatment. IQORA’s ' },
      {
        linkText: 'professional upholstery cleaning',
        href: 'https://iqoracleaningservices.com/upholstery-cleaning-services/',
      },
      {
        textAfter:
          ' adjusts to each piece, and since Burbank sits right next to our base, same-day appointments are often available.',
      },
    ],
    ownerNote:
      'Owner Gurbaj Singh has spent 5 years cleaning upholstery in Burbank-area homes, from vintage armchairs to family sectionals that take every bit of daily use.',
    priceSummary: '$29 per seat',
    imageAlt: 'Sectional sofa cleaning in a Burbank family room by IQORA Cleaning Services',
    benefitsHeading: 'What’s Included in Every Burbank Upholstery Cleaning',
    benefits: [
      {
        title: 'Spot Testing for Vintage Fabric',
        text: 'Older and vintage upholstery is tested in a hidden area first, so fragile fabric and old dyes are never put at risk.',
      },
      {
        title: 'Deep Crevice Vacuuming',
        text: 'Crumbs, coins, and pet hair are pulled from between cushions and along the frame before any cleaning begins.',
      },
      {
        title: 'Recliner Wear Areas',
        text: 'Arms, headrests, and footrests get extra pre-treatment, with moisture kept well away from the reclining mechanism.',
      },
      {
        title: 'Grease and Food Spill Treatment',
        text: 'Takeout grease and food spills get a degreasing pre-treatment matched to the fabric before extraction.',
      },
      {
        title: 'Protection for the Busiest Pieces',
        text: 'A family sectional that sees daily snacks and spills stays cleaner longer with',
        linkText: 'Scotchgard fabric protection',
        linkHref: 'https://iqoracleaningservices.com/scotchgard-protection-services/',
        linkSuffix: ', applied right after cleaning at $30 per seat.',
      },
      {
        title: '7-Day Re-Treat Guarantee',
        text: 'If a treated spot reappears within 7 days, we come back to re-treat it free.',
      },
    ],
    processHeading: 'How We Clean Upholstery in Burbank Homes',
    process: [
      {
        title: 'Fabric Check and Spot Test',
        text: 'We read care tags, check the age and condition of each piece, and test vintage fabrics before cleaning the visible surface.',
      },
      {
        title: 'Crevice Vacuuming and Pre-Treatment',
        text: 'Crevices and seams are vacuumed out, then arms, footrests, and food spills are pre-treated.',
      },
      {
        title: 'Gentle Extraction',
        text: 'We clean with controlled moisture, keeping it away from recliner mechanisms and fragile seams.',
      },
      {
        title: 'Grooming and Drying',
        text: 'We brush the fabric for even drying. In Burbank’s dry summer months, most furniture is ready to use within a few hours.',
      },
    ],
    pricingHeading: 'Upholstery Cleaning Prices in Burbank',
    pricingIntro:
      'A U-shaped sectional is a flat $200, and two recliners cleaned in the same visit are $80 each instead of $120, bringing a typical family room to $360. That recliner discount is one of the bundle savings listed alongside every other service in our ',
    pricingLinkText: 'complete upholstery and carpet cleaning prices',
    pricingLinkHref: 'https://iqoracleaningservices.com/cleaning-services-pricing/',
    pricingOutro: '.',
    pricingChecklist: [
      'Price confirmed before work starts',
      'No hourly charges',
      'Same-day appointments often available',
    ],
    pricingRows: UPHOLSTERY_CLEANING_PAGE.pricingRows,
    areasHeading: 'Upholstery Cleaning Across Burbank and Nearby Cities',
    hideCityCards: true,
    hideRelated: true,
    areasParagraphs: [
      [
        {
          text: 'Within Burbank, we clean sofas and chairs in Magnolia Park, the Rancho Equestrian District, the Media District, Downtown Burbank, the Burbank Hills, and the neighborhoods near Toluca Lake. Rancho homes often need horse hair and arena dust lifted from the fabric along with everyday soil.',
        },
      ],
      [
        { text: 'Over the hill to the south, apartment sofas that double as guest beds and home offices keep ' },
        {
          linkText: 'upholstery cleaning in Los Angeles',
          href: 'https://iqoracleaningservices.com/upholstery-cleaning-services-in-los-angeles/',
        },
        { textAfter: ' focused on body oils, spills, and secondhand couches.' },
      ],
      [
        { text: 'Just east, older homes in the foothills often have inherited armchairs and dining sets, and ' },
        {
          linkText: 'upholstery cleaning in Glendale',
          href: 'https://iqoracleaningservices.com/upholstery-cleaning-services-in-glendale/',
        },
        { textAfter: ' starts every one of them with a careful fabric test.' },
      ],
    ],
    faqHeading: 'Burbank Upholstery Cleaning FAQs',
    faqs: [
      {
        q: 'Which Burbank neighborhoods do you serve for upholstery cleaning?',
        a: 'We clean sofas and upholstery across Burbank, including Magnolia Park, the Rancho Equestrian District, the Media District, Downtown Burbank, the Burbank Hills, and the neighborhoods near Toluca Lake. Send us your address if you’re unsure.',
      },
      {
        q: 'Can you clean a vintage mid-century sofa?',
        a: 'Yes, with extra care. Older sofas may have original fabric, fragile seams, or dyes that bleed, so we check the fabric and test a hidden spot first. If a piece is too fragile to clean safely, we’ll tell you before starting rather than risk damage.',
      },
      {
        q: 'How much does it cost to clean a family sectional with recliners?',
        a: 'A U-shaped sectional is $200, and two recliners added in the same visit are $80 each, bringing the total to $360. An ottoman adds $30. Booked on its own, a recliner is $120, so pairing recliners with the sectional saves $80. We confirm every price first.',
      },
      {
        q: 'Can you clean the footrest and handle areas of a recliner?',
        a: 'Yes. Recliners get the heaviest wear on the arms, headrest, and footrest, where hands and feet leave oils and dirt. We give those areas extra pre-treatment and clean carefully around the mechanism, so no moisture reaches the moving parts.',
      },
      {
        q: 'Can you clean a chaise lounge?',
        a: 'Yes. Chaise lounges, whether freestanding or part of a sectional, are cleaned the same way as the rest of the sofa. A chaise attached to a sectional is included in the sectional price, while a standalone chaise is quoted when you book.',
      },
      {
        q: 'Can you clean a futon?',
        a: 'Yes. We clean the futon mattress cover and frame upholstery in place. Thick futon mattresses take longer to dry, so we use controlled moisture and recommend standing the futon upright or running a fan afterward to help air flow through it.',
      },
      {
        q: 'Can you clean crumbs and debris between sofa cushions?',
        a: 'Yes. Crumbs, coins, pet hair, and dust collect in the crevices between cushions and the frame, where they grind into the fabric. We vacuum every crevice and seam with narrow tools before cleaning, which is often where most of the dirt is hiding.',
      },
      {
        q: 'Can you remove grease stains from takeout food on a sofa?',
        a: 'Usually, yes. Pizza, fries, and other takeout leave oily spots that darken as they attract dust. A degreasing pre-treatment matched to the fabric breaks down the oil before cleaning. Fresh grease lifts best, so blot spills right away without rubbing.',
      },
      {
        q: 'Can you clean upholstered banquettes and built-in bench seats?',
        a: 'Yes. Built-in dining banquettes and window benches with upholstered cushions are cleaned in place, since the seating can’t be moved. We protect nearby woodwork and floors, and quote the price by seat or section when you book.',
      },
      {
        q: 'Can you remove horse hair and barn dust from upholstery?',
        a: 'Yes. In the Rancho Equestrian District, riding clothes bring horse hair, hay, and arena dust onto sofas and chairs. We vacuum it out thoroughly before cleaning, then lift the fine dust from deep in the fabric so the furniture feels clean again.',
      },
    ],
    ctaTitle: 'Book Upholstery Cleaning in Burbank Today',
    ctaIntro:
      'Tell us which sofas, sectionals, or recliners need cleaning, or send a photo, and we’ll confirm your exact price before any work begins.',
    ctaHideLink: true,
    ctaActionsMode: 'whatsapp-call',
    ctaTrustBadges: [
      'Same-day appointments',
      'No travel fees',
      '7-day re-treat guarantee',
    ],
  },
};

export const TILE_AND_GROUT_CLEANING_PAGE = {
  title: 'Tile & Grout Cleaning in Los Angeles & Southern CA | IQORA',
  description: 'Professional tile and grout cleaning at $5 per sq ft across Los Angeles, Orange County, and the Inland Empire. Grout sealing, shower tile, and natural stone.',
  heroBadge: 'Restore, don’t replace',
  trustStrip: [
    'Stone-safe products',
    'Walk on it within an hour',
    'Same-day appointments',
    '7-day re-treat guarantee',
  ],
  introBadge: 'Kitchens, bathrooms & entryways',
  introHeading: 'Professional Tile & Grout Cleaning Services Across Southern California',
  intro: 'IQORA cleans tile floors, grout lines, showers, and natural stone in homes across Los Angeles, Orange County, the Inland Empire, and Thousand Oaks. Grout is porous, so every time a floor is mopped, dirty water settles into the lines and dries there. Over time, that buildup turns light grout gray or brown, and no amount of mopping brings it back. Deep cleaning lifts that embedded grime out and often brings grout much closer to its original color.',
  introSecondary: 'For many homeowners, that difference means they no longer feel they need to regrout or replace a floor that’s actually just dirty. Tile and grout cleaning is $5 per square foot, with optional sealing to keep grout cleaner afterward, and the same price applies in all 20 cities we serve, with no travel fees.',
  ownerNote: 'Owner Gurbaj Singh has spent 5 years cleaning tile in Southern California homes, from 1920s bungalow bathrooms to busy family kitchens and travertine entryways.',
  imageAlt: 'Tile and grout cleaning on a kitchen floor in Southern California by IQORA Cleaning Services',
  priceSummary: '$5 per sq ft',
  benefitsBadge: 'What you get',
  benefitsHeading: 'What’s Included in Every Tile & Grout Cleaning Visit',
  benefits: [
    { title: 'Deep Grout-Line Cleaning', text: 'We work cleaning solution into each grout line and lift out the soil that mopping pushes in, rather than just wiping the tile surface.' },
    { title: 'Tile Surface Cleaning', text: 'Ceramic and porcelain tile is cleaned of film, grease, and residue left behind by everyday mopping and household cleaners.' },
    { title: 'Stone-Safe Products', text: 'Travertine, marble, and other natural stone get pH-neutral products, since acidic cleaners can etch and dull the surface.' },
    { title: 'Quick Return to Use', text: 'Most floors can be walked on within an hour of cleaning, once the surface is dry, so your kitchen or bathroom is back in use the same day.' },
    { title: 'Optional Grout Sealing', text: 'Clear sealing at $0.90 per sq ft or color sealing at $1.55 per sq ft helps freshly cleaned grout resist spills and dirty mop water.' },
    { title: '7-Day Re-Treat Guarantee', text: 'If a treated area doesn’t meet the result we described before starting, let us know within 7 days and we’ll come back to re-treat it free.' },
  ],
  processBadge: 'Our process',
  processHeading: 'How We Clean Tile and Grout in 4 Steps',
  process: [
    { title: 'Inspection and Surface Check', text: 'We identify the tile and grout type, check for cracked or missing grout, and test natural stone so we choose products that won’t etch or discolor it.' },
    { title: 'Pre-Treatment and Scrubbing', text: 'A tile-safe cleaning solution is applied to the floor and worked into the grout lines with brushes to loosen the soil, grease, and film embedded in them.' },
    { title: 'Rinse and Extraction', text: 'We rinse the loosened grime away and extract the dirty water from the surface and grout lines, so the soil is removed instead of spread around.' },
    { title: 'Drying and Optional Sealing', text: 'The floor is dried, and if you’ve chosen sealing, we apply clear or color sealer to the grout and explain how long to wait before mopping.' },
  ],
  pricingBadge: 'Transparent pricing',
  pricingHeading: 'Tile & Grout Cleaning Prices',
  pricingIntro: 'Tile and grout cleaning is priced by square foot, so a 50 sq ft bathroom floor costs $250, and showers have their own flat price. Your total is confirmed before any work begins, and sealing is only added if you ask for it. Carpet, upholstery, and every other service are listed on the complete',
  pricingLinkText: 'IQORA cleaning price list',
  pricingLinkHref: '/cleaning-services-pricing/',
  pricingOutro: '.',
  pricingChecklist: [
    'Price confirmed before work starts',
    'No hidden fees or travel fees',
    'Same price in all 20 cities',
  ],
  pricingRows: [
    { item: 'Floor tile & grout cleaning', price: '$5 per sq ft' },
    { item: 'Natural stone / travertine', price: '$5 per sq ft' },
    { item: 'Shower tile & grout', price: '$225 per shower' },
    { item: 'Grout sealing (clear)', price: '$0.90 per sq ft' },
    { item: 'Grout color sealing', price: '$1.55 per sq ft' },
  ],
  areasBadge: 'Service areas',
  areasHeading: 'Tile & Grout Cleaning in All 20 Cities We Serve',
  areasDescription: 'Choose your city for local details about tile and grout cleaning where you live. Every city has the same posted prices and no travel fees, and homes close to our Los Angeles base are often eligible for same-day appointments.',
  cityCardLabel: 'Tile & grout cleaning',
  cityOrder: [
    'los-angeles',
    'burbank',
    'glendale',
    'pasadena',
    'west-hollywood',
    'beverly-hills',
    'santa-monica',
    'culver-city',
    'torrance',
    'long-beach',
    'santa-clarita',
    'pomona',
    'thousand-oaks',
    'anaheim',
    'santa-ana',
    'irvine',
    'huntington-beach',
    'riverside',
    'san-bernardino',
    'ontario',
  ],
  relatedHeading: 'Pair Tile Cleaning With Other Services',
  relatedSegments: [
    { text: 'Many homes have tile in the kitchen and entryway with carpet in the bedrooms and living room, so a single visit can cover both through our ' },
    { linkText: 'carpet cleaning service', href: '/carpet-cleaning', textAfter: '. Area rugs often sit on top of tile floors, and the grime trapped underneath a rug usually comes out during ' },
    { linkText: 'area rug cleaning', href: '/area-rug-cleaning-services', textAfter: ', which drops to $60 when added to another service. Kitchens and dining areas also tend to have fabric dining chairs that collect food spills, and ' },
    { linkText: 'upholstery cleaning', href: '/upholstery-cleaning', textAfter: ' cleans them for $25 each.' },
  ],
  faqBadge: 'Common questions',
  faqHeading: 'Tile & Grout Cleaning FAQs',
  faqIntro: 'These answers cover the tile and grout questions we hear most. Booking, payment, and scheduling questions are answered in our full',
  faqLinkText: 'IQORA cleaning FAQ',
  faqLinkHref: '/faq/',
  faqOutro: '.',
  faqs: [
    { q: 'How soon can I walk on tile after cleaning?', a: 'You can usually walk on cleaned tile within an hour, once the surface is dry. If we apply grout sealer, keep foot traffic light for a few hours and avoid mopping or getting the grout wet for about 24 to 48 hours, so the sealer can cure properly.' },
    { q: 'Should grout be sealed after cleaning?', a: 'Sealing is optional but worth it in most kitchens, bathrooms, and entryways. Unsealed grout is porous, so it soaks up spills and dirty mop water. A clear sealer slows that absorption, helping grout stay cleaner for longer and making routine cleaning easier.' },
    { q: 'What’s the difference between clear and color grout sealing?', a: 'Clear sealer protects grout while keeping its current color, which suits grout that cleans up well. Color sealing coats the grout in a uniform shade, which hides permanent stains and uneven color. Clear sealing is $0.90 per sq ft, and color sealing is $1.55.' },
    { q: 'Can you clean travertine, marble, and other natural stone?', a: 'Yes. Travertine, marble, limestone, and slate are cleaned with pH-neutral, stone-safe products, since acidic cleaners can etch and dull natural stone. Natural stone cleaning is $5 per sq ft. Deep scratches or etching may need professional polishing, not cleaning.' },
    { q: 'Do you clean shower tile and soap scum?', a: 'Yes. Shower cleaning covers the tile walls, floor, and grout lines, removing soap scum, body oils, and mineral film. A standard shower and surround is $225. Hard water rings that have etched into glass or tile may lighten but won’t always come out completely.' },
    { q: 'Can you remove mold and mildew from grout?', a: 'Surface mold and mildew in grout lines usually lift with deep cleaning. Mold that has grown deep into grout or behind tile, often a sign of a leak or poor ventilation, can return after cleaning. In that case, regrouting or repairing the leak is the real fix.' },
    { q: 'Can tile and grout cleaning damage my grout?', a: 'Not healthy grout. Our cleaning is designed to lift soil without wearing grout away. If grout is already cracked, crumbling, or missing, cleaning can expose that damage more clearly. We’ll point out weak areas before starting so there are no surprises.' },
    { q: 'How often should tile and grout be professionally cleaned?', a: 'Most homes benefit from professional tile and grout cleaning every 12 to 24 months. Kitchens, entryways, and busy family bathrooms often need it yearly. Sealing grout after cleaning helps it stay clean longer between visits, especially on light-colored grout.' },
    { q: 'Do you clean backsplashes, walls, and tile countertops?', a: 'Yes. Backsplashes, tiled walls, and tile countertops can be cleaned along with floors. They’re priced by square foot like floor tile, and grout on countertops benefits from sealing since it sees spills and food every day. We confirm the area and price first.' },
    { q: 'Why does grout turn dark over time?', a: 'Grout is porous and usually sits slightly below the tile surface. Each time a floor is mopped, dirty water settles into those grout lines and dries there, so the dirt builds up layer by layer. Over months and years, light grout slowly turns gray or brown.' },
  ],
  ctaTitle: 'Book Your Tile & Grout Cleaning Today',
  ctaIntro: 'Tell us which rooms have tile and roughly how large they are, and we’ll confirm your exact price before any work begins, with no hidden fees. You can also reach us directly through',
  ctaLinkText: 'IQORA’s phone, WhatsApp, and email contact options',
  ctaLinkHref: '/contact-us/',
  ctaOutro: '.',
  ctaButton: 'Get My Free Quote',
  ctaTrustBadges: [
    'Same-day appointments',
    'No travel fees',
    '7-day re-treat guarantee',
  ],
};

/** City-specific overrides for tile and grout cleaning service pages. */
export const TILE_AND_GROUT_CLEANING_CITY_PAGES = {
  'beverly-hills': {
    title: 'Tile and Grout Cleaning in Beverly Hills | IQORA Cleaning',
    description:
      'Tile and grout cleaning in Beverly Hills from $5 per sq ft, for marble foyers, limestone baths, and stone showers. pH-neutral, stone-safe care in every room',
    heroBadge: 'Marble, limestone & stone',
    breadcrumbServiceLabel: 'Tile and Grout Cleaning',
    heroCtaMode: 'whatsapp-call',
    trustStrip: [
      'pH-neutral stone care',
      'Whole-home visits',
      'Same-day appointments',
      '7-day re-treat guarantee',
    ],
    introBadge: 'Beverly Hills tile and grout cleaning',
    introHeading: 'Tile and Grout Cleaning Services in Beverly Hills',
    intro:
      'Natural stone is everywhere in Beverly Hills homes. Large marble foyers greet guests in the Flats, limestone floors and marble showers fill primary bathrooms in Trousdale Estates, and some homes feature onyx vanities or accent walls. Many of these floors also have radiant heating underneath. Stone like this is beautiful but sensitive, and the acidic cleaners in most bathroom sprays can etch it in seconds.',
    introSecondarySegments: [
      { text: 'IQORA’s ' },
      {
        linkText: 'stone-safe tile and grout cleaning',
        href: 'https://iqoracleaningservices.com/tile-and-grout-cleaning-services/',
      },
      {
        textAfter:
          ' uses pH-neutral products on marble, limestone, and onyx, scrubs the grout between them, and rinses so no residue dulls the stone. We’re clear about the difference between cleaning and restoration, so you’ll know when polishing or a poultice from a stone specialist is the better choice.',
      },
    ],
    ownerNote:
      'Owner Gurbaj Singh has spent 5 years cleaning homes in Southern California, from marble foyers in the Flats to stone showers in hillside estates.',
    priceSummary: '$5 per sq ft',
    imageAlt: 'Marble foyer and grout cleaning in a Beverly Hills home by IQORA Cleaning Services',
    benefitsHeading: 'What’s Included in Every Beverly Hills Tile and Grout Cleaning',
    benefits: [
      {
        title: 'Stone Identification',
        text: 'Marble, limestone, onyx, and porcelain are identified first, with a hidden-area test on delicate stone.',
      },
      {
        title: 'pH-Neutral Cleaning',
        text: 'Stone-safe products clean marble and limestone without etching, dulling, or soaking into the surface.',
      },
      {
        title: 'Marble Shower Care',
        text: 'Soap scum and minerals are removed with products made for stone, never acidic shower cleaners.',
      },
      {
        title: 'Heated Floor Awareness',
        text: 'Radiant-heated floors are cleaned once the heat is off, so solution doesn’t dry too fast and streak.',
      },
      {
        title: 'Rugs on Stone Floors',
        text: 'Fine rugs over marble foyers catch grit before it scratches the stone, and',
        linkText: 'area rug cleaning',
        linkHref: 'https://iqoracleaningservices.com/area-rug-cleaning-services/',
        linkSuffix: ' includes silk and wool rugs, with silk priced at $5.85 per sq ft.',
      },
      {
        title: '7-Day Re-Treat Guarantee',
        text: 'If a treated spot reappears within 7 days, we come back to re-treat it free.',
      },
    ],
    processHeading: 'How We Clean Tile and Grout in Beverly Hills Homes',
    process: [
      {
        title: 'Walkthrough and Stone Testing',
        text: 'We walk each room with you or your house manager, identify every surface, and test delicate stone.',
      },
      {
        title: 'Measuring and Price Confirmation',
        text: 'Foyers, baths, and showers are measured, and your total is confirmed before any cleaning begins.',
      },
      {
        title: 'Stone-Safe Cleaning and Rinsing',
        text: 'Stone and grout are cleaned with pH-neutral products and gentle agitation, then rinsed thoroughly.',
      },
      {
        title: 'Sealing and Care Advice',
        text: 'Grout can be sealed if you’d like, and we share daily care tips for your housekeeper.',
      },
    ],
    pricingHeading: 'Tile and Grout Cleaning Prices in Beverly Hills',
    pricingIntro:
      'A 300 sq ft marble foyer is $1,500, or $1,770 with clear grout sealing, and each marble shower is $225. Beverly Hills homes pay the same ',
    pricingLinkText: 'tile, carpet, and upholstery cleaning rates',
    pricingLinkHref: 'https://iqoracleaningservices.com/cleaning-services-pricing/',
    pricingOutro: ' as every city we serve, and your total is confirmed before any cleaning starts.',
    pricingChecklist: [
      'Measured and confirmed before work starts',
      'No hourly charges',
      'Same-day appointments often available',
    ],
    pricingRows: TILE_AND_GROUT_CLEANING_PAGE.pricingRows,
    areasHeading: 'Tile and Grout Cleaning Across Beverly Hills and Nearby Cities',
    hideCityCards: true,
    hideRelated: true,
    areasParagraphs: [
      [
        {
          text: 'We clean tile and grout throughout Beverly Hills, including the Flats, Trousdale Estates, the Beverly Hills Post Office area, South of Wilshire, and the neighborhoods around Roxbury Park. Apartments and large estates get the same stone-safe care.',
        },
      ],
      [
        { text: 'Just east, apartment bathrooms with subway tile, glass mosaics, and steam showers make ' },
        {
          linkText: 'tile and grout cleaning in West Hollywood',
          href: 'https://iqoracleaningservices.com/tile-and-grout-cleaning-services-in-west-hollywood/',
        },
        { textAfter: ' mostly about soap scum and move-out deadlines.' },
      ],
      [
        { text: 'Toward the coast, damp ocean air keeps shower grout humid and prone to mildew, which shapes ' },
        {
          linkText: 'tile and grout cleaning in Santa Monica',
          href: 'https://iqoracleaningservices.com/tile-and-grout-cleaning-services-in-santa-monica/',
        },
        { textAfter: '.' },
      ],
    ],
    faqHeading: 'Beverly Hills Tile and Grout Cleaning FAQs',
    faqs: [
      {
        q: 'Which Beverly Hills neighborhoods do you serve for tile and grout cleaning?',
        a: 'We clean tile and grout throughout Beverly Hills, including the Flats, Trousdale Estates, the Beverly Hills Post Office area, South of Wilshire, and the neighborhoods around Roxbury Park. Send us your address if you’re not sure we cover it.',
      },
      {
        q: 'Can you clean limestone floors?',
        a: 'Yes. Limestone is softer and more porous than marble, so it stains and etches easily. We use pH-neutral, stone-safe products, gentle agitation, and controlled water, then rinse thoroughly so no residue dulls the surface or soaks into the stone.',
      },
      {
        q: 'Can you clean onyx?',
        a: 'Sometimes. Onyx is very soft and often translucent, so it scratches, etches, and stains more easily than marble. We’d test a hidden area with stone-safe products first. For onyx that’s already damaged or very delicate, a stone specialist may be best.',
      },
      {
        q: 'Can you polish marble?',
        a: 'No. We deep clean marble and the grout around it, which removes dirt and restores much of its look. Polishing and honing are stone restoration work that removes a thin layer of the surface, so for dull or scratched marble, a restoration specialist is best.',
      },
      {
        q: 'How much does it cost to clean a large marble foyer?',
        a: 'Stone cleaning is $5 per sq ft, so a 300 sq ft marble foyer is $1,500. Adding clear grout sealing at $0.90 per sq ft brings it to $1,770. We measure the space with you and confirm your exact total before any cleaning begins.',
      },
      {
        q: 'Can you clean a marble shower?',
        a: 'Yes. Marble showers collect soap scum and minerals, but acidic shower cleaners can etch the stone. We use stone-safe products that break down soap scum without harming marble, then scrub the grout and rinse. A marble shower is priced at $225.',
      },
      {
        q: 'Can you remove stains from marble?',
        a: 'Sometimes. Cleaning removes surface grime, but oil, coffee, or rust that has soaked into marble may need a poultice applied over time by a stone specialist. We’ll tell you which stains cleaning can lift and which need restoration.',
      },
      {
        q: 'Can you clean all the bathrooms in a large home in one visit?',
        a: 'Usually, yes. We can clean several bathroom floors and showers in a single visit. Showers are $225 each and floors are $5 per sq ft, so a home with four showers starts at $900 before floors. Larger homes may take a full day.',
      },
      {
        q: 'What should my housekeeper use on marble between cleanings?',
        a: 'A pH-neutral cleaner made for natural stone and a soft mop or cloth. Avoid vinegar, lemon, bleach, and most bathroom sprays, which can etch marble. Wiping spills quickly and using mats at entries helps the stone stay clean much longer.',
      },
      {
        q: 'Can you clean heated tile floors?',
        a: 'Yes. Radiant floor heating doesn’t change how tile is cleaned, but please turn the heat off a few hours before we arrive. Heated tile can dry cleaning solution too fast and leave streaks. You can turn it back on once the floor is fully dry.',
      },
    ],
    ctaTitle: 'Book Tile and Grout Cleaning in Beverly Hills Today',
    ctaIntro:
      'Tell us which rooms and surfaces need cleaning, or have your house manager send photos, and we’ll confirm your exact price before any work begins.',
    ctaHideLink: true,
    ctaActionsMode: 'whatsapp-call',
    ctaTrustBadges: [
      'Stone-safe products',
      'No travel fees',
      '7-day re-treat guarantee',
    ],
  },
  'west-hollywood': {
    title: 'West Hollywood Tile and Grout Cleaning | IQORA Cleaning',
    description:
      'Tile and grout cleaning in West Hollywood from $5 per sq ft, for apartment bathrooms, subway tile, and glass mosaics. Move-out ready, with showers from $225',
    heroBadge: 'Apartment bathrooms & kitchens',
    breadcrumbServiceLabel: 'Tile and Grout Cleaning',
    heroCtaMode: 'whatsapp-call',
    trustStrip: [
      'Move-out ready',
      'Showers from $225',
      'Same-day appointments',
      '7-day re-treat guarantee',
    ],
    introBadge: 'West Hollywood tile and grout cleaning',
    introHeading: 'Tile and Grout Cleaning Services in West Hollywood',
    intro:
      'Most tile in West Hollywood lives in small spaces that get used hard. Apartment bathrooms in the Norma Triangle and West Hollywood West have subway tile walls with long grout lines that hold soap scum, and newer condos along the Sunset Strip add glass mosaic accents and steam showers. With so many renters, tile and grout cleaning often comes up right before move-out, when dark grout and hair dye stains can affect an inspection.',
    introSecondarySegments: [
      { text: 'IQORA’s ' },
      {
        linkText: 'tile and grout cleaning',
        href: 'https://iqoracleaningservices.com/tile-and-grout-cleaning-services/',
      },
      {
        textAfter:
          ' breaks down soap scum and minerals, scrubs each grout line, and uses non-abrasive products on glass tile so it doesn’t scratch. Our portable equipment is carried in by hand, so walk-up apartments are no problem, and same-day appointments are often available.',
      },
    ],
    ownerNote:
      'Owner Gurbaj Singh has spent 5 years cleaning apartment homes across Los Angeles, including many West Hollywood bathrooms cleaned just before a move-out inspection.',
    priceSummary: '$5 per sq ft',
    imageAlt:
      'Subway tile shower and grout cleaning in a West Hollywood apartment by IQORA Cleaning Services',
    benefitsHeading: 'What’s Included in Every West Hollywood Tile and Grout Cleaning',
    benefits: [
      {
        title: 'Soap Scum and Mineral Removal',
        text: 'Shower walls and floors are treated to break down soap film, body oils, and hard water minerals.',
      },
      {
        title: 'Glass Tile Care',
        text: 'Glass mosaics are cleaned with soft brushes and non-abrasive products that won’t scratch them.',
      },
      {
        title: 'Stain Treatment in Grout',
        text: 'Hair dye and other bathroom stains are pre-treated, with color sealing as an option for stains that won’t lift.',
      },
      {
        title: 'Steam Shower Cleaning',
        text: 'Walls, ceilings, and benches in steam showers are cleaned, with care taken around the steam outlet.',
      },
      {
        title: 'Honest Caulk Check',
        text: 'We point out caulk that has mildew growing behind it, since that needs replacing rather than cleaning.',
      },
      {
        title: '7-Day Re-Treat Guarantee',
        text: 'If a treated spot reappears within 7 days, we come back to re-treat it free, as part of our',
        linkText: 'satisfaction guarantee',
        linkHref: 'https://iqoracleaningservices.com/satisfaction-guarantee/',
        linkSuffix: '.',
      },
    ],
    processHeading: 'How We Clean Tile and Grout in West Hollywood Homes',
    process: [
      {
        title: 'Inspection and Measuring',
        text: 'We check tile type, grout, and caulk, measure each area, and confirm your price.',
      },
      {
        title: 'Pre-Treatment',
        text: 'Soap scum, minerals, grease, and stains are pre-treated with products matched to the tile.',
      },
      {
        title: 'Scrubbing and Rinsing',
        text: 'Every grout line is scrubbed, then the tile is rinsed and extracted so no film is left behind.',
      },
      {
        title: 'Sealing and Move-Out Check',
        text: 'Grout can be sealed if you’d like, and we walk through the results with you before inspection day.',
      },
    ],
    pricingHeading: 'Tile and Grout Cleaning Prices in West Hollywood',
    pricingIntro:
      'A 35 sq ft apartment bathroom floor with a shower comes to $400, and a kitchen backsplash is priced at $5 per sq ft. These figures match our ',
    pricingLinkText: 'posted prices for tile, carpet, and upholstery cleaning',
    pricingLinkHref: 'https://iqoracleaningservices.com/cleaning-services-pricing/',
    pricingOutro: ', and your total is confirmed before any cleaning starts.',
    pricingChecklist: [
      'Measured and confirmed before work starts',
      'No hourly charges',
      'Same-day appointments often available',
    ],
    pricingRows: TILE_AND_GROUT_CLEANING_PAGE.pricingRows,
    areasHeading: 'Tile and Grout Cleaning Across West Hollywood and Nearby Cities',
    hideCityCards: true,
    hideRelated: true,
    areasParagraphs: [
      [
        {
          text: 'We clean tile and grout throughout West Hollywood, including the Norma Triangle, West Hollywood West, West Hollywood North, the Rainbow District, the Sunset Strip area, and the Design District. Walk-ups, courtyard buildings, and high-rise condos all get the same service.',
        },
      ],
      [
        { text: 'Just west, marble foyers, limestone baths, and stone showers make ' },
        {
          linkText: 'tile and grout cleaning in Beverly Hills',
          href: 'https://iqoracleaningservices.com/tile-and-grout-cleaning-services-in-beverly-hills/',
        },
        { textAfter: ' all about pH-neutral, stone-safe care.' },
      ],
      [
        { text: 'To the east, Spanish Revival bathrooms and Saltillo floors keep ' },
        {
          linkText: 'tile and grout cleaning in Los Angeles',
          href: 'https://iqoracleaningservices.com/tile-and-grout-cleaning-services-in-los-angeles/',
        },
        { textAfter: ' focused on vintage tile and fragile older grout.' },
      ],
    ],
    faqHeading: 'West Hollywood Tile and Grout Cleaning FAQs',
    faqs: [
      {
        q: 'Which West Hollywood neighborhoods do you serve for tile and grout cleaning?',
        a: 'We clean tile and grout throughout West Hollywood, including the Norma Triangle, West Hollywood West, West Hollywood North, the Rainbow District, the Sunset Strip area, and the Design District. Send us your address if you’re unsure.',
      },
      {
        q: 'Can tile and grout cleaning help me get my deposit back?',
        a: 'It can help. Dark grout and soap scum in bathrooms and kitchens are common reasons for move-out cleaning charges. Clean tile and grout make a better impression at inspection, though your landlord decides what’s deducted under your lease.',
      },
      {
        q: 'How much does it cost to clean a small apartment bathroom?',
        a: 'Tile cleaning is $5 per sq ft, so a 35 sq ft bathroom floor is $175, and a shower adds $225, for a total of $400. Clear grout sealing on the floor adds $0.90 per sq ft. Your exact total is confirmed with you before any cleaning starts.',
      },
      {
        q: 'Can you clean glass mosaic tile?',
        a: 'Yes. Glass mosaic tile scratches more easily than ceramic, and its small pieces leave lots of grout to clean. We use soft brushes and non-abrasive products on the glass, scrub the grout lines carefully, and rinse so no film is left on the surface.',
      },
      {
        q: 'Can you clean subway tile?',
        a: 'Yes. Subway tile is glazed ceramic that’s easy to clean, but its long grout lines collect soap scum in showers and grease on backsplashes. We pre-treat and scrub each line, then rinse, so white grout looks white again against the tile.',
      },
      {
        q: 'Can you remove hair dye stains from bathroom grout?',
        a: 'Sometimes. Hair dye stains porous grout quickly, and older stains can be permanent. Fresh dye often lightens a lot with pre-treatment and scrubbing. If a stain won’t lift fully, color sealing can cover it with a uniform shade across the grout.',
      },
      {
        q: 'Can you clean a steam shower?',
        a: 'Yes. Steam showers stay damp longer than standard showers, so mildew and mineral deposits build up on walls, ceilings, and benches. We clean the tile and grout like a standard shower, priced at $225, and avoid getting cleaner into the steam outlet.',
      },
      {
        q: 'Why does my dark grout have a white haze?',
        a: 'White haze on dark grout is usually soap residue, hard water minerals, or efflorescence, which is salt rising from the grout itself. Cleaning removes residue and minerals. Efflorescence can return if moisture keeps moving through the grout.',
      },
      {
        q: 'Do I need to clear my bathroom before you arrive?',
        a: 'It helps. Please remove toiletries, bath mats, shower caddies, and anything stored on the floor or in the shower. That lets us reach every tile and grout line, and keeps your products safe from water and cleaning solution during the visit.',
      },
      {
        q: 'Can you remove mildew from shower caulk?',
        a: 'Only from the surface. Mildew often grows behind or inside caulk, where cleaning can’t reach. If black spots remain after cleaning, the caulk usually needs to be cut out and replaced. We’ll point this out so you know what cleaning can do.',
      },
    ],
    ctaTitle: 'Book Tile and Grout Cleaning in West Hollywood Today',
    ctaIntro:
      'Send us a photo of your bathroom or kitchen tile and your move-out date if you have one, and we’ll confirm your exact price before any work begins.',
    ctaHideLink: true,
    ctaActionsMode: 'whatsapp-call',
    ctaTrustBadges: [
      'Move-out ready',
      'No travel fees',
      '7-day re-treat guarantee',
    ],
  },
  'culver-city': {
    title: 'Tile and Grout Cleaning in Culver City, CA | IQORA Cleaning',
    description:
      'Tile and grout cleaning in Culver City from $5 per sq ft, for busy family kitchens, laundry rooms, and condo baths. Food stains and grime lifted, sealing too.',
    heroBadge: 'Family kitchens & condos',
    breadcrumbServiceLabel: 'Tile and Grout Cleaning',
    heroCtaMode: 'whatsapp-call',
    trustStrip: [
      'Kid and pet safe',
      'Grout sealing available',
      'Same-day appointments',
      '7-day re-treat guarantee',
    ],
    introBadge: 'Culver City tile and grout cleaning',
    introHeading: 'Tile and Grout Cleaning in Culver City',
    intro:
      'In Culver City’s family homes, the kitchen floor takes the most punishment. Coffee, juice, and pasta sauce land on the tile in Carlson Park and Sunkist Park kitchens, kids leave crayon and marker in the grout, and laundry rooms collect detergent spills and lint. Newer condos near Downtown Culver City and Fox Hills add textured non-slip tile and epoxy grout, which look different and need different care.',
    introSecondarySegments: [
      { text: 'IQORA’s ' },
      {
        linkText: 'tile and grout cleaning',
        href: 'https://iqoracleaningservices.com/tile-and-grout-cleaning-services/',
      },
      {
        textAfter:
          ' pre-treats food, drink, and kids’ stains in the grout, uses stiffer brushes on textured tile, and rinses thoroughly so floors are safe for little feet and paws within about an hour. Sealing can be added in the same visit to make the next spill easier to wipe up.',
      },
    ],
    ownerNote:
      'Owner Gurbaj Singh has spent 5 years cleaning homes across Southern California, and family kitchens with food-stained grout are some of the most common floors he cleans.',
    priceSummary: '$5 per sq ft',
    imageAlt:
      'Family kitchen tile and grout cleaning in a Culver City home by IQORA Cleaning Services',
    benefitsHeading: 'What’s Included in Every Culver City Tile and Grout Cleaning',
    benefits: [
      {
        title: 'Food and Drink Stain Treatment',
        text: 'Coffee, wine, juice, and sauce stains in kitchen grout get pre-treatment before scrubbing.',
      },
      {
        title: 'Kids’ Mess Removal',
        text: 'Crayon and marker are lifted from grout lines with spotters matched to wax or dye.',
      },
      {
        title: 'Textured Tile Scrubbing',
        text: 'Non-slip and textured tile is scrubbed with stiffer brushes that reach into every ridge.',
      },
      {
        title: 'Epoxy and Sealed Grout Care',
        text: 'Epoxy and previously sealed grout are cleaned with products that won’t strip or dull them.',
      },
      {
        title: 'Laundry Room Floors',
        text: 'Detergent spills and lint are cleaned from laundry room tile, leaving no sticky residue.',
      },
      {
        title: '7-Day Re-Treat Guarantee',
        text: 'If a treated spot reappears within 7 days, we come back to re-treat it free under our',
        linkText: 'satisfaction guarantee',
        linkHref: 'https://iqoracleaningservices.com/satisfaction-guarantee/',
        linkSuffix: '.',
      },
    ],
    processHeading: 'How We Clean Tile and Grout in Culver City Homes',
    process: [
      {
        title: 'Inspection and Measuring',
        text: 'We check tile and grout type, note stains, measure each room, and confirm your price.',
      },
      {
        title: 'Stain-Specific Pre-Treatment',
        text: 'Food, drink, crayon, and marker stains each get a pre-treatment matched to them.',
      },
      {
        title: 'Scrubbing and Rinsing',
        text: 'Grout and textured tile are scrubbed, then rinsed and extracted so no residue is left.',
      },
      {
        title: 'Sealing and Ready Time',
        text: 'Grout can be sealed if you’d like, and we tell you when the floor is safe for kids and pets again.',
      },
    ],
    pricingHeading: 'Tile and Grout Cleaning Prices in Culver City',
    pricingIntro:
      'A 200 sq ft kitchen and dining area is $1,000, or $1,180 with clear grout sealing, and a laundry room is priced at the same $5 per sq ft. These figures come straight from our ',
    pricingLinkText: 'price list for tile, carpet, and upholstery cleaning',
    pricingLinkHref: 'https://iqoracleaningservices.com/cleaning-services-pricing/',
    pricingOutro: ', and your total is confirmed before any cleaning starts.',
    pricingChecklist: [
      'Measured and confirmed before work starts',
      'No hourly charges',
      'Same-day appointments often available',
    ],
    pricingRows: TILE_AND_GROUT_CLEANING_PAGE.pricingRows,
    areasHeading: 'Tile and Grout Cleaning Across Culver City and Nearby Cities',
    hideCityCards: true,
    hideRelated: true,
    areasParagraphs: [
      [
        {
          text: 'We clean tile and grout throughout Culver City, including Downtown Culver City, Carlson Park, Blair Hills, Culver Crest, Fox Hills, Sunkist Park, Lindberg Park, and Culver West. Family homes, townhomes, and condos all get the same service.',
        },
      ],
      [
        { text: 'Toward the coast, humid bathrooms with mildew-prone grout and patterned cement tile make ' },
        {
          linkText: 'tile and grout cleaning in Santa Monica',
          href: 'https://iqoracleaningservices.com/tile-and-grout-cleaning-services-in-santa-monica/',
        },
        { textAfter: ' a little different from cleaning inland.' },
      ],
      [
        { text: 'Down in the South Bay, family kitchens, entryways, and tiled hearths shape ' },
        {
          linkText: 'tile and grout cleaning in Torrance',
          href: 'https://iqoracleaningservices.com/tile-and-grout-cleaning-services-in-torrance/',
        },
        { textAfter: '.' },
      ],
    ],
    faqHeading: 'Culver City Tile and Grout Cleaning FAQs',
    faqs: [
      {
        q: 'Which Culver City neighborhoods do you serve for tile and grout cleaning?',
        a: 'We clean tile and grout throughout Culver City, including Downtown Culver City, Carlson Park, Blair Hills, Culver Crest, Fox Hills, Sunkist Park, Lindberg Park, and Culver West. Send us your address if you’re not sure we cover it.',
      },
      {
        q: 'Can you remove food and drink stains from kitchen grout?',
        a: 'Usually, yes. Coffee, wine, juice, and tomato sauce soak into porous grout and leave dark spots. We pre-treat each stain and scrub the grout lines before rinsing. Older stains may lighten rather than vanish, and color sealing can even them out.',
      },
      {
        q: 'How much does it cost to clean a kitchen and dining area?',
        a: 'Tile cleaning is $5 per sq ft, so a 200 sq ft kitchen and dining area comes to $1,000. Adding clear grout sealing at $0.90 per sq ft brings it to $1,180. We measure the floor with you and confirm your exact total before any work begins.',
      },
      {
        q: 'Can you clean textured or non-slip tile?',
        a: 'Yes. Textured and non-slip tile has a rough surface that grabs dirt and holds it in tiny ridges, so it looks dingy even after mopping. We use stiffer brushes that reach into the texture, then rinse and extract so the dirt doesn’t settle back.',
      },
      {
        q: 'Can you clean epoxy grout?',
        a: 'Yes. Epoxy grout is much less porous than standard cement grout, so it resists stains and doesn’t need sealing. It can still collect surface grime and soap film. We clean it with products safe for epoxy and rinse well so it keeps its color.',
      },
      {
        q: 'Can you remove crayon or marker from grout?',
        a: 'Usually, yes. Crayon is waxy and marker is dye-based, and both can sink into grout lines. We use a spotter matched to each one before scrubbing and rinsing. Permanent marker in light grout may lighten rather than fully disappear.',
      },
      {
        q: 'Can you clean tile in a laundry room?',
        a: 'Yes. Laundry room floors collect detergent spills, lint, and dirt from shoes and baskets, which build up in the grout. We clean them like any tile floor, at $5 per sq ft, and make sure no soapy residue is left behind to make the floor sticky.',
      },
      {
        q: 'Is tile and grout cleaning safe for kids and pets?',
        a: 'Yes. We rinse and extract after cleaning so little residue is left on the floor. Keep kids and pets off the area until it’s dry, usually about an hour. If grout sealing is applied, keep them off it for the rest of the day while it cures.',
      },
      {
        q: 'Can you clean grout that’s already been sealed?',
        a: 'Yes. Sealer slows staining, but sealed grout still collects surface dirt and wears unevenly over time. We clean it with products that won’t strip a healthy sealer, and if the old sealer has mostly worn away, resealing can be added in the same visit.',
      },
      {
        q: 'Is a steam mop safe for my grout?',
        a: 'Use it with caution. Frequent steam can soften or wear away grout sealer and may loosen older grout over time. It’s also not safe for some natural stone. A damp mop with a pH-neutral cleaner is usually the safer choice for regular cleaning.',
      },
    ],
    ctaTitle: 'Book Tile and Grout Cleaning in Culver City Today',
    ctaIntro:
      'Send us a photo of your kitchen or laundry room floor and a rough size of each room, and we’ll confirm your exact price before any work begins.',
    ctaHideLink: true,
    ctaActionsMode: 'whatsapp-call',
    ctaTrustBadges: [
      'Kid and pet safe',
      'No travel fees',
      '7-day re-treat guarantee',
    ],
  },
  glendale: {
    title: 'Tile and Grout Cleaning in Glendale, CA | IQORA Cleaning',
    description:
      'Tile and grout cleaning in Glendale from $5 per sq ft, for marble, travertine, and porcelain in homes and condos. Stone-safe products, plus grout color sealing.',
    heroBadge: 'Marble & stone-safe',
    breadcrumbServiceLabel: 'Tile and Grout Cleaning',
    heroCtaMode: 'whatsapp-call',
    trustStrip: [
      'pH-neutral stone care',
      'Color sealing available',
      'Same-day appointments',
      '7-day re-treat guarantee',
    ],
    introBadge: 'Glendale tile and grout cleaning',
    introHeading: 'Tile and Grout Cleaning in Glendale',
    intro:
      'Glendale homes often have more natural stone than people expect. Spanish-style houses in Rossmoyne and Adams Hill pair original tile with travertine and marble added in later remodels, while high-rise condos in Downtown Glendale feature large-format porcelain with thin grout lines that show every bit of dirt. Marble entries and kitchens are common across the city, and they’re easily damaged by the acidic cleaners many people use at home.',
    introSecondarySegments: [
      { text: 'IQORA’s ' },
      {
        linkText: 'stone-safe tile and grout cleaning',
        href: 'https://iqoracleaningservices.com/tile-and-grout-cleaning-services/',
      },
      {
        textAfter:
          ' uses pH-neutral products on marble and travertine, degreasers only where the surface can take them, and color sealing when stained grout needs a uniform, fresh look. We’re also honest about what cleaning can’t fix, such as etching, which needs a stone restoration specialist.',
      },
    ],
    ownerNote:
      'Owner Gurbaj Singh has spent 5 years cleaning homes in Glendale and nearby cities, from marble condo entries to original tile in Verdugo Woodlands homes.',
    priceSummary: '$5 per sq ft',
    imageAlt:
      'Marble entryway and grout cleaning in a Glendale home by IQORA Cleaning Services',
    benefitsHeading: 'What’s Included in Every Glendale Tile and Grout Cleaning',
    benefits: [
      {
        title: 'Stone Identification',
        text: 'Marble, travertine, limestone, and porcelain are identified first, since stone reacts to the wrong cleaner.',
      },
      {
        title: 'pH-Neutral Stone Cleaning',
        text: 'Natural stone is cleaned with stone-safe products and soft agitation that won’t etch or scratch it.',
      },
      {
        title: 'Travertine Pit Cleaning',
        text: 'Brushes reach into travertine’s natural holes and filled areas, where dirt collects and darkens.',
      },
      {
        title: 'Kitchen Grease Removal',
        text: 'Grout near the stove gets a degreasing pre-treatment on tile that can safely take it.',
      },
      {
        title: 'Rugs on Stone Entries',
        text: 'A rug over a marble entry catches grit before it can scratch the stone, and',
        linkText: 'area rug cleaning',
        linkHref: 'https://iqoracleaningservices.com/area-rug-cleaning-services/',
        linkSuffix: ' is $60 when done in the same visit as your floors.',
      },
      {
        title: '7-Day Re-Treat Guarantee',
        text: 'If a treated spot reappears within 7 days, we come back to re-treat it free.',
      },
    ],
    processHeading: 'How We Clean Tile and Grout in Glendale Homes',
    process: [
      {
        title: 'Inspection and Measuring',
        text: 'We identify each surface, note etching or damage, measure the area, and confirm your price.',
      },
      {
        title: 'Surface-Matched Pre-Treatment',
        text: 'Stone gets pH-neutral cleaner, while porcelain and ceramic can take stronger degreasers.',
      },
      {
        title: 'Scrubbing and Rinsing',
        text: 'Grout lines are scrubbed, then the floor is rinsed and extracted so no residue is left to streak.',
      },
      {
        title: 'Color or Clear Sealing',
        text: 'If you choose sealing, we apply it to dry grout and explain how to care for the floor while it cures.',
      },
    ],
    pricingHeading: 'Tile and Grout Cleaning Prices in Glendale',
    pricingIntro:
      'A 120 sq ft entryway and hallway is $600, or $786 with color sealing, and marble and travertine are cleaned at the same $5 per sq ft as porcelain. These figures come from our ',
    pricingLinkText: 'tile, carpet, and upholstery cleaning price list',
    pricingLinkHref: 'https://iqoracleaningservices.com/cleaning-services-pricing/',
    pricingOutro: ', and your total is confirmed before any cleaning starts.',
    pricingChecklist: [
      'Measured and confirmed before work starts',
      'No hourly charges',
      'Same-day appointments often available',
    ],
    pricingRows: TILE_AND_GROUT_CLEANING_PAGE.pricingRows,
    areasHeading: 'Tile and Grout Cleaning Across Glendale and Nearby Cities',
    hideCityCards: true,
    hideRelated: true,
    areasParagraphs: [
      [
        {
          text: 'We clean tile and grout throughout Glendale, including Adams Hill, Rossmoyne, Verdugo Woodlands, Sparr Heights, Chevy Chase Canyon, Glenoaks Canyon, Kenneth Village, and Downtown Glendale. Single-family homes and high-rise condos all get the same stone-safe care.',
        },
      ],
      [
        { text: 'Just east, original 1920s kitchen and bathroom tile in Craftsman homes makes ' },
        {
          linkText: 'tile and grout cleaning in Pasadena',
          href: 'https://iqoracleaningservices.com/tile-and-grout-cleaning-services-in-pasadena/',
        },
        { textAfter: ' about lifting decades of grime from vintage grout.' },
      ],
      [
        { text: 'To the west, tile countertops, mosaic shower floors, and hard water spots shape ' },
        {
          linkText: 'tile and grout cleaning in Burbank',
          href: 'https://iqoracleaningservices.com/tile-and-grout-cleaning-services-in-burbank/',
        },
        { textAfter: '.' },
      ],
    ],
    faqHeading: 'Glendale Tile and Grout Cleaning FAQs',
    faqs: [
      {
        q: 'Which Glendale neighborhoods do you serve for tile and grout cleaning?',
        a: 'We clean tile and grout throughout Glendale, including Adams Hill, Rossmoyne, Verdugo Woodlands, Sparr Heights, Chevy Chase Canyon, Glenoaks Canyon, Kenneth Village, and Downtown Glendale. Send us your address if you’re unsure.',
      },
      {
        q: 'Can you clean marble floors?',
        a: 'Yes. Marble is soft and reacts with acids, so vinegar or many store cleaners can etch it. We use pH-neutral, stone-safe products and soft agitation, then rinse thoroughly. Cleaning removes dirt and grime, though it doesn’t polish the stone.',
      },
      {
        q: 'Can you remove etching from marble?',
        a: 'No. Etching is a dull mark where acid from lemon, wine, or cleaners has eaten into the marble’s surface. It’s damage rather than a stain, so cleaning won’t remove it. A stone restoration specialist can hone and polish etched areas.',
      },
      {
        q: 'Can you clean travertine tile?',
        a: 'Yes. Travertine has natural pits and holes, often filled at the factory, that trap dirt. We use stone-safe products and brushes that reach into the surface without scratching it, and we’ll point out any fill that has come loose or worn away.',
      },
      {
        q: 'How much does it cost to clean an entryway and hallway?',
        a: 'Tile and grout cleaning is $5 per sq ft, so a 120 sq ft entryway and hallway is $600. Adding color sealing at $1.55 per sq ft brings it to $786. We measure the area with you and confirm your exact total before any work begins.',
      },
      {
        q: 'Can color sealing change the color of my grout?',
        a: 'Yes. Color sealing coats the grout in a uniform shade, so you can match the original color or choose a new one, like going from stained white to a soft gray. It also hides permanent stains and protects the grout from new ones.',
      },
      {
        q: 'Can you clean large-format porcelain tile with thin grout lines?',
        a: 'Yes. Large porcelain tiles are dense and easy to clean, but the thin grout lines between them still trap dirt and show it clearly. We clean the tile surface and scrub each grout line, then rinse so no residue leaves streaks.',
      },
      {
        q: 'Do I need to move furniture off my tile floors?',
        a: 'It helps to move small items like chairs, rugs, and side tables. We can work around large furniture or move lighter pieces with you. Anything left in place stays protected, though the tile directly underneath won’t be cleaned.',
      },
      {
        q: 'Can you remove cooking grease from grout near the stove?',
        a: 'Usually, yes. Grease splatter settles into grout around the stove and on kitchen floors, turning it dark and sticky. A degreasing pre-treatment breaks it down before scrubbing and rinsing. Sealing afterward helps grout resist the next splatter.',
      },
      {
        q: 'Will tile cleaning make my floor slippery?',
        a: 'No. We rinse the tile thoroughly after cleaning so no soap or residue is left behind, which is often what makes tile feel slick. Floors are walkable once dry, and properly cleaned tile usually feels less slippery than it did before.',
      },
    ],
    ctaTitle: 'Book Tile and Grout Cleaning in Glendale Today',
    ctaIntro:
      'Send us a photo of your tile or stone and a rough size of the area, and we’ll confirm your exact price before any work begins.',
    ctaHideLink: true,
    ctaActionsMode: 'whatsapp-call',
    ctaTrustBadges: [
      'Stone-safe products',
      'No travel fees',
      '7-day re-treat guarantee',
    ],
  },
  burbank: {
    title: 'Tile and Grout Cleaning in Burbank, CA | IQORA Cleaning',
    description:
      'Tile and grout cleaning in Burbank from $5 per sq ft, for mid-century bathrooms, tile countertops, and kitchen floors. Hard water and grime lifted, sealing too.',
    heroBadge: 'Mid-century tile specialists',
    breadcrumbServiceLabel: 'Tile and Grout Cleaning',
    heroCtaMode: 'whatsapp-call',
    trustStrip: [
      'Countertops and floors',
      'Hard water treatment',
      'Same-day appointments',
      '7-day re-treat guarantee',
    ],
    introBadge: 'Burbank tile and grout cleaning',
    introHeading: 'Tile and Grout Cleaning in Burbank',
    intro:
      'Burbank’s mid-century homes are full of original tile. Ranch houses in Magnolia Park and the Burbank Hills often still have 1950s pastel bathrooms, tiled kitchen countertops with grout lines that trap coffee and grease, and small mosaic or penny tile on shower floors. Hot valley summers add another problem: hard water evaporates quickly on shower walls, leaving white mineral spots that build up year after year.',
    introSecondarySegments: [
      { text: 'IQORA’s ' },
      {
        linkText: 'tile and grout cleaning',
        href: 'https://iqoracleaningservices.com/tile-and-grout-cleaning-services/',
      },
      {
        textAfter:
          ' checks the condition of older grout before scrubbing, uses descaling treatments safe for glazed ceramic, and works narrow brushes into mosaic joints. Countertops, backsplashes, showers, and floors can all be cleaned in one visit, with sealing to keep them clean longer.',
      },
    ],
    ownerNote:
      'Owner Gurbaj Singh has spent 5 years cleaning homes in Burbank and across the San Fernando Valley, where original mid-century tile is still common.',
    priceSummary: '$5 per sq ft',
    imageAlt:
      'Mid-century tile countertop cleaning in a Burbank kitchen by IQORA Cleaning Services',
    benefitsHeading: 'What’s Included in Every Burbank Tile and Grout Cleaning',
    benefits: [
      {
        title: 'Grout Condition Check',
        text: 'Older grout and caulk are checked first, and any loose areas are pointed out before cleaning.',
      },
      {
        title: 'Countertop Grout Cleaning',
        text: 'Tiled countertops are pre-treated for food and grease, then each grout line is scrubbed and rinsed.',
      },
      {
        title: 'Hard Water Treatment',
        text: 'White mineral deposits on shower tile get a descaling treatment safe for ceramic and porcelain.',
      },
      {
        title: 'Mosaic and Penny Tile',
        text: 'Narrow brushes reach the extra grout between small tiles, so mosaic floors look even again.',
      },
      {
        title: 'Pet Odor in Grout',
        text: 'Urine soaked into porous grout gets enzyme treatment to break down the source of the smell.',
      },
      {
        title: '7-Day Re-Treat Guarantee',
        text: 'If a treated spot reappears within 7 days, we come back to re-treat it free under our',
        linkText: 'satisfaction guarantee',
        linkHref: 'https://iqoracleaningservices.com/satisfaction-guarantee/',
        linkSuffix: '.',
      },
    ],
    processHeading: 'How We Clean Tile and Grout in Burbank Homes',
    process: [
      {
        title: 'Inspection and Measuring',
        text: 'We check tile and grout condition, measure each area with you, and confirm your price.',
      },
      {
        title: 'Targeted Pre-Treatment',
        text: 'Degreasers go on countertops and kitchen floors, descalers in showers, and enzymes where pets have had accidents.',
      },
      {
        title: 'Scrubbing and Rinsing',
        text: 'Grout lines are scrubbed by machine or by hand, then rinsed and extracted with hot water.',
      },
      {
        title: 'Sealing and Care Tips',
        text: 'Clear or color sealer is applied if you choose it, and we explain how to keep showers dry and mineral-free.',
      },
    ],
    pricingHeading: 'Tile and Grout Cleaning Prices in Burbank',
    pricingIntro:
      'A 150 sq ft kitchen floor is $750, or $885 with clear grout sealing, and a shower is $225. Every price is taken from our ',
    pricingLinkText: 'standard tile, carpet, and upholstery cleaning prices',
    pricingLinkHref: 'https://iqoracleaningservices.com/cleaning-services-pricing/',
    pricingOutro:
      ', and we measure with you and confirm your total before any cleaning starts.',
    pricingChecklist: [
      'Measured and confirmed before work starts',
      'No hourly charges',
      'Same-day appointments often available',
    ],
    pricingRows: TILE_AND_GROUT_CLEANING_PAGE.pricingRows,
    areasHeading: 'Tile and Grout Cleaning Across Burbank and Nearby Cities',
    hideCityCards: true,
    hideRelated: true,
    areasParagraphs: [
      [
        {
          text: 'We clean tile and grout throughout Burbank, including Magnolia Park, the Rancho Equestrian area, the Burbank Hills, the Media District, Downtown Burbank, and the neighborhoods near Toluca Lake. Ranch homes, townhomes, and condos all get the same careful service.',
        },
      ],
      [
        { text: 'Just east, marble, travertine, and large-format porcelain in homes and high-rise condos make ' },
        {
          linkText: 'tile and grout cleaning in Glendale',
          href: 'https://iqoracleaningservices.com/tile-and-grout-cleaning-services-in-glendale/',
        },
        { textAfter: ' about stone-safe products and color sealing.' },
      ],
      [
        { text: 'To the south, 1920s bathrooms, Saltillo floors, and Talavera accents shape ' },
        {
          linkText: 'tile and grout cleaning in Los Angeles',
          href: 'https://iqoracleaningservices.com/tile-and-grout-cleaning-services-in-los-angeles/',
        },
        { textAfter: '.' },
      ],
    ],
    faqHeading: 'Burbank Tile and Grout Cleaning FAQs',
    faqs: [
      {
        q: 'Which Burbank neighborhoods do you serve for tile and grout cleaning?',
        a: 'We clean tile and grout throughout Burbank, including Magnolia Park, the Rancho Equestrian area, the Burbank Hills, the Media District, Downtown Burbank, and the neighborhoods near Toluca Lake. Send us your address if you’re unsure.',
      },
      {
        q: 'Can you clean tile countertops?',
        a: 'Yes. Tile countertops, common in mid-century Burbank kitchens, have grout lines that trap food, grease, and coffee. We pre-treat and scrub each line, then rinse thoroughly. Sealing afterward helps countertop grout resist new stains from daily use.',
      },
      {
        q: 'Can you remove hard water spots from shower tile?',
        a: 'Usually, yes. Hard water leaves white mineral deposits on tile and glass, especially in hot valley summers when water evaporates fast. We use a descaling treatment safe for ceramic and porcelain. Heavy, years-old buildup may lighten rather than fully clear.',
      },
      {
        q: 'How much does it cost to clean and seal a kitchen floor?',
        a: 'Tile and grout cleaning is $5 per sq ft, so a 150 sq ft kitchen floor is $750. Adding clear grout sealing at $0.90 per sq ft brings it to $885. We measure the area with you and confirm your exact total before any cleaning starts.',
      },
      {
        q: 'Can you clean small mosaic or penny tile?',
        a: 'Yes. Mosaic and penny tile have far more grout than standard tile, so they hold more dirt and look gray faster. We use narrow brushes to work the grout between each small piece, then rinse well so no cleaner is left in the joints.',
      },
      {
        q: 'Can you remove pink or orange stains in the shower?',
        a: 'Usually, yes. The pink or orange film in shower corners is usually airborne bacteria that thrive on soap residue and moisture. We clean it from the tile and grout, and keeping the shower dry and well-ventilated helps stop it coming back.',
      },
      {
        q: 'Should I seal my grout after cleaning?',
        a: 'It’s usually worth it. Clean grout is porous and absorbs spills and mop water again quickly. Sealing slows that down, so the grout stays clean longer. Floors in kitchens and entryways, and grout in showers, benefit the most from sealing.',
      },
      {
        q: 'Can you remove pet urine odor from tile grout?',
        a: 'Often, yes. Urine soaks into porous grout and can keep smelling long after the tile is wiped. We use an enzyme treatment that breaks down the urine in the grout, then rinse. Heavily soaked grout may need treatment more than once, or replacing.',
      },
      {
        q: 'How often should tile and grout be professionally cleaned?',
        a: 'For most kitchens and busy floors, every 12 to 24 months keeps grout from darkening. Showers may need it more often in homes with hard water. Sealed grout stays cleaner longer, so you may be able to go longer between cleanings.',
      },
      {
        q: 'Can you clean tile in older Burbank homes without damaging it?',
        a: 'Yes. Original tile in 1940s and 1950s homes is usually tough glazed ceramic, but older grout and caulk can be fragile. We check the grout first, use controlled agitation, and point out any loose areas before we start cleaning them.',
      },
    ],
    ctaTitle: 'Book Tile and Grout Cleaning in Burbank Today',
    ctaIntro:
      'Send us a photo of your floors, countertops, or shower and a rough size of each area, and we’ll confirm your exact price before any work begins.',
    ctaHideLink: true,
    ctaActionsMode: 'whatsapp-call',
    ctaTrustBadges: [
      'Mid-century tile care',
      'No travel fees',
      '7-day re-treat guarantee',
    ],
  },
  'santa-ana': {
    title: 'Tile and Grout Cleaning in Santa Ana, CA | IQORA Cleaning',
    description:
      'Tile and grout cleaning in Santa Ana from $5 per sq ft, for historic bathrooms, rental units, and handmade tile. DIY grout fixes corrected, sealing available.',
    heroBadge: 'Historic homes & rentals',
    breadcrumbServiceLabel: 'Tile and Grout Cleaning',
    heroCtaMode: 'whatsapp-call',
    trustStrip: [
      'Handmade tile care',
      'Landlord turnovers',
      'No travel fees',
      '7-day re-treat guarantee',
    ],
    introBadge: 'Santa Ana tile and grout cleaning',
    introHeading: 'Tile and Grout Cleaning in Santa Ana',
    intro:
      'Santa Ana has a lot of tile that’s been lived with for a long time. Historic homes in Floral Park and French Park often have handmade, crackle-glazed tile in bathrooms and kitchens, and some older bathrooms have been refinished with a painted coating over the original tile. Rental units across the city turn over regularly, and many owners have tried grout pens, paint kits, or bleach, leaving grout patchy or peeling.',
    introSecondarySegments: [
      { text: 'IQORA’s ' },
      {
        linkText: 'tile and grout cleaning service',
        href: 'https://iqoracleaningservices.com/tile-and-grout-cleaning-services/',
      },
      {
        textAfter:
          ' uses gentle, pH-neutral products on handmade and coated tile, removes loose flakes of DIY grout paint, and evens out patchy grout before color sealing gives it one fresh shade. Landlords can book around turnover dates, and single rooms are welcome too.',
      },
    ],
    ownerNote:
      'Owner Gurbaj Singh has spent 5 years cleaning homes across Southern California, from historic Santa Ana bathrooms to rental units between tenants.',
    priceSummary: '$5 per sq ft',
    imageAlt:
      'Handmade bathroom tile and grout cleaning in a historic Santa Ana home by IQORA Cleaning Services',
    benefitsHeading: 'What’s Included in Every Santa Ana Tile and Grout Cleaning',
    benefits: [
      {
        title: 'Handmade Tile Care',
        text: 'Crackle-glazed and handmade tile is cleaned with low moisture and pH-neutral products.',
      },
      {
        title: 'Coated Tile Protection',
        text: 'Refinished or epoxy-coated tile gets mild products and soft brushes that won’t lift the coating.',
      },
      {
        title: 'DIY Grout Correction',
        text: 'Loose grout paint and pen marks are removed so the grout can be cleaned and sealed evenly.',
      },
      {
        title: 'Honest Odor Check',
        text: 'Urine in grout is treated, and we tell you when a smell points to a drain or toilet seal instead.',
      },
      {
        title: 'Rugs on Older Floors',
        text: 'Many historic homes pair tile with a vintage wool rug, and',
        linkText: 'area rug cleaning',
        linkHref: 'https://iqoracleaningservices.com/area-rug-cleaning-services/',
        linkSuffix: ' is $60 when it’s done in the same visit as your floors.',
      },
      {
        title: '7-Day Re-Treat Guarantee',
        text: 'If a treated spot reappears within 7 days, we come back to re-treat it free.',
      },
    ],
    processHeading: 'How We Clean Tile and Grout in Santa Ana Homes',
    process: [
      {
        title: 'Inspection and Measuring',
        text: 'We identify the tile and any coatings or DIY products, measure each area, and confirm your price.',
      },
      {
        title: 'Gentle Pre-Treatment',
        text: 'Grime, old residue, and stains are pre-treated with products safe for handmade or coated tile.',
      },
      {
        title: 'Scrubbing and Rinsing',
        text: 'Grout is scrubbed evenly to remove patchiness, then the tile is rinsed and extracted.',
      },
      {
        title: 'Color Sealing',
        text: 'Color sealing gives grout one even shade, ready for the next tenant or your own daily use.',
      },
    ],
    pricingHeading: 'Tile and Grout Cleaning Prices in Santa Ana',
    pricingIntro:
      'Two 40 sq ft bathroom floors come to $400, or $472 with clear grout sealing, and each shower is $225. Every figure comes from our ',
    pricingLinkText: 'published price list for tile, carpet, and upholstery cleaning',
    pricingLinkHref: 'https://iqoracleaningservices.com/cleaning-services-pricing/',
    pricingOutro: ', and your total is confirmed before any cleaning starts.',
    pricingChecklist: [
      'Measured and confirmed before work starts',
      'No travel fees',
      'Single rooms welcome',
    ],
    pricingRows: TILE_AND_GROUT_CLEANING_PAGE.pricingRows,
    areasHeading: 'Tile and Grout Cleaning Across Santa Ana and Nearby Cities',
    hideCityCards: true,
    hideRelated: true,
    areasParagraphs: [
      [
        {
          text: 'We clean tile and grout throughout Santa Ana, including Floral Park, French Park, Washington Square, Wilshire Square, Park Santiago, Morrison Park, Downtown Santa Ana, and South Coast Metro. Historic houses, rental units, and condos all get the same care.',
        },
      ],
      [
        { text: 'Just north, family kitchens with 1990s beige tile and kids’ bathrooms make ' },
        {
          linkText: 'tile and grout cleaning in Anaheim',
          href: 'https://iqoracleaningservices.com/tile-and-grout-cleaning-services-in-anaheim/',
        },
        { textAfter: ' about lifting everyday grime.' },
      ],
      [
        { text: 'Toward the coast, pebble showers, pool-door tile, and sandy entries shape ' },
        {
          linkText: 'tile and grout cleaning in Huntington Beach',
          href: 'https://iqoracleaningservices.com/tile-and-grout-cleaning-services-in-huntington-beach/',
        },
        { textAfter: '.' },
      ],
    ],
    faqHeading: 'Santa Ana Tile and Grout Cleaning FAQs',
    faqs: [
      {
        q: 'Which Santa Ana neighborhoods do you serve for tile and grout cleaning?',
        a: 'We clean tile and grout throughout Santa Ana, including Floral Park, French Park, Washington Square, Wilshire Square, Park Santiago, Morrison Park, Downtown Santa Ana, and South Coast Metro. Send us your address if you’re unsure.',
      },
      {
        q: 'How much does it cost to clean two small bathroom floors?',
        a: 'Tile cleaning is $5 per sq ft, so two 40 sq ft bathroom floors come to $400. Adding clear grout sealing at $0.90 per sq ft brings it to $472. Showers are $225 each if you’d like them included, and we confirm your total before starting.',
      },
      {
        q: 'Can you clean handmade tile with a crackle glaze?',
        a: 'Yes, carefully. Crackle-glazed tile has tiny cracks in the glaze that can absorb dirt and stains. We use pH-neutral products and gentle agitation, and avoid over-wetting. Stains already deep in the crackle lines may lighten rather than vanish.',
      },
      {
        q: 'Do you clean tile for landlords between tenants?',
        a: 'Yes. Cleaning bathroom and kitchen tile between tenants makes a unit look much fresher for showings and the next move-in. We can schedule around your turnover dates, and sealing the grout helps it stay cleaner through the next lease.',
      },
      {
        q: 'Can you clean tile that has been refinished or coated?',
        a: 'Gently, yes. Refinished or epoxy-coated tile has a painted surface that can scratch or peel with strong cleaners or stiff brushes. We use mild products and soft brushes. If the coating is already peeling, cleaning can’t fix it, and we’ll tell you.',
      },
      {
        q: 'Should I use a grout pen or marker to fix stained grout?',
        a: 'Grout pens can cover small areas, but they wear off unevenly, especially on floors and in showers, and can look patchy. Cleaning first and then professional color sealing gives a more even, longer-lasting color across all the grout.',
      },
      {
        q: 'Can you fix peeling grout paint from a DIY kit?',
        a: 'Often, yes. Grout paint from home kits can peel or wear off in patches. During cleaning, we remove loose flakes and evenly clean the grout. Color sealing can then give it a uniform shade again, as long as the grout underneath is solid.',
      },
      {
        q: 'Why does my grout look patchy after I cleaned it myself?',
        a: 'Patchy grout usually comes from uneven scrubbing, bleach that lightened some areas, or cleaner residue left in the lines. A professional cleaning evens out the soil removal, and color sealing can fix areas where the grout’s color has changed.',
      },
      {
        q: 'Can you get rid of a sewer smell in my bathroom?',
        a: 'Usually not with cleaning alone. A sewer smell often comes from a dried-out floor drain, a failing toilet wax ring, or a venting problem. We can clean urine from the grout, but if the smell remains, a plumber should check the drain and toilet seal.',
      },
      {
        q: 'Can you clean just one small area, like a single bathroom floor?',
        a: 'Yes. You don’t need to book a whole home. We can clean one bathroom floor, a shower, or a small entry, priced by the area at $5 per sq ft or $225 per shower. We’ll measure with you and confirm the total before starting.',
      },
    ],
    ctaTitle: 'Book Tile and Grout Cleaning in Santa Ana Today',
    ctaIntro:
      'Send us a photo of your tile, tell us about any coatings or DIY products used on it, and we’ll confirm your exact price before any work begins.',
    ctaHideLink: true,
    ctaActionsMode: 'whatsapp-call',
    ctaTrustBadges: [
      'Handmade tile care',
      'No travel fees',
      '7-day re-treat guarantee',
    ],
  },
  irvine: {
    title: 'Irvine Tile and Grout Cleaning Services | IQORA Cleaning',
    description:
      'Tile and grout cleaning in Irvine from $5 per sq ft, for porcelain floors, zellige backsplashes, and modern showers. Color sealing and home-sale prep available',
    heroBadge: 'Modern tile & new homes',
    breadcrumbServiceLabel: 'Tile and Grout Cleaning',
    heroCtaMode: 'whatsapp-call',
    trustStrip: [
      'Handmade tile safe',
      'Color sealing available',
      'No travel fees',
      '7-day re-treat guarantee',
    ],
    introBadge: 'Irvine tile and grout cleaning',
    introHeading: 'Tile and Grout Cleaning Services in Irvine',
    intro:
      'Irvine’s tile tends to be modern, and modern tile has its own quirks. Newer homes in Portola Springs and Orchard Hills feature matte porcelain floors that show every footprint, handmade zellige backsplashes with uneven glazes, and walk-in showers with long runs of wall grout. Homes in Woodbridge and University Park often get refreshed before listing, when dark grout in the primary bathroom is one of the first things buyers notice.',
    introSecondarySegments: [
      { text: 'IQORA’s ' },
      {
        linkText: 'tile and grout cleaning',
        href: 'https://iqoracleaningservices.com/tile-and-grout-cleaning-services/',
      },
      {
        textAfter:
          ' identifies each material before cleaning, uses soft brushes on zellige and other handmade tile, and rinses matte porcelain so no film is left to show. Clear or color sealing on floors and shower walls is available in the same visit, with no travel fees.',
      },
    ],
    ownerNote:
      'Owner Gurbaj Singh has spent 5 years cleaning homes across Southern California, including newer Irvine homes being prepared for sale.',
    priceSummary: '$5 per sq ft',
    imageAlt: 'Walk-in shower tile and grout cleaning in an Irvine home by IQORA Cleaning Services',
    benefitsHeading: 'What’s Included in Every Irvine Tile and Grout Cleaning',
    benefits: [
      {
        title: 'Material Identification',
        text: 'Ceramic, porcelain, stone, and handmade tile are identified before any cleaner is chosen.',
      },
      {
        title: 'Zellige and Handmade Tile',
        text: 'Uneven glazes and wide grout joints are cleaned with soft brushes and pH-neutral products.',
      },
      {
        title: 'Matte Floor Rinse',
        text: 'Matte porcelain is rinsed and extracted thoroughly so footprints and film don’t show.',
      },
      {
        title: 'Shower Wall Sealing',
        text: 'Wall grout in walk-in showers can be color or clear sealed for even color and moisture protection.',
      },
      {
        title: 'Scheduling Around Listings',
        text: 'Listing dates can move, and our',
        linkText: 'cancellation policy',
        linkHref: 'https://iqoracleaningservices.com/cancellation-policy/',
        linkSuffix: ' lets you reschedule free with at least 24 hours’ notice.',
      },
      {
        title: '7-Day Re-Treat Guarantee',
        text: 'If a treated spot reappears within 7 days, we come back to re-treat it free.',
      },
    ],
    processHeading: 'How We Clean Tile and Grout in Irvine Homes',
    process: [
      {
        title: 'Inspection and Measuring',
        text: 'We identify each tile, measure floors and showers, and confirm your total before starting.',
      },
      {
        title: 'Pre-Treatment',
        text: 'Soap scum, film, and grime are pre-treated with products matched to each material.',
      },
      {
        title: 'Scrubbing and Rinsing',
        text: 'Grout is scrubbed, handmade tile is cleaned gently, and everything is rinsed and extracted.',
      },
      {
        title: 'Sealing and Cure Time',
        text: 'Floors and shower walls can be sealed, and we plan the 24-hour cure around your schedule.',
      },
    ],
    pricingHeading: 'Tile and Grout Cleaning Prices in Irvine',
    pricingIntro:
      'A primary bathroom with an 80 sq ft floor and shower comes to $625, or $749 with the floor grout color sealed. These prices match our ',
    pricingLinkText: 'standard tile, carpet, and upholstery cleaning rates',
    pricingLinkHref: 'https://iqoracleaningservices.com/cleaning-services-pricing/',
    pricingOutro: ', with no travel fees, and your total is confirmed before any cleaning starts.',
    pricingChecklist: [
      'Measured and confirmed before work starts',
      'No travel fees',
      'No hourly charges',
    ],
    pricingRows: TILE_AND_GROUT_CLEANING_PAGE.pricingRows,
    areasHeading: 'Tile and Grout Cleaning Across Irvine and Nearby Cities',
    hideCityCards: true,
    hideRelated: true,
    areasParagraphs: [
      [
        {
          text: 'We clean tile and grout in villages across Irvine, including Woodbridge, Northwood, Turtle Rock, University Park, Quail Hill, Portola Springs, Westpark, and Orchard Hills. Single-family homes, townhomes, and apartments all get the same care.',
        },
      ],
      [
        { text: 'To the north, 1990s beige tile and busy family kitchens make ' },
        {
          linkText: 'tile and grout cleaning in Anaheim',
          href: 'https://iqoracleaningservices.com/tile-and-grout-cleaning-services-in-anaheim/',
        },
        { textAfter: ' about bringing older floors back to life.' },
      ],
      [
        { text: 'Toward the coast, sand, pool doors, and pebble shower floors shape ' },
        {
          linkText: 'tile and grout cleaning in Huntington Beach',
          href: 'https://iqoracleaningservices.com/tile-and-grout-cleaning-services-in-huntington-beach/',
        },
        { textAfter: '.' },
      ],
    ],
    faqHeading: 'Irvine Tile and Grout Cleaning FAQs',
    faqs: [
      {
        q: 'Which Irvine villages do you serve for tile and grout cleaning?',
        a: 'We clean tile and grout in villages across Irvine, including Woodbridge, Northwood, Turtle Rock, University Park, Quail Hill, Portola Springs, Westpark, and Orchard Hills. Send us your address if you’re not sure we cover your village.',
      },
      {
        q: 'How much does it cost to clean and color seal a primary bathroom?',
        a: 'Tile cleaning is $5 per sq ft, so an 80 sq ft bathroom floor is $400, and the shower adds $225. Color sealing the floor grout at $1.55 per sq ft adds $124, for a total of $749. We confirm your exact total with you before any cleaning starts.',
      },
      {
        q: 'Can you clean zellige tile?',
        a: 'Yes, carefully. Zellige is handmade tile with an uneven surface, glossy glaze, and irregular edges that leave wider grout gaps. We use pH-neutral products and soft brushes so the glaze isn’t scratched, and clean the deeper grout joints by hand.',
      },
      {
        q: 'Can you clean matte porcelain tile?',
        a: 'Yes. Matte porcelain hides scratches but shows footprints, smudges, and cleaner residue more than glossy tile. We clean and rinse thoroughly so no film is left behind, which is often what makes matte floors look patchy or dull after mopping.',
      },
      {
        q: 'Does porcelain tile itself need to be sealed?',
        a: 'Usually not. Porcelain is dense and absorbs very little water, so the tile itself rarely needs sealing. The grout between the tiles is porous, though, and that’s what benefits from clear or color sealing to resist stains and moisture.',
      },
      {
        q: 'Should I clean tile before selling my home?',
        a: 'It’s worth it. Clean, bright grout makes kitchens and bathrooms look newer in listing photos and showings, and buyers often notice dark grout first. Book cleaning a few days before photos so any sealing has time to cure.',
      },
      {
        q: 'How can I tell if my tile is ceramic, porcelain, or stone?',
        a: 'Porcelain is usually dense, with color running through the tile. Ceramic often has a glazed top over a different-colored clay body. Natural stone has natural veining and varies from tile to tile. We identify the material before choosing any cleaner.',
      },
      {
        q: 'Can you color seal grout on shower walls?',
        a: 'Yes. Color sealing works on shower wall grout as well as floors, giving it an even shade and added protection from soap and water. The shower needs to stay dry for about 24 hours afterward, so we’ll plan the timing with you.',
      },
      {
        q: 'Does sealing prevent mildew in a shower?',
        a: 'It helps but doesn’t prevent it completely. Sealed grout absorbs less water, so mildew has a harder time growing deep inside. Mildew can still form on the surface where soap and moisture sit, so ventilation and wiping down the shower still matter.',
      },
      {
        q: 'Should I seal my shower grout or just the floors?',
        a: 'Both benefit, but showers often need it most, since their grout is wet every day. Kitchen and entry floors come next because of spills and foot traffic. If you’re choosing one area, the shower usually shows the biggest difference over time.',
      },
    ],
    ctaTitle: 'Book Tile and Grout Cleaning in Irvine Today',
    ctaIntro:
      'Send us a photo of your tile and your listing or move date if you have one, and we’ll confirm your exact price before any work begins.',
    ctaHideLink: true,
    ctaActionsMode: 'whatsapp-call',
    ctaTrustBadges: [
      'Same prices as LA',
      'No travel fees',
      '7-day re-treat guarantee',
    ],
  },
  riverside: {
    title: 'Tile and Grout Cleaning in Riverside, CA | IQORA Cleaning',
    description:
      'Tile and grout cleaning in Riverside from $5 per sq ft, for Spanish-style homes, dusty floors, and older tile worth saving. Same prices as LA, no travel fees.',
    heroBadge: 'Inland Empire homes',
    breadcrumbServiceLabel: 'Tile and Grout Cleaning',
    heroCtaMode: 'whatsapp-call',
    trustStrip: [
      'Heat-smart cleaning',
      'Same prices as LA',
      'No travel fees',
      '7-day re-treat guarantee',
    ],
    introBadge: 'Riverside tile and grout cleaning',
    introHeading: 'Tile and Grout Cleaning in Riverside',
    intro:
      'Riverside’s climate is tough on tile floors. Dry winds push fine dust under doors in Orangecrest and Mission Grove, summer heat dries cleaning solution almost as soon as it hits the floor, and older Spanish-style homes in the Wood Streets and around Downtown often hold decades of grime, smoke film, or old leak stains in their grout. Many homeowners wonder whether their older tile is worth saving at all.',
    introSecondarySegments: [
      { text: 'IQORA’s ' },
      {
        linkText: 'tile and grout cleaning service',
        href: 'https://iqoracleaningservices.com/tile-and-grout-cleaning-services/',
      },
      {
        textAfter:
          ' works in smaller sections on hot days so solution never dries before it’s rinsed, degreases smoke and dust film, and gives you an honest view of whether cleaning and color sealing can make older tile look new again. Riverside pays the same prices as Los Angeles, with no travel fees.',
      },
    ],
    ownerNote:
      'Owner Gurbaj Singh has spent 5 years cleaning homes across Southern California, from historic Wood Streets houses to newer Orangecrest homes.',
    priceSummary: '$5 per sq ft',
    imageAlt: 'Spanish-style home tile and grout cleaning in Riverside by IQORA Cleaning Services',
    benefitsHeading: 'What’s Included in Every Riverside Tile and Grout Cleaning',
    benefits: [
      {
        title: 'Heat-Smart Cleaning',
        text: 'Floors are cleaned in smaller sections on hot days, so solution is always rinsed before it dries.',
      },
      {
        title: 'Dust Film Removal',
        text: 'Fine wind-blown dust is vacuumed first, then lifted from grout that mopping only moves around.',
      },
      {
        title: 'Smoke Residue Degreasing',
        text: 'Yellow, sticky smoke film is broken down on floors and bathroom and kitchen walls.',
      },
      {
        title: 'Leak and Vacancy Cleanup',
        text: 'Mineral stains, mildew, and dust from leaks or empty homes are cleaned before move-in or listing.',
      },
      {
        title: 'Honest Save-or-Replace Advice',
        text: 'We’ll tell you plainly whether cleaning and sealing can bring your older tile back.',
      },
      {
        title: '7-Day Re-Treat Guarantee',
        text: 'If a treated spot reappears within 7 days, we come back to re-treat it free, as outlined in our',
        linkText: 'satisfaction guarantee',
        linkHref: 'https://iqoracleaningservices.com/satisfaction-guarantee/',
        linkSuffix: '.',
      },
    ],
    processHeading: 'How We Clean Tile and Grout in Riverside Homes',
    process: [
      {
        title: 'Inspection and Measuring',
        text: 'We check tile condition and any leak damage, measure each area, and confirm your price.',
      },
      {
        title: 'Dust Removal and Pre-Treatment',
        text: 'Loose dust is vacuumed, then smoke film, grime, and stains are pre-treated.',
      },
      {
        title: 'Section-by-Section Cleaning',
        text: 'Grout is scrubbed and rinsed in manageable sections, so nothing dries on the floor in the heat.',
      },
      {
        title: 'Sealing and Sun Shading',
        text: 'Grout can be sealed, and we’ll suggest shading windows where direct sun hits fresh sealer.',
      },
    ],
    pricingHeading: 'Tile and Grout Cleaning Prices in Riverside',
    pricingIntro:
      'A 260 sq ft living room and kitchen is $1,300, or $1,534 with clear grout sealing, and each shower is $225. Riverside homes pay the same ',
    pricingLinkText: 'tile, carpet, and upholstery cleaning rates',
    pricingLinkHref: 'https://iqoracleaningservices.com/cleaning-services-pricing/',
    pricingOutro: ' as Los Angeles, and your total is confirmed before any cleaning starts.',
    pricingChecklist: [
      'Measured and confirmed before work starts',
      'No travel fees',
      'No hourly charges',
    ],
    pricingRows: TILE_AND_GROUT_CLEANING_PAGE.pricingRows,
    areasHeading: 'Tile and Grout Cleaning Across Riverside and Nearby Cities',
    hideCityCards: true,
    areasParagraphs: [
      [
        {
          text: 'We clean tile and grout throughout Riverside, including Mission Grove, Orangecrest, Canyon Crest, the Wood Streets, Arlington, La Sierra, Magnolia Center, and Downtown near the Mission Inn. Historic homes, family houses, and condos all get the same care.',
        },
      ],
      [
        { text: 'Just northeast, post-remodel dust, home gyms, and laundry rooms make ' },
        {
          linkText: 'tile and grout cleaning in San Bernardino',
          href: 'https://iqoracleaningservices.com/tile-and-grout-cleaning-services-in-san-bernardino/',
        },
        { textAfter: ' about everyday family grime.' },
      ],
      [
        { text: 'To the west, newer homes with builder-grade grout and tiled stairs shape ' },
        {
          linkText: 'tile and grout cleaning in Ontario',
          href: 'https://iqoracleaningservices.com/tile-and-grout-cleaning-services-in-ontario/',
        },
        { textAfter: '.' },
      ],
    ],
    relatedHeading: 'More Cleaning Services in Riverside',
    relatedSegments: [
      {
        text: 'Dust that settles on tile also works deep into bedroom carpet, and ',
      },
      {
        linkText: 'carpet cleaning in Riverside',
        href: 'https://iqoracleaningservices.com/carpet-cleaning-services-in-riverside/',
        textAfter:
          ' removes it in the same visit. Sofas in hot inland homes can hold odors that return every summer, and ',
      },
      {
        linkText: 'upholstery cleaning in Riverside',
        href: 'https://iqoracleaningservices.com/upholstery-cleaning-services-in-riverside/',
        textAfter: ' removes them at the source with enzyme treatment.',
      },
    ],
    faqHeading: 'Riverside Tile and Grout Cleaning FAQs',
    faqs: [
      {
        q: 'Which Riverside neighborhoods do you serve for tile and grout cleaning?',
        a: 'We clean tile and grout throughout Riverside, including Mission Grove, Orangecrest, Canyon Crest, the Wood Streets, Arlington, La Sierra, Magnolia Center, and Downtown near the Mission Inn. Send us your address if you’re unsure.',
      },
      {
        q: 'How much does it cost to clean a living room and kitchen floor?',
        a: 'Tile cleaning is $5 per sq ft, so a 260 sq ft living room and kitchen comes to $1,300. Adding clear grout sealing at $0.90 per sq ft brings it to $1,534. We measure the space with you and confirm your exact total before any work begins.',
      },
      {
        q: 'Does hot weather affect tile cleaning or sealing?',
        a: 'A little. In very hot weather, cleaning solution can dry before it’s rinsed, so we work in smaller sections and keep the floor wet until extraction. Sealer also dries faster, which is fine, but direct sun through windows should be shaded if possible.',
      },
      {
        q: 'Can you clean dust film off tile after windy days?',
        a: 'Yes. Dry winds push fine dust under doors and through windows, leaving a gritty film on tile and in grout. Sweeping or vacuuming first prevents scratching, and a deep cleaning lifts the fine dust that mopping just moves around.',
      },
      {
        q: 'Can you remove smoke residue from tile and grout?',
        a: 'Usually, yes. Cigarette or indoor smoke leaves a yellow, sticky film on tile, especially on bathroom and kitchen walls. A degreasing pre-treatment breaks it down before scrubbing and rinsing. Heavily stained grout may need color sealing to look even.',
      },
      {
        q: 'Can you clean tile after a water leak?',
        a: 'Yes, once the leak is fixed and the area has dried. Leaks can leave mineral stains, mildew, and dirt in the grout. We clean and rinse the tile. If tiles sound hollow or feel loose, the subfloor should be checked before the floor is sealed.',
      },
      {
        q: 'Can you clean tile in a home that’s been vacant?',
        a: 'Yes. Vacant homes collect dust, dead insects, and stale odors, and dry drains can make bathrooms smell. We deep clean the tile and grout before move-in or listing. Running water in each drain for a minute also helps clear out any sewer smell.',
      },
      {
        q: 'Is it worth cleaning old tile, or should I replace it?',
        a: 'If the tile is intact and you like the look, cleaning and color sealing usually costs a small fraction of replacement and can make it look close to new. If many tiles are cracked, loose, or outdated for your plans, replacing may make more sense.',
      },
      {
        q: 'Can you remove nail polish from tile?',
        a: 'Usually, yes. Nail polish often comes off glazed tile with a careful solvent treatment, though it can stain porous grout. Don’t use remover on natural stone yourself, since it can dull the surface. Let us know what’s been tried before we start.',
      },
      {
        q: 'Does tile and grout cleaning help with allergies?',
        a: 'It can help. Dirty grout can hold dust, mildew, and other allergens that regular mopping doesn’t remove. Deep cleaning lifts much of that buildup, and sealing makes it harder for new dirt and moisture to settle into the grout.',
      },
    ],
    ctaTitle: 'Book Tile and Grout Cleaning in Riverside Today',
    ctaIntro:
      'Send us a photo of your tile and a rough size of each area, and we’ll tell you honestly what cleaning can do and confirm your exact price before any work begins.',
    ctaHideLink: true,
    ctaActionsMode: 'whatsapp-call',
    ctaTrustBadges: [
      'Same prices as LA',
      'No travel fees',
      '7-day re-treat guarantee',
    ],
  },
  'san-bernardino': {
    title: 'Tile and Grout Cleaning in San Bernardino | IQORA Cleaning',
    description:
      'Tile and grout cleaning in San Bernardino from $5 per sq ft, for family bathrooms, laundry rooms, and post-remodel floors. Same prices as LA, no travel fees.',
    heroBadge: 'Family homes, fair prices',
    breadcrumbServiceLabel: 'Tile and Grout Cleaning',
    heroCtaMode: 'whatsapp-call',
    trustStrip: [
      'Pay after cleaning',
      'No deposit',
      'No travel fees',
      '7-day re-treat guarantee',
    ],
    introBadge: 'San Bernardino tile and grout cleaning',
    introHeading: 'Tile and Grout Cleaning in San Bernardino',
    intro:
      'San Bernardino homes keep their tile working hard. Family bathrooms and laundry rooms in Del Rosa and Verdemont collect soap, detergent, and everyday spills, while kitchens see turmeric, sauces, and the occasional accident. Many homes have also been updated in recent years, leaving drywall dust, tape residue, and grout that sits lower than the tile after years of wear, and some have tiled home gyms covered in chalk and rubber marks.',
    introSecondarySegments: [
      { text: 'IQORA’s ' },
      {
        linkText: 'tile and grout cleaning service',
        href: 'https://iqoracleaningservices.com/tile-and-grout-cleaning-services/',
      },
      {
        textAfter:
          ' clears post-remodel dust and adhesive, scrubs down into recessed grout, and treats protein and pigment stains like blood and turmeric with the right products. Prices match Los Angeles with no travel fees, and you pay only after the work is done.',
      },
    ],
    ownerNote:
      'Owner Gurbaj Singh has spent 5 years cleaning homes across Southern California, including San Bernardino family homes freshly finished with a remodel.',
    priceSummary: '$5 per sq ft',
    imageAlt:
      'Bathroom and laundry room tile cleaning in a San Bernardino home by IQORA Cleaning Services',
    benefitsHeading: 'What’s Included in Every San Bernardino Tile and Grout Cleaning',
    benefits: [
      {
        title: 'Post-Remodel Cleanup',
        text: 'Drywall dust, tape, and adhesive residue are lifted from tile and grout after renovations.',
      },
      {
        title: 'Recessed Grout Scrubbing',
        text: 'Worn or low grout lines get brushes that reach down into them instead of skimming over.',
      },
      {
        title: 'Protein and Pigment Stains',
        text: 'Blood gets enzyme treatment and turmeric gets pigment pre-treatment before scrubbing.',
      },
      {
        title: 'Home Gym Floors',
        text: 'Sweat, chalk, and rubber marks are cleaned from tiled workout spaces.',
      },
      {
        title: 'Rugs Over Tile',
        text: 'A rug by the laundry or bathroom door catches drips and grit, and',
        linkText: 'area rug cleaning',
        linkHref: 'https://iqoracleaningservices.com/area-rug-cleaning-services/',
        linkSuffix: ' is $60 when added to the same visit as your tile.',
      },
      {
        title: '7-Day Re-Treat Guarantee',
        text: 'If a treated spot reappears within 7 days, we come back to re-treat it free.',
      },
    ],
    processHeading: 'How We Clean Tile and Grout in San Bernardino Homes',
    process: [
      {
        title: 'Inspection and Measuring',
        text: 'We check each area, note residue and worn grout, measure, and confirm your price.',
      },
      {
        title: 'Dust Removal and Pre-Treatment',
        text: 'Loose dust is vacuumed, then adhesive, stains, and grime get matched pre-treatments.',
      },
      {
        title: 'Scrubbing and Rinsing',
        text: 'Grout is scrubbed down into each line, then rinsed and extracted with hot water.',
      },
      {
        title: 'Review and Payment',
        text: 'We walk through the results with you, and you pay by cash, card, Zelle, or Venmo once you’re happy.',
      },
    ],
    pricingHeading: 'Tile and Grout Cleaning Prices in San Bernardino',
    pricingIntro:
      'A 40 sq ft bathroom with its shower and a 30 sq ft laundry room come to $575 together. Each price follows our ',
    pricingLinkText: 'complete rates for tile, carpet, and upholstery cleaning',
    pricingLinkHref: 'https://iqoracleaningservices.com/cleaning-services-pricing/',
    pricingOutro: ', with no deposit, and your total is confirmed before any cleaning starts.',
    pricingChecklist: [
      'Measured and confirmed before work starts',
      'No deposit',
      'No travel fees',
    ],
    pricingRows: TILE_AND_GROUT_CLEANING_PAGE.pricingRows,
    areasHeading: 'Tile and Grout Cleaning Across San Bernardino and Nearby Cities',
    hideCityCards: true,
    hideRelated: true,
    areasParagraphs: [
      [
        {
          text: 'We clean tile and grout throughout San Bernardino, including Verdemont, Del Rosa, Shandin Hills, Arrowhead Farms, the University District, and Downtown San Bernardino. Family homes, apartments, and older houses all get the same service.',
        },
      ],
      [
        { text: 'Just southwest, heat, wind-blown dust, and older Spanish-style homes make ' },
        {
          linkText: 'tile and grout cleaning in Riverside',
          href: 'https://iqoracleaningservices.com/tile-and-grout-cleaning-services-in-riverside/',
        },
        { textAfter: ' about working carefully in hot conditions.' },
      ],
      [
        { text: 'Further west, historic homes and student rentals near campus shape ' },
        {
          linkText: 'tile and grout cleaning in Pomona',
          href: 'https://iqoracleaningservices.com/tile-and-grout-cleaning-services-in-pomona/',
        },
        { textAfter: '.' },
      ],
    ],
    faqHeading: 'San Bernardino Tile and Grout Cleaning FAQs',
    faqs: [
      {
        q: 'Which San Bernardino neighborhoods do you serve for tile and grout cleaning?',
        a: 'We clean tile and grout throughout San Bernardino, including Verdemont, Del Rosa, Shandin Hills, Arrowhead Farms, the University District, and Downtown San Bernardino. Send us your address if you’re not sure we cover it.',
      },
      {
        q: 'How much does it cost to clean a bathroom, shower, and laundry room?',
        a: 'Tile cleaning is $5 per sq ft, so a 40 sq ft bathroom floor and 30 sq ft laundry room come to $350, and the shower adds $225, for a total of $575. We measure each area with you and confirm your exact price before any cleaning starts.',
      },
      {
        q: 'Can you clean drywall or construction dust from tile?',
        a: 'Yes. Fine construction dust settles into grout and leaves a chalky film that mopping smears around. We vacuum loose dust first, then clean and rinse the tile and grout thoroughly. It’s best to book after all sanding and painting is finished.',
      },
      {
        q: 'Can you clean grout that sits lower than the tile?',
        a: 'Yes. Recessed grout, common in older floors or where grout has worn down, collects more dirt because mops skim over it. We scrub down into each line with brushes that reach the grout. Very low or worn grout may need regrouting later.',
      },
      {
        q: 'Can you remove blood stains from grout?',
        a: 'Often, yes. Blood is a protein stain, so it should be rinsed with cold water, never hot. We use an enzyme treatment that breaks it down in the grout before scrubbing and rinsing. Older stains may lighten rather than fully disappear.',
      },
      {
        q: 'Can you remove turmeric or curry stains from grout?',
        a: 'Sometimes. Turmeric has a strong yellow pigment that binds to porous grout quickly. Fresh stains often lighten a lot with pre-treatment and scrubbing. If a yellow tint remains, color sealing can give the grout an even shade again.',
      },
      {
        q: 'Can you clean tile in a home gym?',
        a: 'Yes. Home gym floors collect sweat, chalk, and rubber marks from equipment and shoes. We pre-treat the tile and grout, scrub, and rinse. Rubber mats left in place for a long time can leave marks that may lighten rather than fully lift.',
      },
      {
        q: 'Can you remove tape or adhesive residue from tile?',
        a: 'Usually, yes. Tape, sticker, and adhesive residue from renovations, moving, or floor protection can be softened with a solvent safe for the tile, then lifted without scratching. Residue in porous grout or on natural stone takes more care.',
      },
      {
        q: 'Does tile cleaning sanitize my floors?',
        a: 'Our cleaning removes dirt, grime, and much of the bacteria that live in it, using hot water extraction and thorough rinsing. It isn’t a certified disinfection service, though, so for specific health concerns, a disinfecting product may be needed.',
      },
      {
        q: 'What’s the difference between sanded and unsanded grout?',
        a: 'Sanded grout has fine sand mixed in and is used for wider joints, often on floors. Unsanded grout is smoother and used for thin joints, often on walls. Both are porous and clean the same way, though sanded grout has more texture that holds dirt.',
      },
    ],
    ctaTitle: 'Book Tile and Grout Cleaning in San Bernardino Today',
    ctaIntro:
      'Send us a photo of your tile and a rough size of each area, and we’ll confirm your exact price before any work begins. You only pay once the cleaning is done.',
    ctaHideLink: true,
    ctaActionsMode: 'whatsapp-call',
    ctaTrustBadges: [
      'Pay after cleaning',
      'No travel fees',
      '7-day re-treat guarantee',
    ],
  },
  ontario: {
    title: 'Tile and Grout Cleaning in Ontario, CA | IQORA Cleaning',
    description:
      'Tile and grout cleaning in Ontario from $5 per sq ft, for new-home kitchens, bathrooms, and tiled stairs. Clear or color sealing to protect builder-grade grout.',
    heroBadge: 'New homes & builder grout',
    breadcrumbServiceLabel: 'Tile and Grout Cleaning',
    heroCtaMode: 'whatsapp-call',
    trustStrip: [
      'Clean-then-seal method',
      'Same prices as LA',
      'No travel fees',
      '7-day re-treat guarantee',
    ],
    introBadge: 'Ontario tile and grout cleaning',
    introHeading: 'Tile and Grout Cleaning in Ontario',
    intro:
      'Many Ontario homes are only a few years old, and their grout is already showing it. New construction in Ontario Ranch and Creekside often comes with light builder-grade grout that was never sealed, so kitchens, bathrooms, and tiled stairs start looking gray within a year or two. Two-story homes add upstairs bathrooms and laundry rooms, where careful water control matters as much as the cleaning itself.',
    introSecondarySegments: [
      { text: 'IQORA’s ' },
      {
        linkText: 'tile and grout cleaning service',
        href: 'https://iqoracleaningservices.com/tile-and-grout-cleaning-services/',
      },
      {
        textAfter:
          ' always cleans before sealing, so dirt is never locked in, and offers color sealing in a shade that hides everyday dirt better than bright white. Upstairs rooms are cleaned with extraction rather than flooding, and Ontario homes pay the same prices as Los Angeles.',
      },
    ],
    ownerNote:
      'Owner Gurbaj Singh has spent 5 years cleaning homes across Southern California, including newer Inland Empire homes where builder grout needs protecting early.',
    priceSummary: '$5 per sq ft',
    imageAlt:
      'New-home kitchen tile and grout cleaning in Ontario Ranch by IQORA Cleaning Services',
    benefitsHeading: 'What’s Included in Every Ontario Tile and Grout Cleaning',
    benefits: [
      {
        title: 'Clean Before Sealing',
        text: 'Grout is always deep cleaned and dried before any sealer goes on, so nothing gets trapped under it.',
      },
      {
        title: 'Grout Color Guidance',
        text: 'We help you choose a color sealing shade that matches your floor and hides everyday dirt.',
      },
      {
        title: 'Complete Shower Cleaning',
        text: 'Walls, floor, curb, bench, and niches are all cleaned as part of the $225 shower service.',
      },
      {
        title: 'Tiled Stairs by Hand',
        text: 'Treads and risers are cleaned one step at a time so water never runs down the staircase.',
      },
      {
        title: 'Upstairs Water Control',
        text: 'Second-floor bathrooms and laundry rooms are cleaned with extraction to protect ceilings below.',
      },
      {
        title: '7-Day Re-Treat Guarantee',
        text: 'If a treated spot reappears within 7 days, we come back to re-treat it free under our',
        linkText: 'satisfaction guarantee',
        linkHref: 'https://iqoracleaningservices.com/satisfaction-guarantee/',
        linkSuffix: '.',
      },
    ],
    processHeading: 'How We Clean Tile and Grout in Ontario Homes',
    process: [
      {
        title: 'Walkthrough and Measuring',
        text: 'We check every tiled room and staircase, measure each area, and confirm your price.',
      },
      {
        title: 'Pre-Treatment',
        text: 'Soap, grease, and grime are pre-treated on floors, showers, and stairs.',
      },
      {
        title: 'Controlled Scrubbing and Extraction',
        text: 'Grout is scrubbed and rinsed with extraction, keeping water off stairs and upstairs ceilings.',
      },
      {
        title: 'Clear or Color Sealing',
        text: 'Once the grout is dry, sealer is applied in the shade you choose, with cure-time guidance.',
      },
    ],
    pricingHeading: 'Tile and Grout Cleaning Prices in Ontario',
    pricingIntro:
      'A 150 sq ft kitchen and two 40 sq ft bathrooms come to $1,150, or $1,357 with clear grout sealing. These figures come from our ',
    pricingLinkText: 'posted rates for tile, carpet, and upholstery cleaning',
    pricingLinkHref: 'https://iqoracleaningservices.com/cleaning-services-pricing/',
    pricingOutro: ', with no travel fees, and your total is confirmed before any cleaning starts.',
    pricingChecklist: [
      'Measured and confirmed before work starts',
      'No travel fees',
      'No hourly charges',
    ],
    pricingRows: TILE_AND_GROUT_CLEANING_PAGE.pricingRows,
    areasHeading: 'Tile and Grout Cleaning Across Ontario and Nearby Cities',
    hideCityCards: true,
    hideRelated: true,
    areasParagraphs: [
      [
        {
          text: 'We clean tile and grout throughout Ontario, including Ontario Ranch, Creekside, Edenglen, Downtown Ontario, the Euclid Avenue area, and the neighborhoods around Ontario Airport. New homes, townhomes, and older houses all get the same service.',
        },
      ],
      [
        { text: 'Just west, never-sealed grout in historic homes and sticky student rental floors make ' },
        {
          linkText: 'tile and grout cleaning in Pomona',
          href: 'https://iqoracleaningservices.com/tile-and-grout-cleaning-services-in-pomona/',
        },
        { textAfter: ' a mix of deep cleaning and quick turnarounds.' },
      ],
      [
        { text: 'To the southeast, summer heat and wind-blown dust shape ' },
        {
          linkText: 'tile and grout cleaning in Riverside',
          href: 'https://iqoracleaningservices.com/tile-and-grout-cleaning-services-in-riverside/',
        },
        { textAfter: '.' },
      ],
    ],
    faqHeading: 'Ontario Tile and Grout Cleaning FAQs',
    faqs: [
      {
        q: 'Which Ontario neighborhoods do you serve for tile and grout cleaning?',
        a: 'We clean tile and grout throughout Ontario, including Ontario Ranch, Creekside, Edenglen, Downtown Ontario, the Euclid Avenue area, and the neighborhoods around Ontario Airport. Send us your address if you’re unsure we cover it.',
      },
      {
        q: 'How much does it cost to clean a kitchen and two bathroom floors?',
        a: 'Tile cleaning is $5 per sq ft, so a 150 sq ft kitchen and two 40 sq ft bathrooms come to $1,150. Adding clear grout sealing at $0.90 per sq ft brings it to $1,357. We measure each room with you and confirm your exact total before starting.',
      },
      {
        q: 'Should I choose a darker grout color to hide dirt?',
        a: 'It often helps. Mid-tone grays and beiges hide everyday dirt better than bright white, while very dark grout can show soap residue and dust. With color sealing, we can match your current color or move to a shade that’s easier to live with.',
      },
      {
        q: 'Can you seal grout without cleaning it first?',
        a: 'No. Sealing dirty grout locks the dirt in and can trap stains under the sealer. Grout needs to be deep cleaned and fully dry before any clear or color sealer is applied, which is why we always clean and seal in the same visit.',
      },
      {
        q: 'Does color sealing peel or wear off?',
        a: 'Color sealing is designed to bond with the grout and last for years, though heavy traffic areas and showers will wear it faster. Peeling usually happens when it’s applied over dirty or damp grout, which is why cleaning first matters so much.',
      },
      {
        q: 'What’s included in your shower cleaning?',
        a: 'Our $225 shower cleaning covers the tile and grout on the walls, floor, curb, bench, and niches, including soap scum, minerals, and surface mildew. Glass doors, fixtures, and caulk replacement aren’t part of tile and grout cleaning.',
      },
      {
        q: 'Is tile cleaning loud?',
        a: 'Our equipment makes a steady machine noise while it’s running, similar to a vacuum, but not throughout the whole visit. If you work from home or have a sleeping baby, let us know and we’ll plan the order of rooms to keep noise away from you.',
      },
      {
        q: 'Can you clean tile before guests arrive?',
        a: 'Usually, yes. We work Monday to Friday, 9 AM to 5 PM, and same-day appointments are often available. Floors are walkable within about an hour, but if you’d like sealing, book at least a day ahead so it can cure before guests arrive.',
      },
      {
        q: 'Do you clean tiled stairs?',
        a: 'Yes. Tiled stair treads and risers collect dirt in the grout along the edges and corners. We clean each step by hand and rinse carefully so water doesn’t run down onto the steps below. Stairs are measured and priced at $5 per sq ft.',
      },
      {
        q: 'Can you clean upstairs bathroom tile without leaks downstairs?',
        a: 'Yes. We control water carefully on second-floor bathrooms and laundry rooms, using extraction rather than flooding the floor. If grout is cracked or missing near the tub or toilet, we’ll point it out, since water could reach the ceiling below.',
      },
    ],
    ctaTitle: 'Book Tile and Grout Cleaning in Ontario Today',
    ctaIntro:
      'Tell us which rooms and stairs are tiled and roughly how large they are, or send a few photos, and we’ll confirm your exact price before any work begins.',
    ctaHideLink: true,
    ctaActionsMode: 'whatsapp-call',
    ctaTrustBadges: [
      'Same prices as LA',
      'No travel fees',
      '7-day re-treat guarantee',
    ],
  },
  pomona: {
    title: 'Pomona Tile and Grout Cleaning Services | IQORA Cleaning',
    description:
      'Tile and grout cleaning in Pomona from $5 per sq ft, for historic homes, student rentals, and family kitchens. Never-sealed grout cleaned, with sealing offered',
    heroBadge: 'Historic homes & student rentals',
    breadcrumbServiceLabel: 'Tile and Grout Cleaning',
    heroCtaMode: 'whatsapp-call',
    trustStrip: [
      'Move-out ready',
      'Grout sealing available',
      'No travel fees',
      '7-day re-treat guarantee',
    ],
    introBadge: 'Pomona tile and grout cleaning',
    introHeading: 'Tile and Grout Cleaning Services in Pomona',
    intro:
      'Pomona’s tile tells the story of its homes. Victorian and Craftsman houses in Lincoln Park and Wilton Heights often have grout that has never been sealed, some loose or hollow-sounding tiles, and decades of grime in kitchens and bathrooms. Student rentals near Cal Poly Pomona need sticky floors and scuffed tile cleaned before move-out, while family homes in Phillips Ranch deal with everyday kitchen spills and rug dye that bleeds into grout.',
    introSecondarySegments: [
      { text: 'IQORA’s ' },
      {
        linkText: 'tile and grout cleaning service',
        href: 'https://iqoracleaningservices.com/tile-and-grout-cleaning-services/',
      },
      {
        textAfter:
          ' deep cleans unsealed grout and seals it in the same visit, works gently around loose tiles, and handles sticky residue, scuffs, wax, and dye with treatments matched to each. Pomona homes pay no travel fees.',
      },
    ],
    ownerNote:
      'Owner Gurbaj Singh has spent 5 years cleaning homes across Southern California, from historic Lincoln Park houses to student apartments near campus.',
    priceSummary: '$5 per sq ft',
    imageAlt:
      'Kitchen tile and grout cleaning in a historic Pomona home by IQORA Cleaning Services',
    benefitsHeading: 'What’s Included in Every Pomona Tile and Grout Cleaning',
    benefits: [
      {
        title: 'Unsealed Grout Deep Clean',
        text: 'Grout that has never been sealed is scrubbed deep to lift years of absorbed spills and mop water.',
      },
      {
        title: 'Loose Tile Awareness',
        text: 'Loose and hollow-sounding tiles are cleaned around gently and pointed out for repair.',
      },
      {
        title: 'Sticky Floor and Scuff Removal',
        text: 'Sugary residue and black scuffs are pre-treated and lifted from the tile surface.',
      },
      {
        title: 'Dye and Wax Treatment',
        text: 'Rug dye bleed and candle wax get spotters matched to each stain before scrubbing.',
      },
      {
        title: 'Flexible Move-Out Scheduling',
        text: 'Move-out plans can shift, and our',
        linkText: 'cancellation policy',
        linkHref: 'https://iqoracleaningservices.com/cancellation-policy/',
        linkSuffix: ' lets you reschedule free with at least 24 hours’ notice.',
      },
      {
        title: '7-Day Re-Treat Guarantee',
        text: 'If a treated spot reappears within 7 days, we come back to re-treat it free.',
      },
    ],
    processHeading: 'How We Clean Tile and Grout in Pomona Homes',
    process: [
      {
        title: 'Inspection and Measuring',
        text: 'We check tile, grout, and any loose pieces, measure each area, and confirm your price.',
      },
      {
        title: 'Pre-Treatment',
        text: 'Sticky residue, scuffs, dye, and grime are pre-treated with products suited to the tile.',
      },
      {
        title: 'Scrubbing and Rinsing',
        text: 'Grout lines are scrubbed and the floor is rinsed and extracted, keeping water away from loose tiles.',
      },
      {
        title: 'Sealing and Home Care',
        text: 'Freshly cleaned grout can be sealed, and we share simple tips for cleaning it at home.',
      },
    ],
    pricingHeading: 'Tile and Grout Cleaning Prices in Pomona',
    pricingIntro:
      'A student apartment kitchen and bathroom floor come to $475, or $700 with the shower included. Every figure comes from our ',
    pricingLinkText: 'full rates for tile, carpet, and upholstery cleaning',
    pricingLinkHref: 'https://iqoracleaningservices.com/cleaning-services-pricing/',
    pricingOutro:
      ', and we measure with you and confirm your total before any cleaning starts.',
    pricingChecklist: [
      'Measured and confirmed before work starts',
      'No travel fees',
      'No hourly charges',
    ],
    pricingRows: TILE_AND_GROUT_CLEANING_PAGE.pricingRows,
    areasHeading: 'Tile and Grout Cleaning Across Pomona and Nearby Cities',
    hideCityCards: true,
    hideRelated: true,
    areasParagraphs: [
      [
        {
          text: 'We clean tile and grout throughout Pomona, including Lincoln Park, Wilton Heights, Phillips Ranch, Ganesha Hills, Westmont, and the Downtown Arts Colony. Historic houses, hillside homes, and student apartments all get the same careful approach.',
        },
      ],
      [
        { text: 'Just east, newer homes in Ontario Ranch with builder-grade grout and porcelain floors make ' },
        {
          linkText: 'tile and grout cleaning in Ontario',
          href: 'https://iqoracleaningservices.com/tile-and-grout-cleaning-services-in-ontario/',
        },
        { textAfter: ' about protecting grout before it darkens.' },
      ],
      [
        { text: 'To the west, Batchelder fireplaces and Craftsman bathrooms shape ' },
        {
          linkText: 'tile and grout cleaning in Pasadena',
          href: 'https://iqoracleaningservices.com/tile-and-grout-cleaning-services-in-pasadena/',
        },
        { textAfter: '.' },
      ],
    ],
    faqHeading: 'Pomona Tile and Grout Cleaning FAQs',
    faqs: [
      {
        q: 'Which Pomona neighborhoods do you serve for tile and grout cleaning?',
        a: 'We clean tile and grout throughout Pomona, including Lincoln Park, Wilton Heights, Phillips Ranch, Ganesha Hills, Westmont, and the Downtown Arts Colony. Send us your address if you’re not sure we cover your street.',
      },
      {
        q: 'Can you clean grout that has never been sealed?',
        a: 'Yes. Unsealed grout is often the dirtiest, since it has absorbed spills and mop water for years. Deep cleaning lifts much of that buildup. It’s the best time to seal, because sealing right after cleaning locks in the cleaner look and slows new staining.',
      },
      {
        q: 'How much does it cost to clean a student apartment kitchen and bathroom?',
        a: 'Tile cleaning is $5 per sq ft, so a 60 sq ft kitchen and 35 sq ft bathroom floor come to $475. Adding the shower at $225 brings the total to $700. We measure each area with you and confirm your exact price before any cleaning starts.',
      },
      {
        q: 'Can you clean around loose or hollow-sounding tiles?',
        a: 'Yes, carefully. Loose or hollow-sounding tiles usually mean the adhesive underneath has failed. We clean around them gently and keep water from seeping underneath, and we’ll point them out, since they should be reset by a tile installer.',
      },
      {
        q: 'Can you clean sticky tile floors after a party?',
        a: 'Yes. Spilled drinks and food leave sugary, sticky residue that grabs dirt and darkens grout quickly. We pre-treat the sticky areas, scrub the grout lines, and rinse thoroughly so the floor is clean rather than just wiped over.',
      },
      {
        q: 'Can you remove scuff marks from tile floors?',
        a: 'Usually, yes. Black scuffs from shoes, furniture, and rubber soles sit on the tile surface and often come off with the right pre-treatment and agitation. Marks on matte or textured tile can take a little more work than on glossy tile.',
      },
      {
        q: 'How often should grout be resealed?',
        a: 'Most grout sealers last about one to three years, depending on foot traffic and how often the floor is mopped. Showers and kitchens wear sealer faster. A simple test is to drop water on the grout: if it soaks in and darkens, it’s time to reseal.',
      },
      {
        q: 'Can you remove dye that bled from a rug onto tile grout?',
        a: 'Sometimes. Rug dye can bleed into grout when a rug gets wet, leaving colored stains. Fresh dye stains often lighten a lot with pre-treatment and scrubbing. If the color won’t fully lift, color sealing can cover it with an even shade across the floor.',
      },
      {
        q: 'Can you remove candle wax from tile and grout?',
        a: 'Usually, yes. We gently lift hardened wax from the tile surface without scratching, then use a spotter to break down the oily residue and any dye left in the grout. Avoid scraping with metal tools, which can scratch tile or damage grout.',
      },
      {
        q: 'What’s the best way to clean grout at home?',
        a: 'Use a stiff nylon brush and a pH-neutral grout cleaner, scrub along the grout lines, and rinse with clean water. Avoid bleach and vinegar, which can weaken grout or etch nearby stone. Sealed grout makes this routine cleaning much easier.',
      },
    ],
    ctaTitle: 'Book Tile and Grout Cleaning in Pomona Today',
    ctaIntro:
      'Send us a photo of your floors or shower and your move-out date if you have one, and we’ll confirm your exact price before any work begins.',
    ctaHideLink: true,
    ctaActionsMode: 'whatsapp-call',
    ctaTrustBadges: [
      'Move-out ready',
      'No travel fees',
      '7-day re-treat guarantee',
    ],
  },
  anaheim: {
    title: 'Tile and Grout Cleaning in Anaheim, CA | IQORA Cleaning',
    description:
      'Tile and grout cleaning in Anaheim from $5 per sq ft, for family kitchens, kids’ bathrooms, and 1990s beige tile. Grime lifted, with clear or color sealing.',
    heroBadge: 'Orange County family homes',
    breadcrumbServiceLabel: 'Tile and Grout Cleaning',
    heroCtaMode: 'whatsapp-call',
    trustStrip: [
      'Same prices as LA',
      'No travel fees',
      'Color sealing available',
      '7-day re-treat guarantee',
    ],
    introBadge: 'Anaheim tile and grout cleaning',
    introHeading: 'Tile and Grout Cleaning in Anaheim',
    intro:
      'Many Anaheim homes were tiled in the 1990s, and their beige and almond floors now look duller than they really are. Family kitchens in West Anaheim and East Anaheim open straight onto tiled family rooms, so grout picks up spills, grease, and dirty mop water every day. Kids’ bathrooms add toothpaste and bath crayon, and the floor around the litter box in many Anaheim Hills homes holds more odor than anyone would like.',
    introSecondarySegments: [
      { text: 'IQORA’s ' },
      {
        linkText: 'tile and grout cleaning',
        href: 'https://iqoracleaningservices.com/tile-and-grout-cleaning-services/',
      },
      {
        textAfter:
          ' lifts the film that makes older tile look tired, pre-treats food, toothpaste, gum, and pet odors by type, and rinses thoroughly. Color sealing can then give older grout a fresher shade, and Anaheim homes pay the same prices as Los Angeles with no travel fees.',
      },
    ],
    ownerNote:
      'Owner Gurbaj Singh has spent 5 years cleaning homes across Southern California, and Orange County family kitchens with tired 1990s tile are a familiar job for him.',
    priceSummary: '$5 per sq ft',
    imageAlt:
      'Family kitchen tile and grout cleaning in an Anaheim home by IQORA Cleaning Services',
    benefitsHeading: 'What’s Included in Every Anaheim Tile and Grout Cleaning',
    benefits: [
      {
        title: 'Older Tile Brightening',
        text: 'Built-up dirt and cleaner film are lifted from beige and almond tile, so its real color shows again.',
      },
      {
        title: 'Kitchen Grout Deep Clean',
        text: 'Grease, spills, and mop water absorbed by kitchen grout are pre-treated and scrubbed out.',
      },
      {
        title: 'Kids’ Bathroom Cleanup',
        text: 'Toothpaste, bath crayon, and soap buildup are cleared from tile and grout around sinks and tubs.',
      },
      {
        title: 'Litter Box Area Treatment',
        text: 'Scattered litter is removed and urine in the grout gets enzyme treatment to break down odor.',
      },
      {
        title: 'Gum and Sticky Spots',
        text: 'Gum and sticky residue are lifted carefully, without scratching the tile or damaging grout.',
      },
      {
        title: '7-Day Re-Treat Guarantee',
        text: 'If a treated spot reappears within 7 days, we come back to re-treat it free under our',
        linkText: 'satisfaction guarantee',
        linkHref: 'https://iqoracleaningservices.com/satisfaction-guarantee/',
        linkSuffix: '.',
      },
    ],
    processHeading: 'How We Clean Tile and Grout in Anaheim Homes',
    process: [
      {
        title: 'Walkthrough and Measuring',
        text: 'We check each room, note stains and odor spots, measure the area, and confirm your price.',
      },
      {
        title: 'Targeted Pre-Treatment',
        text: 'Degreasers, enzymes, and spotters are applied where each type of mess needs them.',
      },
      {
        title: 'Scrubbing and Rinsing',
        text: 'Grout lines are scrubbed and the floor is rinsed and extracted so no film is left.',
      },
      {
        title: 'Color or Clear Sealing',
        text: 'Grout can be sealed in a matching or fresher shade, with tips on mopping without staining it again.',
      },
    ],
    pricingHeading: 'Tile and Grout Cleaning Prices in Anaheim',
    pricingIntro:
      'A 300 sq ft kitchen and family room is $1,500, or $1,965 with color sealing, and each shower is $225. Anaheim pays the same ',
    pricingLinkText: 'tile, carpet, and upholstery cleaning prices',
    pricingLinkHref: 'https://iqoracleaningservices.com/cleaning-services-pricing/',
    pricingOutro: ' as Los Angeles, and your total is confirmed before any cleaning starts.',
    pricingChecklist: [
      'Measured and confirmed before work starts',
      'No travel fees',
      'No hourly charges',
    ],
    pricingRows: TILE_AND_GROUT_CLEANING_PAGE.pricingRows,
    areasHeading: 'Tile and Grout Cleaning Across Anaheim and Nearby Cities',
    hideCityCards: true,
    hideRelated: true,
    areasParagraphs: [
      [
        {
          text: 'We clean tile and grout throughout Anaheim, including Anaheim Hills, the Colony District, West Anaheim, East Anaheim, the Platinum Triangle, and the area around the Anaheim Resort. Family homes, townhomes, and apartments all get the same service.',
        },
      ],
      [
        { text: 'Just south, crackle-glazed tile in historic homes and rental units between tenants make ' },
        {
          linkText: 'tile and grout cleaning in Santa Ana',
          href: 'https://iqoracleaningservices.com/tile-and-grout-cleaning-services-in-santa-ana/',
        },
        { textAfter: ' about careful cleaning and quick turnarounds.' },
      ],
      [
        { text: 'Further south, zellige backsplashes, matte porcelain, and modern showers shape ' },
        {
          linkText: 'tile and grout cleaning in Irvine',
          href: 'https://iqoracleaningservices.com/tile-and-grout-cleaning-services-in-irvine/',
        },
        { textAfter: '.' },
      ],
    ],
    faqHeading: 'Anaheim Tile and Grout Cleaning FAQs',
    faqs: [
      {
        q: 'Which Anaheim neighborhoods do you serve for tile and grout cleaning?',
        a: 'We clean tile and grout throughout Anaheim, including Anaheim Hills, the Colony District, West Anaheim, East Anaheim, the Platinum Triangle, and the area around the Anaheim Resort. Send us your address if you’re unsure.',
      },
      {
        q: 'How much does it cost to clean a kitchen and family room?',
        a: 'Tile cleaning is $5 per sq ft, so a 300 sq ft kitchen and family room comes to $1,500. Adding color sealing at $1.55 per sq ft brings it to $1,965. We measure the space with you and confirm your exact total before any cleaning begins.',
      },
      {
        q: 'Can you brighten beige or almond tile from the 1990s?',
        a: 'Often, yes. Much of the dullness on older beige and almond tile is built-up dirt and cleaner film rather than the tile color itself. Deep cleaning lifts that layer, and color sealing the grout in a fresher shade can make the whole floor look updated.',
      },
      {
        q: 'Can you clean tile around a cat litter box?',
        a: 'Yes. Tile around litter boxes collects scattered litter, urine splashes, and odor in the grout. We remove grit, use enzyme treatment on urine in the grout, and rinse. Sealing afterward helps future accidents wipe up before they soak in.',
      },
      {
        q: 'Can you clean toothpaste and bath crayon from a kids’ bathroom?',
        a: 'Yes. Toothpaste dries hard on tile and grout around the sink, and bath crayons leave waxy color on shower walls. We pre-treat both, then scrub and rinse. Kids’ bathrooms often have the most stained grout, so sealing helps a lot afterward.',
      },
      {
        q: 'Can you remove chewing gum from tile?',
        a: 'Usually, yes. We harden the gum and lift it carefully from the tile surface without scratching, then remove any residue left in the grout. Avoid scraping with metal tools or knives, which can chip glaze or damage the grout lines.',
      },
      {
        q: 'Why does my kitchen grout get dirty so fast?',
        a: 'Mopping often spreads dirty water into the grout, which sits lower than the tile and absorbs it. Kitchen spills and grease add to it. Changing mop water often, using less cleaner, and sealing the grout all help it stay clean much longer.',
      },
      {
        q: 'What should I do right after a spill on grout?',
        a: 'Blot it up quickly with a clean cloth and rinse the area with warm water. Avoid colored cleaners and bleach, which can stain or weaken grout. The faster a spill is removed, the less it soaks into unsealed grout and the easier it comes out.',
      },
      {
        q: 'Can you clean tile and carpet in the same visit?',
        a: 'Yes. Many homes have tile downstairs and carpet in bedrooms, so we often clean both in one visit. Each service is priced on its own, and we’ll confirm your combined total before starting, so you know exactly what the whole visit costs.',
      },
      {
        q: 'How should I prepare my kitchen for tile cleaning?',
        a: 'Clear the floor of mats, chairs, pet bowls, trash cans, and anything stored along the walls. Wipe up any fresh spills. We can work around large furniture, and we’ll let you know when it’s safe to put everything back once the floor is dry.',
      },
    ],
    ctaTitle: 'Book Tile and Grout Cleaning in Anaheim Today',
    ctaIntro:
      'Send us a photo of your kitchen, bathroom, or family room tile and a rough size of each area, and we’ll confirm your exact price before any work begins.',
    ctaHideLink: true,
    ctaActionsMode: 'whatsapp-call',
    ctaTrustBadges: [
      'Same prices as LA',
      'No travel fees',
      '7-day re-treat guarantee',
    ],
  },
  'huntington-beach': {
    title: 'Tile and Grout Cleaning in Huntington Beach | IQORA Cleaning',
    description:
      'Tile and grout cleaning in Huntington Beach from $5 per sq ft, for beach-home entries, pebble showers, and pool-door tile. Sand and grime lifted, sealing too.',
    heroBadge: 'Beach-home tile care',
    breadcrumbServiceLabel: 'Tile and Grout Cleaning',
    heroCtaMode: 'whatsapp-call',
    trustStrip: [
      'Sand and salt removed',
      'Stone-safe products',
      'No travel fees',
      '7-day re-treat guarantee',
    ],
    introBadge: 'Huntington Beach tile and grout cleaning',
    introHeading: 'Tile and Grout Cleaning in Huntington Beach',
    intro:
      'Beach living keeps tile busy in Huntington Beach. Entries and kitchens in Downtown and Seacliff homes take in sand, wet footprints, and sunscreen from the pool or patio door, while pebble shower floors and glass block walls in many bathrooms collect soap and minerals between every stone. Some homes in Huntington Harbour also have dog wash stations and guest houses with tile of their own.',
    introSecondarySegments: [
      { text: 'IQORA’s ' },
      {
        linkText: 'tile and grout cleaning service',
        href: 'https://iqoracleaningservices.com/tile-and-grout-cleaning-services/',
      },
      {
        textAfter:
          ' clears sand and grit before scrubbing, works narrow brushes between pebbles and glass blocks, and uses stone-safe products on natural stone showers where acidic hard water removers would etch. Guest houses and ADUs can be cleaned in the same visit.',
      },
    ],
    ownerNote:
      'Owner Gurbaj Singh has spent 5 years cleaning homes across Southern California, including beach homes where sand reaches every tiled floor.',
    priceSummary: '$5 per sq ft',
    imageAlt:
      'Pebble shower floor cleaning in a Huntington Beach home by IQORA Cleaning Services',
    benefitsHeading: 'What’s Included in Every Huntington Beach Tile and Grout Cleaning',
    benefits: [
      {
        title: 'Sand and Grit Removal',
        text: 'Sand is cleared from entries and pool doors first, so it isn’t ground into tile while scrubbing.',
      },
      {
        title: 'Pebble and Glass Block Detailing',
        text: 'Narrow brushes clean between pebbles and along glass block joints where buildup collects.',
      },
      {
        title: 'Stone Shower Care',
        text: 'Natural stone showers get stone-safe products instead of acidic removers that could etch them.',
      },
      {
        title: 'Dog Wash Station Cleaning',
        text: 'Pet showers are cleaned like regular showers, with odor treatment in the grout.',
      },
      {
        title: 'Sandy Entry Rugs',
        text: 'Rugs at the door catch the most sand, and',
        linkText: 'area rug cleaning',
        linkHref: 'https://iqoracleaningservices.com/area-rug-cleaning-services/',
        linkSuffix: ' is $60 when it’s added to the same visit as your tile.',
      },
      {
        title: '7-Day Re-Treat Guarantee',
        text: 'If a treated spot reappears within 7 days, we come back to re-treat it free.',
      },
    ],
    processHeading: 'How We Clean Tile and Grout in Huntington Beach Homes',
    process: [
      {
        title: 'Walkthrough and Measuring',
        text: 'We check the main home and any guest house, identify each surface, and confirm your price.',
      },
      {
        title: 'Sand Removal and Pre-Treatment',
        text: 'Loose sand is cleared, then soap, minerals, sunscreen, and grime are pre-treated.',
      },
      {
        title: 'Scrubbing and Rinsing',
        text: 'Grout, pebbles, and glass block joints are scrubbed, then rinsed and extracted.',
      },
      {
        title: 'Sealing and Sun Advice',
        text: 'Grout can be clear or color sealed, which also evens out grout faded by the sun near bright doors.',
      },
    ],
    pricingHeading: 'Tile and Grout Cleaning Prices in Huntington Beach',
    pricingIntro:
      'A 180 sq ft entry and kitchen is $900, or $1,062 with clear grout sealing, and a pebble shower is $225. Huntington Beach homes pay the same ',
    pricingLinkText: 'rates for tile, carpet, and upholstery cleaning',
    pricingLinkHref: 'https://iqoracleaningservices.com/cleaning-services-pricing/',
    pricingOutro: ' as Los Angeles, and your total is confirmed before any cleaning starts.',
    pricingChecklist: [
      'Measured and confirmed before work starts',
      'No travel fees',
      'No hourly charges',
    ],
    pricingRows: TILE_AND_GROUT_CLEANING_PAGE.pricingRows,
    areasHeading: 'Tile and Grout Cleaning Across Huntington Beach and Nearby Cities',
    hideCityCards: true,
    hideRelated: true,
    areasParagraphs: [
      [
        {
          text: 'We clean tile and grout throughout Huntington Beach, including Huntington Harbour, Downtown, Seacliff, Sunset Beach, Southeast Huntington Beach, Central Park, and the Bolsa Chica area. Beach cottages, waterfront homes, and condos all get the same care.',
        },
      ],
      [
        { text: 'Up the coast, 1920s bungalow bathrooms and checkerboard floors make ' },
        {
          linkText: 'tile and grout cleaning in Long Beach',
          href: 'https://iqoracleaningservices.com/tile-and-grout-cleaning-services-in-long-beach/',
        },
        { textAfter: ' about gentle care for original tile.' },
      ],
      [
        { text: 'A short drive inland, zellige backsplashes and matte porcelain floors shape ' },
        {
          linkText: 'tile and grout cleaning in Irvine',
          href: 'https://iqoracleaningservices.com/tile-and-grout-cleaning-services-in-irvine/',
        },
        { textAfter: '.' },
      ],
    ],
    faqHeading: 'Huntington Beach Tile and Grout Cleaning FAQs',
    faqs: [
      {
        q: 'Which Huntington Beach neighborhoods do you serve for tile and grout cleaning?',
        a: 'We clean tile and grout throughout Huntington Beach, including Huntington Harbour, Downtown, Seacliff, Sunset Beach, Southeast Huntington Beach, Central Park, and the Bolsa Chica area. Send us your address if you’re unsure.',
      },
      {
        q: 'How much does it cost to clean an entry and kitchen floor?',
        a: 'Tile cleaning is $5 per sq ft, so a 180 sq ft entry and kitchen come to $900. Adding clear grout sealing at $0.90 per sq ft brings it to $1,062. We measure the area with you and confirm your exact total before any cleaning starts.',
      },
      {
        q: 'Can you clean a pebble shower floor?',
        a: 'Yes. Pebble and river rock shower floors have far more grout than standard tile, so soap scum, minerals, and mildew build up quickly. We scrub between the stones with narrow brushes and rinse well. Sealing afterward helps the grout stay cleaner.',
      },
      {
        q: 'Can you clean tile by the pool or patio door?',
        a: 'Yes. Tile by the pool or patio door collects wet footprints, sunscreen, chlorine water, and tracked-in dirt. We pre-treat the grout and tile, scrub, and rinse. A mat at the door and sealed grout help keep this busy area clean longer.',
      },
      {
        q: 'Can you clean a tiled dog wash station?',
        a: 'Yes. Dog wash stations and pet showers collect fur, shampoo residue, and dirt in the grout, and can smell musty. We clean the tile and grout like a shower and treat odors in the grout. Sealing helps, since these areas stay wet so often.',
      },
      {
        q: 'Does sunlight fade grout?',
        a: 'It can. Colored grout near bright windows or sliding doors can fade unevenly over years of direct sun, while grout in shaded areas stays darker. Cleaning won’t restore faded color, but color sealing can bring the whole floor back to one even shade.',
      },
      {
        q: 'Can you remove hard water spots from a stone shower?',
        a: 'Partly. Most hard water removers are acidic and can etch marble, travertine, and limestone, so on natural stone we use stone-safe products only. Light spots usually improve, while heavy mineral buildup on stone may need a stone restoration specialist.',
      },
      {
        q: 'Can you clean glass block in a shower?',
        a: 'Yes. Glass block walls collect soap scum and minerals on the glass and in the mortar joints between blocks. We use non-abrasive cleaners on the glass and scrub the joints, then rinse so the blocks look clear rather than cloudy.',
      },
      {
        q: 'Can you clean tile in a guest house in the same visit?',
        a: 'Yes. If your property has a guest house, ADU, or pool house with tile, we can clean it in the same visit as the main home. Each area is measured and priced the same way, and we’ll confirm your combined total before starting.',
      },
      {
        q: 'Why does my grout look darker when it’s wet?',
        a: 'Grout is porous, so it absorbs water and looks darker until it dries. That’s normal for unsealed grout. Sealed grout absorbs much less water, so it changes color less when wet, which is also a simple sign of whether your grout is still sealed.',
      },
    ],
    ctaTitle: 'Book Tile and Grout Cleaning in Huntington Beach Today',
    ctaIntro:
      'Send us a photo of your entry, shower, or pool-door tile and a rough size of each area, and we’ll confirm your exact price before any work begins.',
    ctaHideLink: true,
    ctaActionsMode: 'whatsapp-call',
    ctaTrustBadges: [
      'Same prices as LA',
      'No travel fees',
      '7-day re-treat guarantee',
    ],
  },
  'long-beach': {
    title: 'Tile and Grout Cleaning in Long Beach, CA | IQORA Cleaning',
    description:
      'Tile and grout cleaning in Long Beach from $5 per sq ft, for bungalow bathrooms, checkerboard floors, and vintage wall tile. Gentle on old tile, sealing too',
    heroBadge: 'Vintage bungalow tile',
    breadcrumbServiceLabel: 'Tile and Grout Cleaning',
    heroCtaMode: 'whatsapp-call',
    trustStrip: [
      'Gentle on original tile',
      'Grout sealing available',
      'Same-day appointments',
      '7-day re-treat guarantee',
    ],
    introBadge: 'Long Beach tile and grout cleaning',
    introHeading: 'Tile and Grout Cleaning in Long Beach',
    intro:
      'Many Long Beach homes still have their original tile. Bungalows in California Heights and Bixby Knolls built in the 1920s and 1930s often keep black and white checkerboard floors, glazed wall tile and wainscoting, and showers with small floor tiles that never quite dry. That tile is usually tough, but decades of wax, chipped glaze, and grout that smells musty around the tub or toilet are common.',
    introSecondarySegments: [
      { text: 'IQORA’s ' },
      {
        linkText: 'tile and grout cleaning service',
        href: 'https://iqoracleaningservices.com/tile-and-grout-cleaning-services/',
      },
      {
        textAfter:
          ' cleans vintage floors and walls gently, lifts light wax buildup and rubber mat marks, and uses enzyme treatment on urine-soaked grout around the toilet. We’ll also tell you honestly when a smell or loose tile points to moisture behind the wall that cleaning can’t fix.',
      },
    ],
    ownerNote:
      'Owner Gurbaj Singh has spent 5 years cleaning homes across Southern California, including Long Beach bungalows where the original bathroom tile is part of the home’s charm.',
    priceSummary: '$5 per sq ft',
    imageAlt:
      'Checkerboard bathroom tile and grout cleaning in a Long Beach bungalow by IQORA Cleaning Services',
    benefitsHeading: 'What’s Included in Every Long Beach Tile and Grout Cleaning',
    benefits: [
      {
        title: 'Vintage Tile Care',
        text: 'Original floors, walls, and wainscoting are cleaned gently so chipped glaze doesn’t flake further.',
      },
      {
        title: 'Wax and Film Removal',
        text: 'Light wax, polish, and cleaner buildup is lifted so tile looks clearer and less blotchy.',
      },
      {
        title: 'Toilet Base Odor Treatment',
        text: 'Grout around the toilet gets enzyme treatment to break down urine that soaked in over time.',
      },
      {
        title: 'Shower Floor Deep Clean',
        text: 'Small shower floor tiles are scrubbed joint by joint to lift soap, minerals, and mildew.',
      },
      {
        title: 'Honest Moisture Check',
        text: 'Musty smells and hollow tiles are pointed out, since they can mean water behind the tile.',
      },
      {
        title: '7-Day Re-Treat Guarantee',
        text: 'If a treated spot reappears within 7 days, we come back to re-treat it free, as promised in our',
        linkText: 'satisfaction guarantee',
        linkHref: 'https://iqoracleaningservices.com/satisfaction-guarantee/',
        linkSuffix: '.',
      },
    ],
    processHeading: 'How We Clean Tile and Grout in Long Beach Homes',
    process: [
      {
        title: 'Inspection and Measuring',
        text: 'We check tile and grout condition, note chips and loose tiles, measure each area, and confirm your price.',
      },
      {
        title: 'Pre-Treatment',
        text: 'Soap, wax, mildew, and urine are pre-treated with products suited to older tile.',
      },
      {
        title: 'Hand and Machine Scrubbing',
        text: 'Floors and walls are scrubbed, with wall tile done by hand from top to bottom.',
      },
      {
        title: 'Rinse and Optional Sealing',
        text: 'Everything is rinsed and extracted, then grout can be sealed to slow moisture and staining.',
      },
    ],
    pricingHeading: 'Tile and Grout Cleaning Prices in Long Beach',
    pricingIntro:
      'A 45 sq ft bungalow bathroom and 100 sq ft kitchen come to $725, and a shower is $225. Every price follows our ',
    pricingLinkText: 'published rates for tile, carpet, and upholstery cleaning',
    pricingLinkHref: 'https://iqoracleaningservices.com/cleaning-services-pricing/',
    pricingOutro:
      ', and we measure with you and confirm your total before any cleaning starts.',
    pricingChecklist: [
      'Measured and confirmed before work starts',
      'No hourly charges',
      'Same-day or next-day appointments',
    ],
    pricingRows: TILE_AND_GROUT_CLEANING_PAGE.pricingRows,
    areasHeading: 'Tile and Grout Cleaning Across Long Beach and Nearby Cities',
    hideCityCards: true,
    hideRelated: true,
    areasParagraphs: [
      [
        {
          text: 'We clean tile and grout throughout Long Beach, including Belmont Shore, Naples, Bixby Knolls, California Heights, Los Altos, Alamitos Beach, Bluff Park, and Wrigley. Bungalows, duplexes, and beach condos all get the same careful service.',
        },
      ],
      [
        { text: 'Just west, busy entryways, garage mudrooms, and sooty fireplace hearths make ' },
        {
          linkText: 'tile and grout cleaning in Torrance',
          href: 'https://iqoracleaningservices.com/tile-and-grout-cleaning-services-in-torrance/',
        },
        { textAfter: ' about family-home grime.' },
      ],
      [
        { text: 'Down the coast, salty air and beach-home showers shape ' },
        {
          linkText: 'tile and grout cleaning in Huntington Beach',
          href: 'https://iqoracleaningservices.com/tile-and-grout-cleaning-services-in-huntington-beach/',
        },
        { textAfter: '.' },
      ],
    ],
    faqHeading: 'Long Beach Tile and Grout Cleaning FAQs',
    faqs: [
      {
        q: 'Which Long Beach neighborhoods do you serve for tile and grout cleaning?',
        a: 'We clean tile and grout throughout Long Beach, including Belmont Shore, Naples, Bixby Knolls, California Heights, Los Altos, Alamitos Beach, Bluff Park, and Wrigley. Send us your address if you’re not sure we cover your street.',
      },
      {
        q: 'Can you clean original tile with chipped glaze?',
        a: 'Yes. We clean chipped tile gently so the edges don’t flake further, and dirt that has settled into the chips usually lifts out. Cleaning won’t repair the chips themselves, so for badly damaged tiles, a tile installer can replace individual pieces.',
      },
      {
        q: 'Can you clean black and white checkerboard tile floors?',
        a: 'Yes. Checkerboard floors show everything, since dirt stands out on white tile and residue shows on black. We clean the tile and grout evenly, then rinse thoroughly so no film is left to dull the black squares or darken the white ones.',
      },
      {
        q: 'How much does it cost to clean a bungalow bathroom and kitchen?',
        a: 'Tile cleaning is $5 per sq ft, so a 45 sq ft bathroom and 100 sq ft kitchen come to $725. A shower adds $225, and clear grout sealing is $0.90 per sq ft. We measure each room with you and confirm your exact total before any work begins.',
      },
      {
        q: 'Can you remove old wax buildup from tile floors?',
        a: 'Light wax and polish buildup often comes off during deep cleaning, which can make tile look less yellow and blotchy. Thick layers built up over decades may need full stripping, which is a separate job. We’ll look at the floor and tell you honestly.',
      },
      {
        q: 'Why does my grout smell musty?',
        a: 'A musty smell from grout usually means moisture is trapped in or under it, often in showers or around tubs. Cleaning removes surface mildew and the smell it causes. If the odor returns quickly, water may be getting behind the tile and should be checked.',
      },
      {
        q: 'Can you remove urine odor from grout around the toilet?',
        a: 'Usually, yes. Urine splashes soak into the grout around the toilet base and cause lingering odors, even when the floor looks clean. Enzyme treatment breaks down the urine in the grout, and sealing afterward helps stop it from soaking in again.',
      },
      {
        q: 'Why does the grout on my shower floor stay dark?',
        a: 'Shower floor grout stays wet longer than wall grout, so it absorbs more soap, minerals, and dirt, and grows mildew faster. Deep cleaning lifts that buildup, and sealing slows water absorption. Squeegeeing the floor after showers also helps.',
      },
      {
        q: 'Can you clean tiled bathroom walls and wainscoting?',
        a: 'Yes. Wall tile and wainscoting in older bathrooms collect soap splash, dust, and grime in the grout lines. We clean them by hand, working top to bottom, and rinse carefully so water doesn’t run onto painted walls or wood trim above the tile.',
      },
      {
        q: 'Can you remove marks left by a rubber bath mat?',
        a: 'Often, yes. Rubber-backed bath mats can leave yellow or dark marks on tile and grout, especially on older floors. We pre-treat the marks and scrub the area. Some marks lighten rather than disappear, and a mat without a rubber back prevents new ones.',
      },
    ],
    ctaTitle: 'Book Tile and Grout Cleaning in Long Beach Today',
    ctaIntro:
      'Send us a photo of your bathroom or kitchen tile and a rough size of each area, and we’ll confirm your exact price before any work begins.',
    ctaHideLink: true,
    ctaActionsMode: 'whatsapp-call',
    ctaTrustBadges: [
      'Gentle on original tile',
      'No travel fees',
      '7-day re-treat guarantee',
    ],
  },
  torrance: {
    title: 'Tile and Grout Cleaning in Torrance, CA | IQORA Cleaning',
    description:
      'Tile and grout cleaning in Torrance from $5 per sq ft, for family kitchens, entryways, laundry rooms, and hearths. Yellowed grout brightened, sealing available.',
    heroBadge: 'South Bay family homes',
    breadcrumbServiceLabel: 'Tile and Grout Cleaning',
    heroCtaMode: 'whatsapp-call',
    trustStrip: [
      'Yellowed grout brightened',
      'Color sealing available',
      'Same-day appointments',
      '7-day re-treat guarantee',
    ],
    introBadge: 'Torrance tile and grout cleaning',
    introHeading: 'Tile and Grout Cleaning in Torrance',
    intro:
      'Torrance family homes put their tile to work. Entryways in Southwood and West Torrance take in dirt from yards, beach days, and sports practice, while mudrooms by the garage collect tire grime and oil. Kitchens and laundry rooms see daily spills, older homes often have grout that has yellowed over the years, and tiled fireplace hearths in North Torrance and Walteria build up soot from winter fires.',
    introSecondarySegments: [
      { text: 'IQORA’s ' },
      {
        linkText: 'tile and grout cleaning service',
        href: 'https://iqoracleaningservices.com/tile-and-grout-cleaning-services/',
      },
      {
        textAfter:
          ' degreases garage-entry floors and sooty hearths, lifts years of buildup from yellowed grout, and offers color sealing when you want grout to look new again. It’s often a far cheaper option than regrouting, and same-day or next-day appointments are usually available.',
      },
    ],
    ownerNote:
      'Owner Gurbaj Singh has spent 5 years cleaning homes across Southern California, including South Bay family homes where the entryway gets the most traffic.',
    priceSummary: '$5 per sq ft',
    imageAlt:
      'Entryway tile and grout cleaning in a Torrance family home by IQORA Cleaning Services',
    benefitsHeading: 'What’s Included in Every Torrance Tile and Grout Cleaning',
    benefits: [
      {
        title: 'Entryway and Mudroom Degreasing',
        text: 'Tire grime, oil, and tracked-in dirt get a degreasing pre-treatment before scrubbing.',
      },
      {
        title: 'Yellowed Grout Brightening',
        text: 'Built-up soap, cooking oils, and aged sealer are cleaned out of grout to lift the yellow tone.',
      },
      {
        title: 'Hearth Soot Removal',
        text: 'Loose soot is lifted first, then the hearth is cleaned with a product suited to the tile.',
      },
      {
        title: 'Paint Drip Removal',
        text: 'Paint drips on glazed tile are softened and lifted without scratching the surface.',
      },
      {
        title: 'Rugs by the Door',
        text: 'Entry rugs catch the dirt before it reaches the grout, and',
        linkText: 'area rug cleaning',
        linkHref: 'https://iqoracleaningservices.com/area-rug-cleaning-services/',
        linkSuffix: ' is $60 when added to the same visit as your tile floors.',
      },
      {
        title: '7-Day Re-Treat Guarantee',
        text: 'If a treated spot reappears within 7 days, we come back to re-treat it free.',
      },
    ],
    processHeading: 'How We Clean Tile and Grout in Torrance Homes',
    process: [
      {
        title: 'Walkthrough and Measuring',
        text: 'We check each tile area, note stains and grout condition, measure the rooms, and confirm your price.',
      },
      {
        title: 'Pre-Treatment',
        text: 'Degreasers, soot cleaners, and stain treatments are applied where each one is needed.',
      },
      {
        title: 'Scrubbing and Rinsing',
        text: 'Grout lines are scrubbed and the floor is rinsed and extracted with portable equipment.',
      },
      {
        title: 'Color or Clear Sealing',
        text: 'Sealing is applied if you choose it, and we share tips for keeping the entryway clean.',
      },
    ],
    pricingHeading: 'Tile and Grout Cleaning Prices in Torrance',
    pricingIntro:
      'A 120 sq ft kitchen with a 40 sq ft laundry room comes to $800, or $1,048 with color sealing. Each price comes from our ',
    pricingLinkText: 'published rates for tile, carpet, and upholstery cleaning',
    pricingLinkHref: 'https://iqoracleaningservices.com/cleaning-services-pricing/',
    pricingOutro:
      ', and we measure with you and confirm your total before any cleaning starts.',
    pricingChecklist: [
      'Measured and confirmed before work starts',
      'No hourly charges',
      'Same-day or next-day appointments',
    ],
    pricingRows: TILE_AND_GROUT_CLEANING_PAGE.pricingRows,
    areasHeading: 'Tile and Grout Cleaning Across Torrance and Nearby Cities',
    hideCityCards: true,
    hideRelated: true,
    areasParagraphs: [
      [
        {
          text: 'We clean tile and grout throughout Torrance, including Old Torrance, North Torrance, West Torrance, Walteria, Southwood, Seaside, the Hollywood Riviera, and El Prado. Single-story ranch homes, two-story houses, and condos all get the same care.',
        },
      ],
      [
        { text: 'A short drive east, vintage bathroom tile in 1920s and 1930s bungalows makes ' },
        {
          linkText: 'tile and grout cleaning in Long Beach',
          href: 'https://iqoracleaningservices.com/tile-and-grout-cleaning-services-in-long-beach/',
        },
        { textAfter: ' about lifting decades of grime without harming original tile.' },
      ],
      [
        { text: 'Further north, busy kitchens with food-stained grout and textured condo tile shape ' },
        {
          linkText: 'tile and grout cleaning in Culver City',
          href: 'https://iqoracleaningservices.com/tile-and-grout-cleaning-services-in-culver-city/',
        },
        { textAfter: '.' },
      ],
    ],
    faqHeading: 'Torrance Tile and Grout Cleaning FAQs',
    faqs: [
      {
        q: 'Which Torrance neighborhoods do you serve for tile and grout cleaning?',
        a: 'We clean tile and grout throughout Torrance, including Old Torrance, North Torrance, West Torrance, Walteria, Southwood, Seaside, the Hollywood Riviera, and El Prado. Send us your address if you’re not sure we cover your street.',
      },
      {
        q: 'How much does it cost to clean a kitchen and laundry room floor?',
        a: 'Tile cleaning is $5 per sq ft, so a 120 sq ft kitchen and 40 sq ft laundry room come to $800. Adding color sealing at $1.55 per sq ft brings it to $1,048. We measure each room with you and confirm your exact total before any cleaning starts.',
      },
      {
        q: 'Can you clean a mudroom or garage-entry tile floor?',
        a: 'Yes. Tile by the garage door collects tire grime, oil, and dirt from shoes and sports gear. We use a degreasing pre-treatment on the tile and grout, scrub, and rinse. Heavy oil stains in porous grout may lighten rather than fully disappear.',
      },
      {
        q: 'Can you remove soot from a tiled fireplace hearth?',
        a: 'Usually, yes. Soot is oily and fine, so wiping often smears it deeper into grout and textured tile. We lift loose soot first, then use a degreasing cleaner suited to the tile. Unglazed or stone hearths are tested before any cleaner is used.',
      },
      {
        q: 'Can cleaning fix yellowed grout?',
        a: 'Often, yes. Yellowing usually comes from built-up soap, cooking oils, or old sealer that has aged, and cleaning removes much of it. If the grout itself has discolored permanently, color sealing can give it a uniform, fresh shade again.',
      },
      {
        q: 'Do you clean vinyl or linoleum floors?',
        a: 'No. We clean ceramic, porcelain, and natural stone tile and the grout between them. Vinyl, linoleum, and laminate need different products and methods. If your home has both, we can clean the tile areas and leave the rest untouched.',
      },
      {
        q: 'Is tile and grout cleaning cheaper than regrouting?',
        a: 'Usually, yes. Regrouting means removing and replacing grout, which takes much longer and costs more. If your grout is solid but stained, cleaning and color sealing can make it look close to new. Cracked or crumbling grout does need regrouting.',
      },
      {
        q: 'Can you remove paint drips from tile?',
        a: 'Often, yes. Latex paint drips on glazed tile can usually be softened and lifted without scratching the surface. Paint in grout lines is harder and may only lighten. Oil-based paint needs a solvent, so let us know which type of paint it was.',
      },
      {
        q: 'Will my grout look brand new after cleaning?',
        a: 'It will look much lighter and cleaner, but older grout may not match the color it was when installed, since grout ages and can stain permanently. If you want a fully even, like-new look, color sealing after cleaning is usually the answer.',
      },
      {
        q: 'How do I keep my tile entryway clean between visits?',
        a: 'Put a doormat outside and a washable rug inside each entry, sweep or vacuum grit often, and mop with a pH-neutral cleaner rather than soap. Sealed grout resists dirt much better, so an entryway stays clean longer between professional cleanings.',
      },
    ],
    ctaTitle: 'Book Tile and Grout Cleaning in Torrance Today',
    ctaIntro:
      'Send us a photo of your entryway, kitchen, or hearth and a rough size of each area, and we’ll confirm your exact price before any work begins.',
    ctaHideLink: true,
    ctaActionsMode: 'whatsapp-call',
    ctaTrustBadges: [
      'Color sealing available',
      'No travel fees',
      '7-day re-treat guarantee',
    ],
  },
  'santa-monica': {
    title: 'Tile and Grout Cleaning in Santa Monica, CA | IQORA Cleaning',
    description:
      'Tile and grout cleaning in Santa Monica from $5 per sq ft, for coastal showers, cement tile, and condo kitchens. Mildew and grime lifted, with grout sealing.',
    heroBadge: 'Coastal showers & condos',
    breadcrumbServiceLabel: 'Tile and Grout Cleaning',
    heroCtaMode: 'whatsapp-call',
    trustStrip: [
      'Mildew treatment',
      'Grout sealing available',
      'Same-day appointments',
      '7-day re-treat guarantee',
    ],
    introBadge: 'Santa Monica tile and grout cleaning',
    introHeading: 'Tile and Grout Cleaning in Santa Monica',
    intro:
      'Living by the ocean is hard on tile and grout. Damp marine air keeps bathrooms in Ocean Park and Mid-City condos humid, so shower grout grows mildew faster than it would inland. Sand tracked in from the beach grinds across kitchen and entry floors, and the patterned cement tile and wood-look porcelain popular in Santa Monica remodels each need their own careful approach to cleaning.',
    introSecondarySegments: [
      { text: 'IQORA’s ' },
      {
        linkText: 'tile and grout cleaning service',
        href: 'https://iqoracleaningservices.com/tile-and-grout-cleaning-services/',
      },
      {
        textAfter:
          ' removes mildew, soap scum, and grime from showers, benches, and niches, uses pH-neutral products on cement tile, and rinses floors thoroughly so no residue is left to attract sand and dirt. Grout sealing in the same visit helps keep coastal moisture out.',
      },
    ],
    ownerNote:
      'Owner Gurbaj Singh has spent 5 years cleaning homes across Southern California, including beach condos where humidity and sand make tile care a constant job.',
    priceSummary: '$5 per sq ft',
    imageAlt:
      'Shower tile and grout cleaning in a Santa Monica condo by IQORA Cleaning Services',
    benefitsHeading: 'What’s Included in Every Santa Monica Tile and Grout Cleaning',
    benefits: [
      {
        title: 'Mildew and Soap Scum Removal',
        text: 'Shower walls, benches, and niches are treated for mildew and soap film that thrive in coastal humidity.',
      },
      {
        title: 'Cement Tile Care',
        text: 'Patterned cement and encaustic tile is tested first and cleaned with pH-neutral products and soft brushes.',
      },
      {
        title: 'Sand and Grit Removal',
        text: 'Floors are swept and pre-treated so sand is lifted out of grout lines rather than ground in further.',
      },
      {
        title: 'Rust Ring Treatment',
        text: 'Orange rings from shaving cans and metal shelves get a rust treatment matched to the tile type.',
      },
      {
        title: 'Sandy Rugs Too',
        text: 'Rugs at the entry and by the patio door hold the most beach sand, and',
        linkText: 'area rug cleaning',
        linkHref: 'https://iqoracleaningservices.com/area-rug-cleaning-services/',
        linkSuffix: ' is $60 when it’s added to the same visit as your tile.',
      },
      {
        title: '7-Day Re-Treat Guarantee',
        text: 'If a treated spot reappears within 7 days, we come back to re-treat it free.',
      },
    ],
    processHeading: 'How We Clean Tile and Grout in Santa Monica Homes',
    process: [
      {
        title: 'Inspection and Measuring',
        text: 'We identify each tile type, check grout and caulk for mildew, measure the area, and confirm your price.',
      },
      {
        title: 'Pre-Treatment',
        text: 'Mildew, soap scum, rust, and grime are pre-treated with products that are safe for the tile.',
      },
      {
        title: 'Scrubbing and Rinsing',
        text: 'Grout lines, benches, and niches are scrubbed, then everything is rinsed and extracted.',
      },
      {
        title: 'Sealing and Ventilation Tips',
        text: 'Grout can be sealed to slow moisture absorption, and we share simple habits that help keep mildew away.',
      },
    ],
    pricingHeading: 'Tile and Grout Cleaning Prices in Santa Monica',
    pricingIntro:
      'A 100 sq ft condo kitchen and entry is $500, or $655 with color sealing, and a shower is $225. Each price follows our ',
    pricingLinkText: 'standard rates for tile, carpet, and upholstery cleaning',
    pricingLinkHref: 'https://iqoracleaningservices.com/cleaning-services-pricing/',
    pricingOutro:
      ', and we measure with you and confirm your total before any cleaning starts.',
    pricingChecklist: [
      'Measured and confirmed before work starts',
      'No hourly charges',
      'Same-day appointments often available',
    ],
    pricingRows: TILE_AND_GROUT_CLEANING_PAGE.pricingRows,
    areasHeading: 'Tile and Grout Cleaning Across Santa Monica and Nearby Cities',
    hideCityCards: true,
    hideRelated: true,
    areasParagraphs: [
      [
        {
          text: 'We clean tile and grout throughout Santa Monica, including Ocean Park, Sunset Park, Mid-City, Wilshire Montana, North of Montana, the Pico neighborhood, and Downtown Santa Monica. Condos, apartments, and family homes all get the same careful service.',
        },
      ],
      [
        { text: 'Inland toward the hills, marble foyers and limestone baths make ' },
        {
          linkText: 'tile and grout cleaning in Beverly Hills',
          href: 'https://iqoracleaningservices.com/tile-and-grout-cleaning-services-in-beverly-hills/',
        },
        { textAfter: ' about pH-neutral, stone-safe cleaning.' },
      ],
      [
        { text: 'A few miles east, busy family kitchens with food-stained grout and laundry room floors shape ' },
        {
          linkText: 'tile and grout cleaning in Culver City',
          href: 'https://iqoracleaningservices.com/tile-and-grout-cleaning-services-in-culver-city/',
        },
        { textAfter: '.' },
      ],
    ],
    faqHeading: 'Santa Monica Tile and Grout Cleaning FAQs',
    faqs: [
      {
        q: 'Which Santa Monica neighborhoods do you serve for tile and grout cleaning?',
        a: 'We clean tile and grout throughout Santa Monica, including Ocean Park, Sunset Park, Mid-City, Wilshire Montana, North of Montana, the Pico neighborhood, and Downtown Santa Monica. Send us your address if you’re not sure we cover it.',
      },
      {
        q: 'How can I keep shower grout from getting moldy in a humid home?',
        a: 'Run the bathroom fan during showers and for 20 to 30 minutes after, squeegee the walls, and leave the door open so the room dries. Near the beach, damp air slows drying, so sealed grout and regular cleaning help a lot in keeping mildew away.',
      },
      {
        q: 'Can beach sand scratch my tile floors?',
        a: 'It can. Sand is abrasive, and grinding it underfoot can dull glazed tile, natural stone, and polished finishes over time. Doormats at every entry, a shoe-off habit, and regular sweeping help. Cleaning removes the sand but can’t undo scratches.',
      },
      {
        q: 'Can you clean wood-look porcelain plank tile?',
        a: 'Yes. Wood-look porcelain is dense and durable, but its textured surface holds dirt in the grain, and the long, thin grout lines darken over time. We pre-treat and scrub both the texture and grout, then rinse so the floor looks even again.',
      },
      {
        q: 'How much does it cost to clean a condo kitchen and entry?',
        a: 'Tile cleaning is $5 per sq ft, so a 100 sq ft kitchen and entry comes to $500. Adding color sealing at $1.55 per sq ft brings it to $655. We measure the area with you and confirm your exact total before any cleaning starts.',
      },
      {
        q: 'Can you clean cement or encaustic tile?',
        a: 'Yes, carefully. Patterned cement tile is porous and often protected by a sealer, so harsh or acidic cleaners can stain or dull it. We test first, use pH-neutral products and soft agitation, and let you know if the original sealer has worn away.',
      },
      {
        q: 'Can you clean a shower bench and niche?',
        a: 'Yes. Benches and niches are where shampoo, soap, and water sit longest, so they often have the worst soap scum and mildew in the shower. We clean them as part of every shower, along with the corners and grout lines that are hardest to reach.',
      },
      {
        q: 'Can you remove rust stains from tile and grout?',
        a: 'Often, yes. Rust from shaving cans, metal shelves, or furniture legs leaves orange rings on tile and grout. We use a rust-removing treatment that’s safe for the tile type. Rust on natural stone is harder to remove and may need a stone specialist.',
      },
      {
        q: 'Should I use bleach to clean my grout?',
        a: 'It’s best not to. Bleach can weaken grout over time, fade colored grout unevenly, and doesn’t remove the dirt that darkens it. A pH-appropriate grout cleaner and a stiff brush work better at home, and sealing makes regular cleaning easier.',
      },
      {
        q: 'How long does tile and grout cleaning take?',
        a: 'A typical bathroom floor and shower usually takes about one to two hours, including setup, scrubbing, and rinsing. Larger kitchens or several rooms take longer, and sealing adds drying time. We’ll give you a time estimate when you book.',
      },
    ],
    ctaTitle: 'Book Tile and Grout Cleaning in Santa Monica Today',
    ctaIntro:
      'Send us a photo of your shower or floors and a rough size of each area, and we’ll confirm your exact price before any work begins.',
    ctaHideLink: true,
    ctaActionsMode: 'whatsapp-call',
    ctaTrustBadges: [
      'Mildew treatment',
      'No travel fees',
      '7-day re-treat guarantee',
    ],
  },
  'los-angeles': {
    title: 'Tile and Grout Cleaning in Los Angeles, CA | IQORA Cleaning',
    description:
      'Tile and grout cleaning in Los Angeles from $5 per sq ft, for vintage bathrooms, Saltillo floors, and kitchen grout. Sealing available. Same-day visits often.',
    heroBadge: 'Vintage tile to new porcelain',
    breadcrumbServiceLabel: 'Tile and Grout Cleaning',
    heroCtaMode: 'whatsapp-call',
    trustStrip: [
      'Tile-safe cleaners',
      'Grout sealing available',
      'Same-day appointments',
      '7-day re-treat guarantee',
    ],
    introBadge: 'Los Angeles tile and grout cleaning',
    introHeading: 'Tile and Grout Cleaning in Los Angeles',
    intro:
      'Tile and grout cleaning in Los Angeles covers almost a century of tile. Spanish Revival homes in Silver Lake, Los Feliz, and Hancock Park still have original 1920s and 1930s bathrooms in pink, mint, and black glazed tile, along with Saltillo floors and hand-painted Talavera accents. Apartments in Koreatown and Downtown add porcelain kitchens and backsplashes, and in every one of them the grout has slowly gone from light to gray.',
    introSecondarySegments: [
      { text: 'IQORA’s ' },
      {
        linkText: 'tile and grout cleaning service',
        href: 'https://iqoracleaningservices.com/tile-and-grout-cleaning-services/',
      },
      {
        textAfter:
          ' matches the cleaner to the tile, from pH-neutral products on hand-painted glaze to degreasers on kitchen grout, then scrubs each grout line and rinses the floor with portable hot water extraction. Clear or color sealing can be added in the same visit, and same-day appointments are often available across the city and the Valley.',
      },
    ],
    ownerNote:
      'Owner Gurbaj Singh has spent 5 years cleaning homes across Los Angeles, from vintage bathrooms in Spanish Revival houses to newer condo kitchens.',
    priceSummary: '$5 per sq ft',
    imageAlt:
      'Vintage bathroom tile and grout cleaning in a Los Angeles home by IQORA Cleaning Services',
    benefitsHeading: 'What’s Included in Every Los Angeles Tile and Grout Cleaning',
    benefits: [
      {
        title: 'Tile Type Check',
        text: 'We identify ceramic, porcelain, Saltillo, or natural stone first, since each needs a different cleaner.',
      },
      {
        title: 'Grout Line Scrubbing',
        text: 'Every grout line is pre-treated and scrubbed to lift the dirt and mop residue that turn it gray.',
      },
      {
        title: 'Vintage and Hand-Painted Tile Care',
        text: 'Original glazes and Talavera accents get soft brushes and pH-neutral products that won’t dull the finish.',
      },
      {
        title: 'Hot Water Rinse',
        text: 'Floors are rinsed and extracted with portable equipment, leaving no cleaner behind to make tile slick.',
      },
      {
        title: 'Rugs on Tile Floors',
        text: 'Saltillo and tile floors are often paired with a rug in LA living rooms, and',
        linkText: 'area rug cleaning',
        linkHref: 'https://iqoracleaningservices.com/area-rug-cleaning-services/',
        linkSuffix: ' is $60 when it’s done in the same visit as your tile.',
      },
      {
        title: '7-Day Re-Treat Guarantee',
        text: 'If a treated spot reappears within 7 days, we come back to re-treat it free.',
      },
    ],
    processHeading: 'How We Clean Tile and Grout in Los Angeles Homes',
    process: [
      {
        title: 'Inspection and Measuring',
        text: 'We identify the tile, check grout condition, measure the area with you, and confirm the price.',
      },
      {
        title: 'Pre-Treatment',
        text: 'A cleaner matched to the tile type is applied and left to loosen grease, soap scum, and dirt.',
      },
      {
        title: 'Scrubbing and Extraction',
        text: 'Grout lines are scrubbed, then the surface is rinsed with hot water and extracted.',
      },
      {
        title: 'Optional Sealing',
        text: 'Clear or color sealer is applied to dry grout if you choose it, with care tips for the first 24 hours.',
      },
    ],
    pricingHeading: 'Tile and Grout Cleaning Prices in Los Angeles',
    pricingIntro:
      'A 50 sq ft bathroom floor with a shower comes to $475, since tile cleaning is $5 per sq ft and a shower is $225. All of these prices come from our ',
    pricingLinkText: 'published cleaning rates for tile, carpet, and upholstery',
    pricingLinkHref: 'https://iqoracleaningservices.com/cleaning-services-pricing/',
    pricingOutro:
      ', and we measure with you and confirm your total before any cleaning starts.',
    pricingChecklist: [
      'Measured and confirmed before work starts',
      'No hourly charges',
      'Same-day appointments often available',
    ],
    pricingRows: TILE_AND_GROUT_CLEANING_PAGE.pricingRows,
    areasHeading: 'Tile and Grout Cleaning Across Los Angeles and Nearby Cities',
    hideCityCards: true,
    hideRelated: true,
    areasParagraphs: [
      [
        {
          text: 'We clean tile and grout across Los Angeles, including Silver Lake, Los Feliz, Echo Park, Hancock Park, Koreatown, Westwood, Highland Park, and Downtown, plus Sherman Oaks, Studio City, Van Nuys, and North Hollywood in the Valley.',
        },
      ],
      [
        { text: 'Just north, marble entries and travertine floors in Glendale’s homes and condos call for stone-safe products, which are central to ' },
        {
          linkText: 'tile and grout cleaning in Glendale',
          href: 'https://iqoracleaningservices.com/tile-and-grout-cleaning-services-in-glendale/',
        },
        { textAfter: '.' },
      ],
      [
        { text: 'On the Westside, busy family kitchens and newer condo bathrooms make ' },
        {
          linkText: 'tile and grout cleaning in Culver City',
          href: 'https://iqoracleaningservices.com/tile-and-grout-cleaning-services-in-culver-city/',
        },
        { textAfter: ' mostly about grease, food, and everyday grime.' },
      ],
    ],
    faqHeading: 'Los Angeles Tile and Grout Cleaning FAQs',
    faqs: [
      {
        q: 'Which Los Angeles neighborhoods do you serve for tile and grout cleaning?',
        a: 'We clean tile and grout across Los Angeles, including Silver Lake, Los Feliz, Echo Park, Hancock Park, Koreatown, Westwood, Highland Park, Downtown, and Valley areas like Sherman Oaks, Studio City, Van Nuys, and North Hollywood.',
      },
      {
        q: 'Can you clean original 1920s or 1930s bathroom tile?',
        a: 'Yes. Vintage pink, mint, black, and yellow tile in older LA bathrooms is usually durable glazed ceramic, but the old grout around it can be fragile. We use pH-appropriate cleaners and gentle agitation so decades of grime come out without loosening grout.',
      },
      {
        q: 'Can you clean Saltillo tile?',
        a: 'Yes, with care. Saltillo is a soft, porous clay tile that absorbs dirt and stains easily, and it’s often coated with an old sealer that wears unevenly. We test first, use gentle cleaners, and let you know if the old sealer needs stripping by a specialist.',
      },
      {
        q: 'Can you clean hand-painted or Talavera tile?',
        a: 'Yes. Hand-painted and Talavera tile has a glaze that can scratch or dull with harsh scrubbing or acidic cleaners. We use soft brushes and pH-neutral products on the tile face, and focus stronger cleaning on the grout lines around it.',
      },
      {
        q: 'How much does it cost to clean a bathroom floor and shower?',
        a: 'Tile and grout cleaning is $5 per sq ft, and a shower is $225. A 50 sq ft bathroom floor with a shower comes to $475. Clear grout sealing adds $0.90 per sq ft, and your exact total is confirmed with you before any cleaning begins.',
      },
      {
        q: 'Why is my grout darker in some areas than others?',
        a: 'Grout is porous, so it absorbs dirt, spills, and mop water. The busiest paths, around the stove, and in front of the sink darken first, while corners stay lighter. Deep cleaning lifts that buildup, and sealing helps the grout stay even longer.',
      },
      {
        q: 'Can tile cleaning fix cracked or missing grout?',
        a: 'No. Cleaning removes dirt, but cracked, crumbling, or missing grout needs to be repaired or replaced by a tile installer. We’ll point out any damaged areas before we start, since cleaning around loose grout should be done gently.',
      },
      {
        q: 'Do you clean tile backsplashes?',
        a: 'Yes. Kitchen backsplashes collect cooking grease and splatter in the grout lines, especially behind the stove. We clean them with a degreasing pre-treatment and careful agitation, priced at $5 per sq ft like other tile and grout cleaning.',
      },
      {
        q: 'What’s the difference between clear and color grout sealing?',
        a: 'Clear sealing, at $0.90 per sq ft, protects grout while keeping its current color. Color sealing, at $1.55 per sq ft, adds a uniform color coat that hides permanent stains and evens out patchy grout, while also protecting it from new stains.',
      },
      {
        q: 'How soon can I walk on my tile floor after cleaning?',
        a: 'Usually within about an hour, once the surface is dry. If grout sealing was applied, keep foot traffic light for the rest of the day and avoid mopping or getting it wet for 24 hours, so the sealer can cure properly and protect the grout.',
      },
    ],
    ctaTitle: 'Book Tile and Grout Cleaning in Los Angeles Today',
    ctaIntro:
      'Send us a photo of your tile and a rough size of the area, and we’ll confirm your exact price before any work begins.',
    ctaHideLink: true,
    ctaActionsMode: 'whatsapp-call',
    ctaTrustBadges: [
      'Tile-safe cleaners',
      'No travel fees',
      '7-day re-treat guarantee',
    ],
  },
  pasadena: {
    title: 'Tile and Grout Cleaning in Pasadena, CA | IQORA Cleaning',
    description:
      'Tile and grout cleaning in Pasadena from $5 per sq ft, for Craftsman bathrooms, vintage kitchens, and Arts and Crafts tile. Gentle on old tile, sealing too.',
    heroBadge: 'Historic tile, handled gently',
    breadcrumbServiceLabel: 'Tile and Grout Cleaning',
    heroCtaMode: 'whatsapp-call',
    trustStrip: [
      'Art tile tested first',
      'Grout sealing available',
      'Same-day appointments',
      '7-day re-treat guarantee',
    ],
    introBadge: 'Pasadena tile and grout cleaning',
    introHeading: 'Tile and Grout Cleaning in Pasadena',
    intro:
      'Pasadena has some of the most interesting tile in Southern California. Craftsman homes in Bungalow Heaven and Madison Heights often still have Arts and Crafts fireplace surrounds, including Batchelder tile made right here in Pasadena, alongside white hexagon bathroom floors and quarry tile in old breakfast nooks. Many of these homes have also been remodeled, leaving newer showers with grout haze and soap scum next to tile that’s nearly a hundred years old.',
    introSecondarySegments: [
      { text: 'IQORA’s ' },
      {
        linkText: 'tile and grout cleaning service',
        href: 'https://iqoracleaningservices.com/tile-and-grout-cleaning-services/',
      },
      {
        textAfter:
          ' tests unglazed and art tile before any cleaning, uses minimal moisture and no acids on delicate surfaces, and saves stronger treatments for the grout lines and glazed tile that can take them. Clear or color sealing can be added in the same visit.',
      },
    ],
    ownerNote:
      'Owner Gurbaj Singh has spent 5 years cleaning homes across Southern California, including historic Pasadena houses where original tile is part of the home’s character.',
    priceSummary: '$5 per sq ft',
    imageAlt:
      'Craftsman bathroom hexagon tile and grout cleaning in a Pasadena home by IQORA Cleaning Services',
    benefitsHeading: 'What’s Included in Every Pasadena Tile and Grout Cleaning',
    benefits: [
      {
        title: 'Art Tile Testing',
        text: 'Matte, unglazed, and Arts and Crafts tile is tested in a hidden spot before any cleaner is used.',
      },
      {
        title: 'Vintage Grout Care',
        text: 'Hex, basketweave, and other small-tile floors are scrubbed joint by joint with narrow brushes.',
      },
      {
        title: 'Soap Scum and Mildew Removal',
        text: 'Showers and tub surrounds get cleaners that break down soap film and surface mildew without harming glaze.',
      },
      {
        title: 'Quarry Tile Degreasing',
        text: 'Porous kitchen quarry tile gets a degreasing pre-treatment for decades of cooking residue.',
      },
      {
        title: 'Rugs on Tile and Hardwood',
        text: 'Breakfast nooks and entries often have a rug over the floor, and',
        linkText: 'area rug cleaning',
        linkHref: 'https://iqoracleaningservices.com/area-rug-cleaning-services/',
        linkSuffix: ' is $60 when it’s done in the same visit as your tile.',
      },
      {
        title: '7-Day Re-Treat Guarantee',
        text: 'If a treated spot reappears within 7 days, we come back to re-treat it free.',
      },
    ],
    processHeading: 'How We Clean Tile and Grout in Pasadena Homes',
    process: [
      {
        title: 'Inspection and Testing',
        text: 'We identify each tile type, check older grout for weak spots, and test delicate tile in a hidden area.',
      },
      {
        title: 'Measuring and Price Confirmation',
        text: 'Each floor, shower, and surround is measured with you, and your total is confirmed before we start.',
      },
      {
        title: 'Gentle Cleaning and Rinsing',
        text: 'Grout is scrubbed and rinsed, while art tile and wood trim nearby stay as dry as possible.',
      },
      {
        title: 'Optional Sealing',
        text: 'Clear or color sealer is applied to dry grout if you choose it, with care tips while it cures.',
      },
    ],
    pricingHeading: 'Tile and Grout Cleaning Prices in Pasadena',
    pricingIntro:
      'Two 40 sq ft bathroom floors with showers come to $850, since tile is $5 per sq ft and each shower is $225. Those numbers come from our ',
    pricingLinkText: 'full price list for tile, carpet, and upholstery cleaning',
    pricingLinkHref: 'https://iqoracleaningservices.com/cleaning-services-pricing/',
    pricingOutro:
      ', and we measure with you and confirm your total before any cleaning starts.',
    pricingChecklist: [
      'Measured and confirmed before work starts',
      'No hourly charges',
      'Same-day or next-day appointments',
    ],
    pricingRows: TILE_AND_GROUT_CLEANING_PAGE.pricingRows,
    areasHeading: 'Tile and Grout Cleaning Across Pasadena and Nearby Cities',
    hideCityCards: true,
    hideRelated: true,
    areasParagraphs: [
      [
        {
          text: 'We clean tile and grout throughout Pasadena, including Bungalow Heaven, Madison Heights, Old Pasadena, Playhouse Village, Linda Vista, San Rafael, Hastings Ranch, and Lower Arroyo. Craftsman bungalows, Old Pasadena lofts, and foothill homes all get the same care.',
        },
      ],
      [
        { text: 'Just west, marble entries and travertine floors from later remodels make ' },
        {
          linkText: 'tile and grout cleaning in Glendale',
          href: 'https://iqoracleaningservices.com/tile-and-grout-cleaning-services-in-glendale/',
        },
        { textAfter: ' about pH-neutral, stone-safe cleaning.' },
      ],
      [
        { text: 'Further southwest, Saltillo floors and colorful 1920s bathrooms in Spanish Revival homes shape ' },
        {
          linkText: 'tile and grout cleaning in Los Angeles',
          href: 'https://iqoracleaningservices.com/tile-and-grout-cleaning-services-in-los-angeles/',
        },
        { textAfter: '.' },
      ],
    ],
    faqHeading: 'Pasadena Tile and Grout Cleaning FAQs',
    faqs: [
      {
        q: 'Which Pasadena neighborhoods do you serve for tile and grout cleaning?',
        a: 'We clean tile and grout throughout Pasadena, including Bungalow Heaven, Madison Heights, Old Pasadena, Playhouse Village, Linda Vista, San Rafael, Hastings Ranch, and Lower Arroyo. Send us your address if you’re not sure we cover it.',
      },
      {
        q: 'Can you clean Batchelder or Arts and Crafts fireplace tile?',
        a: 'Carefully, yes. Arts and Crafts tile, like the Batchelder tile found in many Pasadena homes, is often matte and unglazed, so it absorbs water and stains easily. We test first and use minimal moisture and soft brushes, with no acids, to protect the surface.',
      },
      {
        q: 'Can you clean unglazed quarry tile?',
        a: 'Yes. Quarry tile is tough but porous, so it soaks up grease and dirt, especially in older kitchens and breakfast nooks. We use a degreasing pre-treatment and scrub both the tile and grout, then rinse. Sealing afterward helps it resist new stains.',
      },
      {
        q: 'Can you clean white hexagon or basketweave bathroom tile?',
        a: 'Yes. Classic white hex and basketweave floors have small tiles and lots of grout, so they show dirt quickly. We scrub every joint with narrow brushes and rinse thoroughly. If grout is permanently stained, color sealing can make it look even again.',
      },
      {
        q: 'How much does it cost to clean two bathrooms with showers?',
        a: 'Tile cleaning is $5 per sq ft, and each shower is $225. Two 40 sq ft bathroom floors come to $400, and two showers add $450, for a total of $850. We measure each area with you and confirm your exact total before any cleaning starts.',
      },
      {
        q: 'Can you remove soap scum from shower tile?',
        a: 'Yes. Soap scum is a film of soap, body oils, and minerals that dulls tile and darkens grout. We use a cleaner that breaks it down without harming glazed tile or grout, then scrub and rinse. A squeegee after each shower helps slow it from coming back.',
      },
      {
        q: 'Can you remove mildew from shower grout?',
        a: 'Usually, yes. Mildew grows in damp grout and shows up as black or gray spots. Cleaning removes surface mildew, though stains that have grown deep into old grout may lighten rather than fully disappear. Sealing and good ventilation help prevent regrowth.',
      },
      {
        q: 'Can you remove grout haze left after a remodel?',
        a: 'Often, yes. Grout haze is a thin cement film that installers sometimes leave on new tile, making it look cloudy. It’s best treated a few weeks after installation, once the grout has cured. We test a small area first to make sure the tile surface stays safe.',
      },
      {
        q: 'Can you clean the tile around my bathtub?',
        a: 'Yes. Tile around a tub or a tub-and-shower combination collects soap scum and mildew like any shower. A tub-shower surround is priced as a shower at $225, and tiled floors around it are $5 per sq ft. We’ll confirm the total with you before starting.',
      },
      {
        q: 'Can you clean decorative tile on stair risers?',
        a: 'Yes. Decorative tile on stair risers gets scuffed by shoes and collects dust in the grout. We clean each riser by hand with soft brushes and products suited to the glaze, keeping water off the wood or concrete treads beside them.',
      },
    ],
    ctaTitle: 'Book Tile and Grout Cleaning in Pasadena Today',
    ctaIntro:
      'Send us a photo of your tile, from the fireplace to the shower, and a rough size of each area, and we’ll confirm your exact price before any work begins.',
    ctaHideLink: true,
    ctaActionsMode: 'whatsapp-call',
    ctaTrustBadges: [
      'Art tile tested first',
      'No travel fees',
      '7-day re-treat guarantee',
    ],
  },
  'santa-clarita': {
    title: 'Tile and Grout Cleaning in Santa Clarita | IQORA Cleaning',
    description:
      'Tile and grout cleaning in Santa Clarita from $5 per sq ft, for newer home floors, hard water showers, and builder-grade grout. Clear and color sealing too.',
    heroBadge: 'Newer homes, valley water',
    breadcrumbServiceLabel: 'Tile and Grout Cleaning',
    heroCtaMode: 'whatsapp-call',
    trustStrip: [
      'Whole-floor visits',
      'Clear and color sealing',
      'No travel fees',
      '7-day re-treat guarantee',
    ],
    introBadge: 'Santa Clarita tile and grout cleaning',
    introHeading: 'Tile and Grout Cleaning Services in Santa Clarita',
    intro:
      'Many Santa Clarita homes have tile running through most of the ground floor. Newer houses in Valencia, Saugus, and Canyon Country were often built with porcelain throughout the downstairs and builder-grade grout that was never sealed, so it starts darkening within a few years. Valley water leaves mineral buildup on shower tile and glass, and daily mopping with too much cleaner can leave porcelain looking cloudy rather than clean.',
    introSecondarySegments: [
      { text: 'IQORA’s ' },
      {
        linkText: 'tile and grout cleaning',
        href: 'https://iqoracleaningservices.com/tile-and-grout-cleaning-services/',
      },
      {
        textAfter:
          ' removes the film, minerals, and grime that build up on porcelain and in unsealed grout, then rinses thoroughly so the floor dries clear. Adding clear or color sealing in the same visit protects builder-grade grout, and Santa Clarita homes never pay travel fees.',
      },
    ],
    ownerNote:
      'Owner Gurbaj Singh has spent 5 years cleaning homes across Southern California, including newer Santa Clarita homes where the whole downstairs is tiled.',
    priceSummary: '$5 per sq ft',
    imageAlt:
      'Porcelain floor tile and grout cleaning in a Santa Clarita home by IQORA Cleaning Services',
    benefitsHeading: 'What’s Included in Every Santa Clarita Tile and Grout Cleaning',
    benefits: [
      {
        title: 'Porcelain Film Removal',
        text: 'Cloudy residue from floor cleaners is lifted and rinsed away so porcelain dries clear again.',
      },
      {
        title: 'Hard Water Treatment',
        text: 'Mineral deposits on shower tile get a descaling treatment matched to the tile.',
      },
      {
        title: 'Builder-Grade Grout Cleaning',
        text: 'Unsealed grout is scrubbed deep to remove the dirt it’s been absorbing since the home was built.',
      },
      {
        title: 'Pet Bowl Areas',
        text: 'Grout around food and water bowls is pre-treated for spills, drool, and odor.',
      },
      {
        title: 'Rugs on Tile Floors',
        text: 'Large tiled living areas usually have a rug or two on them, and',
        linkText: 'area rug cleaning',
        linkHref: 'https://iqoracleaningservices.com/area-rug-cleaning-services/',
        linkSuffix: ' is $60 when the rug is done in the same visit as your tile.',
      },
      {
        title: '7-Day Re-Treat Guarantee',
        text: 'If a treated spot reappears within 7 days, we come back to re-treat it free.',
      },
    ],
    processHeading: 'How We Clean Tile and Grout in Santa Clarita Homes',
    process: [
      {
        title: 'Walkthrough and Measuring',
        text: 'We measure every tiled room with you, check the grout and sealer, and confirm your total.',
      },
      {
        title: 'Pre-Treatment',
        text: 'Film, minerals, and stains are pre-treated with products matched to porcelain, ceramic, or stone.',
      },
      {
        title: 'Scrubbing and Rinsing',
        text: 'Grout is scrubbed with brushes suited to the tile, then floors are rinsed and extracted.',
      },
      {
        title: 'Sealing and Home Care Tips',
        text: 'Grout can be sealed, and we explain how to mop porcelain at home without leaving a film.',
      },
    ],
    pricingHeading: 'Tile and Grout Cleaning Prices in Santa Clarita',
    pricingIntro:
      'A 500 sq ft tiled downstairs is $2,500, or $2,950 with clear grout sealing, and each shower is $225. Santa Clarita homes pay the same ',
    pricingLinkText: 'tile, carpet, and upholstery cleaning prices',
    pricingLinkHref: 'https://iqoracleaningservices.com/cleaning-services-pricing/',
    pricingOutro: ' as Los Angeles, and your total is confirmed before any cleaning starts.',
    pricingChecklist: [
      'Measured and confirmed before work starts',
      'No travel fees',
      'No hourly charges',
    ],
    pricingRows: TILE_AND_GROUT_CLEANING_PAGE.pricingRows,
    areasHeading: 'Tile and Grout Cleaning Across Santa Clarita and Nearby Cities',
    hideCityCards: true,
    hideRelated: true,
    areasParagraphs: [
      [
        {
          text: 'We clean tile and grout throughout Santa Clarita, including Valencia, Saugus, Newhall, and Canyon Country, along with nearby Stevenson Ranch and Castaic. Single-family homes, townhomes, and condos all get the same service.',
        },
      ],
      [
        { text: 'To the west, travertine and porcelain floors in larger Conejo Valley homes make ' },
        {
          linkText: 'tile and grout cleaning in Thousand Oaks',
          href: 'https://iqoracleaningservices.com/tile-and-grout-cleaning-services-in-thousand-oaks/',
        },
        { textAfter: ' about stone-safe care across big open spaces.' },
      ],
      [
        { text: 'South over the pass, mid-century countertops, mosaic showers, and hard water shape ' },
        {
          linkText: 'tile and grout cleaning in Burbank',
          href: 'https://iqoracleaningservices.com/tile-and-grout-cleaning-services-in-burbank/',
        },
        { textAfter: '.' },
      ],
    ],
    faqHeading: 'Santa Clarita Tile and Grout Cleaning FAQs',
    faqs: [
      {
        q: 'Which Santa Clarita neighborhoods do you serve for tile and grout cleaning?',
        a: 'We clean tile and grout throughout Santa Clarita, including Valencia, Saugus, Newhall, and Canyon Country, plus nearby Stevenson Ranch and Castaic. Send us your address if you’re not sure we cover your neighborhood.',
      },
      {
        q: 'Does a water softener help keep shower tile clean?',
        a: 'It helps. Softened water leaves fewer mineral deposits on tile, grout, and glass, so showers stay cleaner longer and soap rinses away more easily. You’ll still get some soap scum and mildew, so regular cleaning and good ventilation still matter.',
      },
      {
        q: 'Is builder-grade grout sealed in new homes?',
        a: 'Often not, or only lightly. Many new homes are finished without grout sealing, so the grout starts absorbing dirt and spills right away. If your home is a few years old and the grout is darkening, cleaning and sealing together make a big difference.',
      },
      {
        q: 'How much does it cost to clean a whole downstairs tile floor?',
        a: 'Tile cleaning is $5 per sq ft, so 500 sq ft of downstairs tile comes to $2,500. Adding clear grout sealing at $0.90 per sq ft brings it to $2,950. We measure every room with you and confirm your exact total before any cleaning starts.',
      },
      {
        q: 'Why does my porcelain tile look cloudy after mopping?',
        a: 'Cloudiness usually comes from too much floor cleaner or soap that dries on the surface. Each mopping adds another thin layer. A deep cleaning with a thorough rinse removes the film, and using less cleaner at home stops it from building up again.',
      },
      {
        q: 'What should I use to clean porcelain tile at home?',
        a: 'Warm water with a small amount of pH-neutral floor cleaner and a microfiber mop works best. Avoid oil soaps, wax products, and too much cleaner, which leave a film. Rinse or change the mop water often so you’re not spreading dirt around.',
      },
      {
        q: 'Can you clean grout around pet food and water bowls?',
        a: 'Yes. Spilled water, food, and drool soak into the grout around pet bowls, leaving dark, sometimes smelly patches. We pre-treat and scrub those areas, then rinse. A washable mat under the bowls helps keep the grout clean afterward.',
      },
      {
        q: 'Should I clean tile before or after moving into a home?',
        a: 'Before moving in is ideal, since the floors are empty and every tile and grout line is easy to reach. It also gives sealing time to cure before furniture and foot traffic arrive. If you’re already moved in, we’ll work around your furniture.',
      },
      {
        q: 'How soon can I use the shower after cleaning?',
        a: 'Usually the same day, a few hours after cleaning, once the grout has dried. If the shower grout was sealed, wait 24 hours before using it, so water doesn’t interfere with the sealer while it cures. We’ll tell you the exact timing at the end of the visit.',
      },
      {
        q: 'How do you clean grout without scratching the tile?',
        a: 'We match the brush and cleaner to the tile. Glazed ceramic and porcelain can take firm brushes on the grout, while natural stone and glass tile get softer brushes and gentler products. Pre-treating does most of the work, so less scrubbing is needed.',
      },
    ],
    ctaTitle: 'Book Tile and Grout Cleaning in Santa Clarita Today',
    ctaIntro:
      'Tell us which rooms are tiled and roughly how large they are, or send a few photos, and we’ll confirm your exact price before any work begins.',
    ctaHideLink: true,
    ctaActionsMode: 'whatsapp-call',
    ctaTrustBadges: [
      'Same prices as LA',
      'No travel fees',
      '7-day re-treat guarantee',
    ],
  },
  'thousand-oaks': {
    title: 'Tile and Grout Cleaning in Thousand Oaks | IQORA Cleaning',
    description:
      'Tile and grout cleaning in Thousand Oaks from $5 per sq ft, for great rooms, tumbled stone, granite, and polished porcelain. Stone-safe care, no travel fees',
    heroBadge: 'Conejo Valley homes',
    breadcrumbServiceLabel: 'Tile and Grout Cleaning',
    heroCtaMode: 'whatsapp-call',
    trustStrip: [
      'Stone-safe products',
      'No travel fees',
      'Grout sealing available',
      '7-day re-treat guarantee',
    ],
    introBadge: 'Thousand Oaks tile and grout cleaning',
    introHeading: 'Tile and Grout Cleaning in Thousand Oaks',
    intro:
      'Thousand Oaks homes often have a lot of tile, and a lot of variety in it. Open great rooms in North Ranch and Dos Vientos run polished or marble-look porcelain across hundreds of square feet, while kitchens in Lynn Ranch and Wildwood feature tumbled travertine backsplashes and granite tile. Primary bathrooms add jetted tubs with tiled decks, and newer remodels bring herringbone and patterned layouts with grout lines running every direction.',
    introSecondarySegments: [
      { text: 'IQORA’s ' },
      {
        linkText: 'tile and grout cleaning service',
        href: 'https://iqoracleaningservices.com/tile-and-grout-cleaning-services/',
      },
      {
        textAfter:
          ' identifies each surface first, uses stone-safe products on granite and tumbled stone, and rinses polished porcelain thoroughly so it dries clear instead of streaky. Large floors are measured with you up front, and Thousand Oaks homes never pay travel fees.',
      },
    ],
    ownerNote:
      'Owner Gurbaj Singh has spent 5 years cleaning homes across Southern California, including large Conejo Valley homes where tile runs through most of the ground floor.',
    priceSummary: '$5 per sq ft',
    imageAlt:
      'Polished porcelain great room floor cleaning in a Thousand Oaks home by IQORA Cleaning Services',
    benefitsHeading: 'What’s Included in Every Thousand Oaks Tile and Grout Cleaning',
    benefits: [
      {
        title: 'Surface Identification',
        text: 'Granite, tumbled stone, marble-look porcelain, and real marble are identified before any product is chosen.',
      },
      {
        title: 'Tumbled Stone Care',
        text: 'Pitted, rounded stone is cleaned with soft brushes that reach into the texture without scratching.',
      },
      {
        title: 'Streak-Free Polished Floors',
        text: 'Polished porcelain is rinsed and extracted thoroughly so no film dries on the surface.',
      },
      {
        title: 'Patterned Layout Detailing',
        text: 'Herringbone and chevron grout lines are scrubbed at every angle so the pattern looks crisp.',
      },
      {
        title: 'Rugs Across Large Floors',
        text: 'Great rooms usually anchor seating with a large rug, and',
        linkText: 'area rug cleaning',
        linkHref: 'https://iqoracleaningservices.com/area-rug-cleaning-services/',
        linkSuffix:
          ' is $120 for an 8×10 rug, or $60 when it’s added to the same visit as your tile.',
      },
      {
        title: '7-Day Re-Treat Guarantee',
        text: 'If a treated spot reappears within 7 days, we come back to re-treat it free.',
      },
    ],
    processHeading: 'How We Clean Tile and Grout in Thousand Oaks Homes',
    process: [
      {
        title: 'Walkthrough and Measuring',
        text: 'We walk every tiled room with you, identify each surface, and confirm your total before starting.',
      },
      {
        title: 'Surface-Matched Pre-Treatment',
        text: 'Stone gets pH-neutral products, while porcelain and ceramic can take stronger cleaners where needed.',
      },
      {
        title: 'Scrubbing and Extraction',
        text: 'Grout lines are scrubbed and the floor is rinsed and extracted in sections across large rooms.',
      },
      {
        title: 'Optional Sealing',
        text: 'Clear or color sealer is applied to dry grout, with a test patch first if you’re unsure of the look.',
      },
    ],
    pricingHeading: 'Tile and Grout Cleaning Prices in Thousand Oaks',
    pricingIntro:
      'A 400 sq ft great room is $2,000, or $2,360 with clear grout sealing, and a primary shower is $225. These prices follow our ',
    pricingLinkText: 'standard rates for tile, carpet, and upholstery cleaning',
    pricingLinkHref: 'https://iqoracleaningservices.com/cleaning-services-pricing/',
    pricingOutro:
      ', with no travel fees added, and your total is confirmed before any cleaning starts.',
    pricingChecklist: [
      'Measured and confirmed before work starts',
      'No travel fees',
      'No hourly charges',
    ],
    pricingRows: TILE_AND_GROUT_CLEANING_PAGE.pricingRows,
    areasHeading: 'Tile and Grout Cleaning Across Thousand Oaks and Nearby Cities',
    hideCityCards: true,
    hideRelated: true,
    areasParagraphs: [
      [
        {
          text: 'We clean tile and grout throughout Thousand Oaks, including Newbury Park, Dos Vientos, Lynn Ranch, Wildwood, North Ranch, and the Thousand Oaks side of Westlake Village. Large family homes, townhomes, and condos all get the same care.',
        },
      ],
      [
        { text: 'Across the hills to the northeast, newer homes with builder-grade grout and hard valley water make ' },
        {
          linkText: 'tile and grout cleaning in Santa Clarita',
          href: 'https://iqoracleaningservices.com/tile-and-grout-cleaning-services-in-santa-clarita/',
        },
        { textAfter: ' about protecting grout early.' },
      ],
      [
        { text: 'Down the 101, Spanish Revival bathrooms and Saltillo floors shape ' },
        {
          linkText: 'tile and grout cleaning in Los Angeles',
          href: 'https://iqoracleaningservices.com/tile-and-grout-cleaning-services-in-los-angeles/',
        },
        { textAfter: '.' },
      ],
    ],
    faqHeading: 'Thousand Oaks Tile and Grout Cleaning FAQs',
    faqs: [
      {
        q: 'Which Thousand Oaks neighborhoods do you serve for tile and grout cleaning?',
        a: 'We clean tile and grout throughout Thousand Oaks, including Newbury Park, Dos Vientos, Lynn Ranch, Wildwood, North Ranch, and the Thousand Oaks side of Westlake Village. Send us your address if you’re not sure we cover it.',
      },
      {
        q: 'How much does it cost to clean a large great room floor?',
        a: 'Tile cleaning is $5 per sq ft, so a 400 sq ft great room comes to $2,000. Adding clear grout sealing at $0.90 per sq ft brings it to $2,360. We measure the space with you and confirm your exact total before any cleaning begins.',
      },
      {
        q: 'Can you clean tumbled marble or tumbled travertine?',
        a: 'Yes. Tumbled stone has a rough, pitted surface and rounded edges that trap dirt and grease, especially on backsplashes and floors. We use stone-safe products and soft brushes that reach into the texture, then rinse so nothing is left in the pits.',
      },
      {
        q: 'Can you clean granite tile?',
        a: 'Yes. Granite tile is harder and less porous than marble, but it can still stain and dull with acidic or harsh cleaners. We use pH-neutral, stone-safe products, scrub the grout lines between the tiles, and rinse so no residue clouds the polish.',
      },
      {
        q: 'Can you clean marble-look porcelain tile?',
        a: 'Yes. Marble-look porcelain gives the look of stone without its sensitivity, so it handles stronger cleaners than real marble. We still check that it’s porcelain before choosing products, since real marble and porcelain can look alike.',
      },
      {
        q: 'Can you clean polished porcelain without leaving streaks?',
        a: 'Yes. Polished porcelain shows every streak and film, often from too much floor cleaner. We clean and rinse thoroughly with extraction, so no residue is left to dry on the surface, and the floor looks clear rather than hazy or streaky.',
      },
      {
        q: 'Will clear sealing make my grout look darker or wet?',
        a: 'Usually not. Most clear grout sealers dry close to the grout’s natural color, though some grout may look slightly richer. We test a small area first if you’re concerned, so you can see the result before we seal the whole floor.',
      },
      {
        q: 'Can you clean the tile deck around a jetted tub?',
        a: 'Yes. Tile decks and surrounds on jetted tubs collect soap scum, hard water, and mildew in the grout. We clean the tile and grout around the tub like a shower. Cleaning the jets and plumbing inside the tub isn’t part of tile and grout cleaning.',
      },
      {
        q: 'Can I schedule regular tile and grout cleaning?',
        a: 'Yes. Many homeowners book tile and grout cleaning once a year, or more often for busy kitchens and showers. Regular visits keep grout from darkening deeply, which makes each cleaning easier. Just message us when you’d like to set up a schedule.',
      },
      {
        q: 'Can you clean herringbone or patterned tile layouts?',
        a: 'Yes. Herringbone, chevron, and other patterned layouts have grout lines running in many directions, so dirt collects at every angle. We scrub each line by hand where needed, so the pattern looks crisp and even rather than patchy.',
      },
    ],
    ctaTitle: 'Book Tile and Grout Cleaning in Thousand Oaks Today',
    ctaIntro:
      'Tell us which rooms are tiled and roughly how large they are, or send a few photos, and we’ll confirm your exact price before any work begins.',
    ctaHideLink: true,
    ctaActionsMode: 'whatsapp-call',
    ctaTrustBadges: [
      'Stone-safe products',
      'No travel fees',
      '7-day re-treat guarantee',
    ],
  },
};

export const SERVICES = [
  {
    id: 'carpet-cleaning',
    name: 'Carpet Cleaning',
    shortName: 'Carpet',
    icon: Layers,
    image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=1200&auto=format&fit=crop',
    badge: 'Most Popular Service',
    tagline: 'Deep-steam carpet cleaning that lifts years of dirt in one visit',
    intro: 'IQORA brings professional hot-water-extraction carpet cleaning to {city} homes and businesses. Our truck-mounted equipment rinses embedded dirt, dust mites, and allergens all the way to the backing — something store-rented machines simply can’t do — while our eco-certified solutions are safe for kids and pets.',
    introSecondary: 'Whether it’s a high-traffic hallway in a {city} family home or a full office refresh, most carpets are dry and back in service within 4–6 hours.',
    chips: ['Eco-certified products', '4–6 hr dry time', 'Certified technicians', '100% satisfaction guarantee'],
    benefits: [
      { title: 'Deep to the backing', text: 'Truck-mounted hot-water extraction flushes out dirt, allergens, and bacteria that vacuuming leaves behind.' },
      { title: 'Pet stain & odor removal', text: 'Enzyme treatments break down urine, dander, and odors at the molecular level — not just a cover-up.' },
      { title: 'Kid & pet safe', text: 'Green Seal–certified, fragrance-free solutions that leave no sticky residue or harsh fumes.' },
      { title: 'Fast-drying process', text: 'Powerful extraction and air movers mean most carpets dry in 4–6 hours, not 1–2 days.' },
      { title: 'Stain protection included', text: 'Optional carpet protector application keeps spills beading on the surface instead of soaking in.' },
      { title: 'Satisfaction guarantee', text: 'If a spot returns within 7 days, we come back and re-treat it at no charge.' },
    ],
    process: [
      { title: 'Inspection & pre-treatment', text: 'We identify fibers, map stains, and pre-spray traffic areas with an eco-certified solution.' },
      { title: 'Agitation & spot treatment', text: 'A soft-bristle brush works the pre-spray into the pile while tough spots get targeted enzyme treatment.' },
      { title: 'Hot-water extraction', text: 'Truck-mounted equipment rinses at 200°F+ and extracts up to 95% of the moisture along with the dirt.' },
      { title: 'Grooming & rapid dry', text: 'We groom the pile for a uniform finish and set up air movers so carpets dry in hours.' },
    ],
    priceSummary: 'From $89 per room',
    pricingRows: [
      { item: 'Per room (up to 150 sq ft)', price: '$89 – $139' },
      { item: 'Living room / large room', price: '$99 – $149' },
      { item: 'Hallway', price: '$25 – $40' },
      { item: 'Stairs', price: '$5 – $8 per step' },
      { item: 'Pet urine enzyme treatment', price: '$36 per room' },
      { item: 'Carpet protector', price: '$27 per room' },
    ],
    faqs: [
      { q: 'How long will my carpets take to dry?', a: 'Most carpets dry in 4–6 hours with good airflow. We set up air movers after every job, and you can walk on the carpet in clean socks immediately.' },
      { q: 'How often should carpets be professionally cleaned?', a: 'Most {city} households benefit from cleaning every 6–12 months. Homes with pets, kids, or allergy sufferers should aim for every 6 months.' },
      { q: 'Can you remove old pet stains and odors?', a: 'In most cases, yes. Our enzyme treatments break down urine crystals that cause odor. Severe saturation may need pad-level treatment, which we assess during inspection.' },
      { q: 'Are your cleaning products safe for children and pets?', a: 'Yes. We use Green Seal–certified, fragrance-free solutions that rinse out completely, leaving no residue behind.' },
      { q: 'Do you move furniture?', a: 'We move light furniture like chairs and coffee tables at no charge. Larger pieces (sofas, beds, dressers) are cleaned around at your preference.' },
    ],
  },
  {
    id: 'upholstery-cleaning',
    name: 'Upholstery Cleaning',
    shortName: 'Upholstery',
    icon: Sofa,
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=1200&auto=format&fit=crop',
    badge: 'Fabric-Safe Deep Clean',
    tagline: 'Gentle, fabric-safe deep cleaning for sofas, sectionals, and chairs',
    intro: 'Your sofa absorbs more daily life than any other furnishing — skin oils, spills, pet dander, and dust. IQORA’s upholstery cleaning in {city} starts with a fiber identification test, then matches the right method to your fabric: hot-water extraction for durable weaves, low-moisture cleaning for delicate or natural fibers.',
    introSecondary: 'The result is furniture that looks, feels, and smells noticeably fresher — without the risk of shrinkage, browning, or water marks that DIY machines often cause.',
    chips: ['Fiber-ID tested', 'Low-moisture options', 'Dust-mite removal', 'Same-week appointments'],
    benefits: [
      { title: 'Fiber-safe methods', text: 'Every job starts with a fiber test so delicate silks, velvets, and natural weaves get the right treatment.' },
      { title: 'Dust mite & allergen removal', text: 'Deep extraction removes the allergens that live in cushions — a huge relief for asthma and allergy sufferers.' },
      { title: 'Body oil & soil release', text: 'Headrests and armrests collect oils that attract dirt; our pre-treatment dissolves them completely.' },
      { title: 'Deodorizing included', text: 'Every cleaning includes an enzyme deodorizer that neutralizes odors rather than masking them.' },
      { title: 'Protective finish option', text: 'Fabric protector helps future spills bead up so you can blot them away before they stain.' },
      { title: 'Fast dry, no water marks', text: 'Controlled moisture and professional extraction prevent the ring marks home machines leave behind.' },
    ],
    process: [
      { title: 'Fiber ID & colorfast test', text: 'We test an inconspicuous spot to confirm the safest cleaning method for your fabric.' },
      { title: 'Dry soil removal', text: 'HEPA vacuuming and compressed-air dusting pull dry soil out of seams, crevices, and cushions.' },
      { title: 'Pre-treatment & agitation', text: 'A fabric-specific solution is worked into the weave to suspend oils and soils.' },
      { title: 'Rinse extraction & groom', text: 'Soil is rinsed and extracted, then the fabric is groomed and speed-dried.' },
    ],
    priceSummary: 'Sofas from $119',
    pricingRows: [
      { item: 'Sofa (3-seat)', price: '$119 – $179' },
      { item: 'Loveseat', price: '$149' },
      { item: 'Armchair / recliner', price: '$59 – $89' },
      { item: 'Dining chair (set of 4)', price: '$60 – $100' },
      { item: 'Ottoman', price: '$35 – $55' },
      { item: 'Fabric protector (optional)', price: '$25 – $45 per piece' },
    ],
    faqs: [
      { q: 'How long does upholstery take to dry?', a: 'Most fabrics are dry in 2–6 hours depending on fiber type and airflow. Delicate fabrics cleaned with low-moisture methods often dry in under 2 hours.' },
      { q: 'Can you clean “W” and “S” code fabrics?', a: 'Yes. Water-safe (W) fabrics get extraction cleaning, while dry-clean-only (S) fabrics get a low-moisture solvent-based method. We verify the code before starting.' },
      { q: 'Will cleaning shrink my cushion covers?', a: 'No. We clean upholstery in place with controlled moisture. We never remove and machine-wash covers, which is what causes shrinkage.' },
      { q: 'Can you get out old stains?', a: 'We remove most food, grease, and soil stains. Set dyes, bleach damage, and pet urine that has permanently altered fibers may be beyond cleaning — we’ll tell you honestly before treating.' },
      { q: 'How often should upholstery be cleaned?', a: 'Every 12–18 months for most households; every 6–12 months if you have pets, young children, or allergies.' },
    ],
  },
  {
    id: 'tile-and-grout-cleaning',
    name: 'Tile & Grout Cleaning',
    shortName: 'Tile & Grout',
    icon: LayoutGrid,
    image: 'https://images.unsplash.com/photo-1584622781564-1d987f7333c1?q=80&w=1200&auto=format&fit=crop',
    badge: 'Restore, Don’t Replace',
    tagline: 'Pressure-clean tile and grout that looks new again',
    intro: 'Dirty, discolored grout makes otherwise beautiful floors look tired — and mopping only pushes soil deeper into the pores. IQORA’s professional tile and grout cleaning in {city} uses high-pressure, heated rinsing with simultaneous vacuum recovery, blasting buildup out of grout lines that scrubbing can’t touch.',
    introSecondary: 'Finish with a penetrating grout sealer and your floors will stay bright and resist staining for years instead of months.',
    chips: ['High-pressure rinse', 'Grout sealing available', 'Showers & floors', 'Color seal options'],
    benefits: [
      { title: 'Restores grout color', text: 'Heated pressure cleaning removes the embedded grime that makes grout look brown or black.' },
      { title: 'Kills mold & mildew', text: 'Shower and bathroom tile gets an antimicrobial treatment that halts mold at the root.' },
      { title: 'Seals out future stains', text: 'Penetrating sealers block liquids and oils from soaking into porous grout after we clean.' },
      { title: 'Color seal option', text: 'Want a new look? Color sealing can recolor grout lines in the shade of your choice.' },
      { title: 'All tile types', text: 'Ceramic, porcelain, natural stone, travertine, and Saltillo — each cleaned with the right method.' },
      { title: 'No more mopping residue', text: 'We extract all water and soil, so floors are truly clean — not redistributed.' },
    ],
    process: [
      { title: 'Tile & grout inspection', text: 'We identify your tile type and check grout condition, prior sealers, and damage.' },
      { title: 'Alkaline pre-treatment', text: 'A heated alkaline solution loosens grease, soap scum, and embedded soil from grout lines.' },
      { title: 'Pressure rinse & extraction', text: 'Up to 1,200 PSI heated rinsing inside a contained dome, vacuumed up instantly — no flooding.' },
      { title: 'Seal & final inspection', text: 'Grout is sealed (standard or color) and we walk the floor with you before wrapping up.' },
    ],
    priceSummary: '$5 per sq ft',
    pricingRows: [
      { item: 'Floor tile & grout cleaning', price: '$5 per sq ft' },
      { item: 'Grout sealing (clear)', price: '$0.90 per sq ft' },
      { item: 'Grout color sealing', price: '$1.55 per sq ft' },
      { item: 'Shower tile & grout', price: '$225 per shower' },
      { item: 'Natural stone / travertine', price: '$5 per sq ft' },
      { item: 'Minimum service call', price: '$149' },
    ],
    faqs: [
      { q: 'How long do tile floors take to dry?', a: 'Floors are dry to walk on in 1–2 hours. Sealer needs 24 hours to fully cure, during which you should keep the floor dry.' },
      { q: 'Will pressure cleaning damage my grout?', a: 'No — pressure is contained and adjusted to your tile type. Actually, sanded grout benefits from the deep clean; we flag any pre-existing cracks before starting.' },
      { q: 'Can you make discolored grout look new?', a: 'Deep cleaning removes most discoloration. For permanently stained grout, color sealing restores a uniform look in any shade you choose.' },
      { q: 'How often should grout be resealed?', a: 'High-traffic floors and showers should be resealed every 1–2 years. We’ll tell you when yours is due.' },
      { q: 'Do you clean shower glass too?', a: 'Yes — hard-water spot removal on shower glass can be added to any shower tile service.' },
    ],
  },
];

export const SPECIALTY_SERVICES = [
  {
    id: 'area-rug-cleaning',
    name: 'Area Rug Cleaning',
    icon: Frame,
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1200&auto=format&fit=crop',
    title: 'Area Rug Cleaning Services in Los Angeles & SoCal | IQORA',
    description: 'Area rug cleaning from $100 across Los Angeles, Orange County, and the Inland Empire. Wool, silk, and synthetic rugs cleaned in your home, $60 as an add-on.',
    badge: 'Specialty service',
    tagline: 'Professional area rug cleaning across Los Angeles and Southern California',
    introBadge: 'Wool, silk & synthetic rugs',
    introHeading: 'Professional Area Rug Cleaning Services Across Southern California',
    intro: 'IQORA cleans area rugs in homes across Los Angeles, Orange County, the Inland Empire, and Thousand Oaks, from everyday synthetic rugs in family rooms to wool and Persian rugs over hardwood floors. Rugs trap far more dirt than they show, because grit sinks into the pile and works down to the base, wearing the fibers every time someone walks across it. A deep cleaning lifts that grit out, brightens the colors, and helps the rug last for years longer.',
    introSecondary: 'Every rug is cleaned right in your home, so there’s no pickup or waiting days for it to come back. Before cleaning, we check the fiber and test the dyes, because wool, silk, and plant-fiber rugs each need a different approach. A 5×8 rug is $100, an 8×10 is $120, and any rug added to carpet or couch cleaning is just $60, with the same price in all 20 cities we serve.',
    ownerNote: 'Owner Gurbaj Singh has spent 5 years cleaning rugs in Southern California homes, from kids’ playroom rugs to hand-knotted wool rugs passed down through families.',
    imageAlt: 'Area rug cleaning on a wool rug in a Southern California living room by IQORA Cleaning Services',
    chips: ['Cleaned in your home', 'Dye-tested first', 'Same-day appointments', '7-day re-treat guarantee'],
    benefitsBadge: 'What you get',
    benefitsHeading: 'What’s Included in Every Area Rug Cleaning',
    benefits: [
      { title: 'Fiber Check and Dye Test', text: 'We identify the rug’s fiber and test a hidden area for color bleed, so the cleaning method never puts its colors at risk.' },
      { title: 'Dry Soil Removal', text: 'Rugs are vacuumed thoroughly first to pull out the loose grit and sand that sinks deep into the pile and wears the fibers.' },
      { title: 'Fiber-Matched Cleaning', text: 'Synthetic rugs, wool, and silk each get their own products and moisture level, matched to what the fibers can safely handle.' },
      { title: 'Pet Urine Treatment', text: 'Urine spots get an enzyme treatment that breaks down the source of the odor before the rug is cleaned.' },
      { title: 'Hand-Cleaned Fringe', text: 'Fringe is cleaned and groomed by hand rather than with the main tool, so delicate threads aren’t pulled or tangled.' },
      { title: '7-Day Re-Treat Guarantee', text: 'If a treated spot reappears within 7 days, we come back to re-treat it free.' },
    ],
    processBadge: 'Our process',
    processHeading: 'How We Clean Area Rugs in 4 Steps',
    process: [
      { title: 'Inspection and Dye Testing', text: 'We check the fiber, construction, and condition of the rug, test the dyes in a hidden spot, and note stains, pet areas, and any worn or fragile sections.' },
      { title: 'Dry Soil Removal and Pre-Treatment', text: 'We vacuum out the loose grit, then pre-treat stains and traffic areas with products matched to the rug’s fiber.' },
      { title: 'Fiber-Safe Cleaning', text: 'The rug is cleaned and extracted with the right temperature and moisture for its fiber, while the floor underneath stays protected.' },
      { title: 'Fringe Care and Grooming', text: 'We clean the fringe by hand and groom the pile so it dries evenly, then explain when the rug can be walked on and furniture replaced.' },
    ],
    priceSummary: '$100 per rug',
    pricingBadge: 'Transparent pricing',
    pricingHeading: 'Area Rug Cleaning Prices',
    pricingIntro: 'Most rugs have a flat price by size, and the price drops to $60 when the rug is added to a carpet or couch cleaning in the same visit. Larger rugs and runners are priced by size when you book, and every total is confirmed before work begins. All other services are on the complete',
    pricingLinkText: 'IQORA cleaning price list',
    pricingLinkHref: '/cleaning-services-pricing/',
    pricingOutro: '.',
    pricingChecklist: [
      'Price confirmed before work starts',
      'No hidden fees or travel fees',
      'Same price in all 20 cities',
    ],
    pricingRows: [
      { item: 'Medium rug (5×8 ft)', price: '$100' },
      { item: 'Large rug (8×10 ft)', price: '$120' },
      { item: 'Any rug added to carpet or couch cleaning', price: '$60' },
      { item: 'Silk & fine rugs', price: '$5.85 per sq ft' },
      { item: 'Rugs larger than 8×10 and runners', price: 'Priced by size' },
      { item: 'Area rug protection (optional)', price: '$1.80 per sq ft' },
    ],
    areasBadge: 'Service areas',
    areasHeading: 'Area Rug Cleaning in All 20 Cities We Serve',
    areasDescription: 'Area rug cleaning is available in Los Angeles, Burbank, Glendale, Pasadena, West Hollywood, Beverly Hills, Santa Monica, Culver City, Torrance, Long Beach, Santa Clarita, Pomona, Thousand Oaks, Anaheim, Santa Ana, Irvine, Huntington Beach, Riverside, San Bernardino, and Ontario, all at the same prices with no travel fees. You can find local details for each city in our',
    areasLinkText: 'Southern California service areas',
    areasLinkHref: '/areas-we-serve/',
    areasOutro: '.',
    showCityCards: false,
    relatedHeading: 'Pair Rug Cleaning With Other Services',
    relatedSegments: [
      { text: 'Adding a rug to another service is where the biggest savings are, since any rug drops to $60. Homes with wall-to-wall carpet in the bedrooms often add their living room rug to ' },
      { linkText: 'carpet cleaning', href: '/carpet-cleaning', textAfter: ', and rugs that sit on tile floors pair naturally with ' },
      { linkText: 'tile and grout cleaning', href: '/tile-and-grout-cleaning', textAfter: ', since the grime under a rug often settles into the grout too. For a light-colored or brand-new rug, ' },
      { linkText: 'Scotchgard protection', href: '/scotchgard-protection-services', textAfter: ' helps the fibers resist spills long enough to blot them up.' },
    ],
    faqBadge: 'Common questions',
    faqHeading: 'Area Rug Cleaning FAQs',
    faqIntro: 'These answers cover the rug questions we hear most. Booking, payment, and scheduling questions are answered in our full',
    faqLinkText: 'IQORA cleaning FAQ',
    faqLinkHref: '/faq/',
    faqOutro: '.',
    faqs: [
      { q: 'Do you clean rugs at my home or take them away?', a: 'We clean area rugs right in your home, so there’s no pickup, no waiting days for a facility, and no rug leaving your house. We protect the floor underneath during cleaning, and the rug dries in place, usually in about 6 to 12 hours with good airflow.' },
      { q: 'Can you clean wool rugs?', a: 'Yes. Wool is durable but sensitive to heat and harsh cleaners, which can cause shrinking, fading, or a rough feel. We clean wool rugs with lower temperatures and wool-safe, pH-balanced products, then groom the pile so it dries soft and even.' },
      { q: 'Can you clean silk rugs?', a: 'Yes, with extra care. Silk and fine rugs are cleaned with low moisture and gentle, silk-safe products, since silk fibers weaken and lose their sheen when over-wet. Silk and fine rug cleaning is $5.85 per square foot, confirmed before we start.' },
      { q: 'Will my rug’s colors bleed during cleaning?', a: 'Some handmade and vintage rugs use dyes that can run when wet. Before cleaning, we test a small, hidden area for color bleed. If the dyes aren’t stable, we’ll tell you and adjust the method or advise against wet cleaning rather than risk damage to the rug.' },
      { q: 'Do you clean Persian and oriental rugs?', a: 'Yes. Hand-knotted Persian and oriental rugs are usually wool, sometimes with silk accents, and many use natural dyes. We test the dyes, clean with wool-safe products and controlled moisture, and treat the fringe gently so the rug keeps its color and shape.' },
      { q: 'Can you remove pet urine from an area rug?', a: 'Yes. Pet urine areas get an enzyme treatment that breaks down the uric acid causing the smell, followed by thorough cleaning. Fresh accidents usually come out fully. Urine that soaked through a thick wool rug for a long time may fade without fully disappearing.' },
      { q: 'How much does it cost to clean a rug larger than 8x10?', a: 'A medium 5x8 rug is $100 and a large 8x10 rug is $120. Rugs larger than 8x10, and long hallway runners, are priced by size when you book, and we confirm the exact price before we start. Any rug added to carpet or couch cleaning is just $60.' },
      { q: 'How long does an area rug take to dry?', a: 'Most area rugs dry in about 6 to 12 hours, depending on the fiber, thickness, and airflow. Thick wool and shag rugs take longer than thin synthetic ones. Running fans or AC speeds drying, and we’ll advise when the rug can be walked on and furniture replaced.' },
      { q: 'Can you clean jute, sisal, or seagrass rugs?', a: 'Jute, sisal, and seagrass are plant fibers that can brown or shrink if they get too wet, so they need a very low-moisture approach. We’ll check the fiber before starting and tell you honestly what cleaning can achieve on these rugs and what risks it carries.' },
      { q: 'Can you clean rug fringe?', a: 'Yes. Fringe collects dirt quickly and is easy to damage, so we clean it by hand rather than with the main extraction tool, and groom it straight afterward. Fringe that is already brown, frayed, or missing threads may brighten but can’t be fully restored.' },
    ],
    ctaTitle: 'Book Your Area Rug Cleaning Today',
    ctaIntro: 'Tell us the size and type of your rug, or send a photo, and we’ll confirm your exact price before any work begins. You can also reach us directly through',
    ctaLinkText: 'IQORA’s phone, WhatsApp, and email contact options',
    ctaLinkHref: '/contact-us/',
    ctaOutro: '.',
    ctaButton: 'Get My Free Quote',
    ctaTrustBadges: [
      'Same-day appointments',
      'No travel fees',
      '7-day re-treat guarantee',
    ],
  },
  {
    id: 'mattress-cleaning',
    name: 'Mattress Cleaning',
    icon: BedDouble,
    image: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?q=80&w=1200&auto=format&fit=crop',
    title: 'Mattress Cleaning Services in Los Angeles & SoCal | IQORA',
    description: 'In-home mattress cleaning from $89 across Los Angeles, Orange County, and the Inland Empire. Removes dust mites, sweat, and stains, with same-day appointments.',
    badge: 'Specialty service',
    tagline: 'In-home mattress cleaning across Los Angeles and Southern California',
    introBadge: 'Allergy relief at home',
    introHeading: 'In-Home Mattress Cleaning Services Across Southern California',
    intro: 'The average adult spends around a third of their life in bed, and a mattress quietly absorbs a lot of it: sweat, body oils, dead skin, and the dust mites that feed on that skin. None of it comes off when you change the sheets. Over a few years, it shows up as yellow patches, a stale smell, and for many people, stuffy mornings and allergy symptoms that seem to get worse at night.',
    introSecondary: 'IQORA cleans mattresses right in your bedroom across Los Angeles, Orange County, the Inland Empire, and Thousand Oaks, so there’s nothing to haul anywhere. We use a low-moisture method made for mattresses, which pulls out embedded buildup without soaking the foam, so most mattresses are dry enough to sleep on the same evening. Prices start at $89 for a single and $99 for a queen, with the same rates in all 20 cities we serve.',
    ownerNote: 'Owner Gurbaj Singh has spent 5 years cleaning mattresses in Southern California homes, often for families dealing with allergies, toddlers moving out of diapers, and pets that sleep on the bed.',
    imageAlt: 'In-home mattress cleaning in a Southern California bedroom by IQORA Cleaning Services',
    chips: ['Cleaned in your bedroom', 'Sleep on it the same night', 'Same-day appointments', '7-day re-treat guarantee'],
    benefitsBadge: 'What you get',
    benefitsHeading: 'What’s Included in Every Mattress Cleaning',
    benefits: [
      { title: 'Deep Vacuuming of the Surface and Seams', text: 'We vacuum the sleeping surface, sides, and seams, where dust, dead skin, and dust mite debris collect in the highest amounts.' },
      { title: 'Stain Pre-Treatment', text: 'Sweat stains, yellow patches, and spills are pre-treated so the body oils and residue break down before cleaning.' },
      { title: 'Enzyme Treatment for Urine', text: 'Urine accidents from kids or pets get an enzyme treatment that breaks down the uric acid behind the lingering smell.' },
      { title: 'Low-Moisture Cleaning', text: 'A method made for mattresses cleans the surface and cover without soaking the foam, which keeps drying time short.' },
      { title: 'Safe for Memory Foam and Latex', text: 'Foam and latex mattresses absorb water quickly, so we control the moisture to protect them from slow drying and odor.' },
      { title: '7-Day Re-Treat Guarantee', text: 'If a treated stain reappears within 7 days as the mattress dries, we come back to re-treat it free.' },
    ],
    processBadge: 'Our process',
    processHeading: 'How We Clean Your Mattress in 4 Steps',
    process: [
      { title: 'Inspection', text: 'We check the mattress type, note stains and urine areas, and look for signs of damage or bed bugs, so we know the right approach before anything gets wet.' },
      { title: 'Dry Vacuuming', text: 'We vacuum the top, sides, and seams to remove dust, dead skin, and mite debris first, since cleaning works far better once the loose buildup is gone.' },
      { title: 'Pre-Treatment and Low-Moisture Cleaning', text: 'Stains and urine areas are pre-treated, then the mattress is cleaned and extracted with controlled moisture to lift the sweat, oils, and residue out of the fabric.' },
      { title: 'Drying Guidance', text: 'We leave the mattress uncovered to dry and explain how to speed it up with airflow, so you can make the bed and sleep on it the same night.' },
    ],
    resultsBadge: 'Honest results',
    resultsHeading: 'What Mattress Cleaning Can and Can’t Fix',
    resultsParagraphs: [
      'A professional cleaning makes a real difference to how a mattress looks, smells, and feels, and to the allergens you breathe at night. It removes most of the dust mites, mite droppings, and dead skin built up inside the fabric, lightens sweat and yellow stains, and breaks down the odor from fresh urine accidents.',
      'There are limits, and we’d rather explain them upfront. Cleaning won’t fix sagging, broken springs, or foam that has worn out, because those are structural problems rather than dirt. Urine that has soaked deep into the foam over months may leave a faint mark even after treatment. Very old yellowing can fade without disappearing. And if a mattress has bed bugs, it needs a licensed pest control company first, because cleaning alone won’t clear an infestation. When we see any of these, we’ll tell you before you pay for a cleaning.',
    ],
    priceSummary: '$89 per mattress',
    pricingBadge: 'Transparent pricing',
    pricingHeading: 'Mattress Cleaning Prices',
    pricingIntro: 'Mattresses are priced by size, with the same flat rate whether the mattress is spring, memory foam, latex, or hybrid. Every total is confirmed before work begins, and the same prices apply in all 20 cities we serve. Rates for carpet, upholstery, and every other service are on the complete',
    pricingLinkText: 'IQORA cleaning price list',
    pricingLinkHref: '/cleaning-services-pricing/',
    pricingOutro: '.',
    pricingChecklist: [
      'Price confirmed before work starts',
      'No hidden fees or travel fees',
      'Same price for every mattress type',
    ],
    pricingRows: [
      { item: 'Single / Twin', price: '$89' },
      { item: 'Full', price: '$95' },
      { item: 'Queen', price: '$99' },
      { item: 'King', price: '$119' },
      { item: 'California King', price: '$119' },
    ],
    areasBadge: 'Service areas',
    areasHeading: 'Mattress Cleaning in All 20 Cities We Serve',
    areasDescription: 'In-home mattress cleaning is available in Los Angeles, Burbank, Glendale, Pasadena, West Hollywood, Beverly Hills, Santa Monica, Culver City, Torrance, Long Beach, Santa Clarita, Pomona, Thousand Oaks, Anaheim, Santa Ana, Irvine, Huntington Beach, Riverside, San Bernardino, and Ontario, all at the same prices with no travel fees. You can find local details for each city in our',
    areasLinkText: 'Southern California service areas',
    areasLinkHref: '/areas-we-serve/',
    areasOutro: '.',
    cityCardLabel: 'Mattress cleaning',
    cityOrder: [
      'los-angeles',
      'burbank',
      'glendale',
      'pasadena',
      'west-hollywood',
      'beverly-hills',
      'santa-monica',
      'culver-city',
      'torrance',
      'long-beach',
      'santa-clarita',
      'pomona',
      'thousand-oaks',
      'anaheim',
      'santa-ana',
      'irvine',
      'huntington-beach',
      'riverside',
      'san-bernardino',
      'ontario',
    ],
    relatedHeading: 'Pair Mattress Cleaning With Other Services',
    relatedSegments: [
      { text: 'If allergies are the reason you’re cleaning your mattress, the bedroom carpet is usually holding the same dust and dander, and ' },
      { linkText: 'carpet cleaning', href: '/carpet-cleaning', textAfter: ' covers up to three bedrooms for the $120 minimum. A fabric headboard sits right against your pillows and collects the same body oils and hair products as the mattress, and it can be cleaned during the same visit through ' },
      { linkText: 'upholstery cleaning', href: '/upholstery-cleaning', textAfter: '. Bedroom curtains trap dust every time a window is opened, which is why ' },
      { linkText: 'curtain cleaning', href: '/curtain-cleaning-services', textAfter: ' completes a full allergy refresh of the room.' },
    ],
    faqBadge: 'Common questions',
    faqHeading: 'Mattress Cleaning FAQs',
    faqIntro: 'These answers cover the mattress questions we hear most. Booking, payment, and scheduling questions are answered in our full',
    faqLinkText: 'IQORA cleaning FAQ',
    faqLinkHref: '/faq/',
    faqOutro: '.',
    faqs: [
      { q: 'How soon can I sleep on my mattress after cleaning?', a: 'Most mattresses are dry enough to sleep on within 4 to 6 hours, since we use a low-moisture method designed for mattresses. Open a window or run a fan in the bedroom to speed it up, and keep sheets off until the surface feels completely dry to the touch.' },
      { q: 'Can you clean memory foam and latex mattresses?', a: 'Yes. Memory foam and latex soak up water quickly and dry slowly, so they’re cleaned with a low-moisture method that treats the surface and cover without saturating the foam. That keeps drying time short and protects the mattress from odor and damage.' },
      { q: 'Does mattress cleaning get rid of dust mites?', a: 'Cleaning removes a large share of dust mites, their droppings, and the dead skin they feed on, which is what triggers most mite allergies. It doesn’t make a mattress mite-free for good, though. A zippered, allergen-proof cover keeps them from building back up.' },
      { q: 'Can you remove urine from a mattress?', a: 'Often, yes. Urine gets an enzyme treatment that breaks down the uric acid behind the odor, then the area is cleaned and extracted. Fresh accidents usually come out well. Urine that soaked deep into the foam over time may leave a faint mark or need repeat treatment.' },
      { q: 'Can you remove yellow sweat stains from a mattress?', a: 'The yellow patches on most mattresses come from sweat, body oils, and saliva absorbed over years of sleep. Pre-treatment breaks these down and most stains lighten noticeably. Very old yellowing that has set into the fabric may fade without disappearing.' },
      { q: 'Do you treat bed bugs?', a: 'No. Bed bugs need a licensed pest control company, since cleaning alone won’t eliminate an infestation and moving equipment between homes risks spreading them. If you see signs of bed bugs, treat them first and book a mattress cleaning once the home is clear.' },
      { q: 'Do you clean both sides of the mattress?', a: 'We clean the sleeping surface and the sides, which is where almost all buildup collects. Most modern mattresses are one-sided and shouldn’t be flipped. If yours is a two-sided mattress, tell us when you book and we can clean the second side as well.' },
      { q: 'Will cleaning affect my mattress warranty?', a: 'Usually not, and it can help. Many mattress warranties are voided by stains or soiling, which a cleaning can reduce. Cleaning doesn’t fix sagging, broken springs, or worn foam, though. Check your warranty terms if you plan to file a claim in the future.' },
      { q: 'How often should a mattress be professionally cleaned?', a: 'Most people benefit from a professional mattress cleaning every 6 to 12 months. Homes with allergies, asthma, pets that sleep on the bed, young children, or night sweats get the most from cleaning every six months, along with washing bedding weekly.' },
      { q: 'Should I use a mattress protector after cleaning?', a: 'Yes. A washable, waterproof mattress protector stops sweat, spills, and accidents from reaching the mattress and keeps out dust mites. Put it on once the mattress is fully dry, wash it every few weeks, and your mattress will stay cleaner much longer.' },
    ],
    ctaTitle: 'Book Your Mattress Cleaning Today',
    ctaIntro: 'Tell us how many mattresses need cleaning and their sizes, and we’ll confirm your exact price before any work begins. You can also reach us directly through',
    ctaLinkText: 'IQORA’s phone, WhatsApp, and email contact options',
    ctaLinkHref: '/contact-us/',
    ctaOutro: '.',
    ctaButton: 'Get My Free Quote',
    ctaTrustBadges: [
      'Same-day appointments',
      'No travel fees',
      '7-day re-treat guarantee',
    ],
  },
  {
    id: 'leather-couch-cleaning',
    name: 'Leather Couch Cleaning',
    icon: Armchair,
    image: 'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?q=80&w=1200&auto=format&fit=crop',
    title: 'Leather Couch Cleaning in Los Angeles & Southern CA | IQORA',
    description: 'Leather sofa cleaning and conditioning at $40 per seat across Los Angeles, Orange County, and the Inland Empire. Leather-safe products and same-day visits.',
    badge: 'Specialty service',
    tagline: 'Leather sofa cleaning and conditioning across Los Angeles and Southern California',
    introBadge: 'Clean & condition',
    introHeading: 'Leather Couch Cleaning Services Across Southern California',
    intro: 'Leather looks easy to keep clean because spills wipe right off, but it quietly absorbs body oils, sweat, hair products, and dust every time someone sits on it. That buildup darkens the arms and headrests, makes the surface feel slightly sticky, and slowly dries the leather out from within. Left long enough, dry leather starts to stiffen and crack, and Southern California’s sun and dry air speed that process up.',
    introSecondary: 'IQORA cleans leather sofas, loveseats, recliners, and chairs in homes across Los Angeles, Orange County, the Inland Empire, and Thousand Oaks. Leather can’t be cleaned like fabric, so we use pH-balanced, leather-safe products with very little moisture, then finish with a conditioner that restores softness. Leather couch cleaning is $40 per seat, with the same price in all 20 cities we serve, and most pieces are ready to use within an hour or two.',
    ownerNote: 'Owner Gurbaj Singh has spent 5 years cleaning leather furniture in Southern California homes, from family recliners in daily use to light-colored sectionals marked with denim dye.',
    imageAlt: 'Leather couch cleaning and conditioning in a Southern California living room by IQORA Cleaning Services',
    chips: ['Clean & condition', 'Ready to use in 1–2 hours', 'Same-day appointments', '7-day re-treat guarantee'],
    benefitsBadge: 'What you get',
    benefitsHeading: 'What’s Included in Every Leather Couch Cleaning',
    benefits: [
      { title: 'Leather Type Check', text: 'We identify whether your leather is protected, semi-aniline, or aniline and test a hidden spot, since each type absorbs products differently.' },
      { title: 'Body Oil and Grime Removal', text: 'The darkened areas on arms, seat edges, and headrests are cleaned to lift the oils and hair products that build up there first.' },
      { title: 'pH-Balanced, Low-Moisture Cleaning', text: 'Leather-safe products clean the surface without soaking it, protecting the finish and avoiding the stiffness that water can cause.' },
      { title: 'Conditioning', text: 'A leather conditioner restores moisture after cleaning, keeping the surface soft and helping prevent dryness and cracking.' },
      { title: 'Seams and Crevices', text: 'Crumbs, dust, and grime trapped in seams, tufting, and the gaps between cushions are cleaned out along with the visible surfaces.' },
      { title: '7-Day Re-Treat Guarantee', text: 'If a treated spot reappears within 7 days, we come back to re-treat it free.' },
    ],
    processBadge: 'Our process',
    processHeading: 'How We Clean and Condition Leather in 4 Steps',
    process: [
      { title: 'Inspection and Spot Test', text: 'We check the leather type, note stains, dye transfer, cracks, and worn areas, and test our products on a hidden spot before cleaning the visible surface.' },
      { title: 'Vacuuming and Crevice Cleaning', text: 'We vacuum the seams, tufting, and the gaps between cushions to remove crumbs and dust that would otherwise scratch the leather during cleaning.' },
      { title: 'Gentle Cleaning', text: 'A pH-balanced leather cleaner is worked into the surface with soft brushes and cloths, lifting body oils and grime, then wiped away so no residue is left behind.' },
      { title: 'Conditioning and Buffing', text: 'We apply conditioner to restore moisture, let it absorb, and buff the surface, so the leather feels soft and is ready to use within an hour or two.' },
    ],
    resultsBadge: 'Honest results',
    resultsHeading: 'What Leather Cleaning Can and Can’t Fix',
    resultsParagraphs: [
      'A professional cleaning and conditioning brings back a lot of what leather loses over time. It removes the oils and grime that darken arms and headrests, lightens most fresh dye transfer from jeans, restores softness to leather that has started to feel dry, and leaves the surface looking more even.',
      'Some leather problems are damage rather than dirt, and cleaning can’t reverse them. Deep cracks, worn-through areas, peeling or flaking bonded leather, sun-faded color, and claw scratches need leather repair or recoloring, which we don’t offer. Older ink and dye transfer that has soaked into the finish may lighten without disappearing. If your piece has any of these, we’ll point them out before you pay for a cleaning.',
    ],
    priceSummary: '$40 per seat',
    pricingBadge: 'Transparent pricing',
    pricingHeading: 'Leather Couch Cleaning Prices',
    pricingIntro: 'Leather is priced per seat, and every cleaning includes conditioning at no extra charge. Your total is confirmed before work begins, and the same prices apply in all 20 cities we serve. Fabric furniture, rugs, and every other service are listed on the complete',
    pricingLinkText: 'IQORA cleaning price list',
    pricingLinkHref: '/cleaning-services-pricing/',
    pricingOutro: '.',
    pricingChecklist: [
      'Conditioning included',
      'No hidden fees or travel fees',
      'Price confirmed before work starts',
    ],
    pricingRows: [
      { item: 'Leather sofa or sectional', price: '$40 per seat' },
      { item: 'Leather loveseat (2 seats)', price: '$80' },
      { item: 'Leather armchair or recliner', price: '$40' },
      { item: 'Conditioning', price: 'Included' },
    ],
    areasBadge: 'Service areas',
    areasHeading: 'Leather Couch Cleaning in All 20 Cities We Serve',
    areasDescription: 'Leather couch cleaning is available in Los Angeles, Burbank, Glendale, Pasadena, West Hollywood, Beverly Hills, Santa Monica, Culver City, Torrance, Long Beach, Santa Clarita, Pomona, Thousand Oaks, Anaheim, Santa Ana, Irvine, Huntington Beach, Riverside, San Bernardino, and Ontario, all at the same prices with no travel fees. You can find local details for each city in our',
    areasLinkText: 'Southern California service areas',
    areasLinkHref: '/areas-we-serve/',
    areasOutro: '.',
    cityCardLabel: 'Leather couch cleaning',
    cityOrder: [
      'los-angeles',
      'burbank',
      'glendale',
      'pasadena',
      'west-hollywood',
      'beverly-hills',
      'santa-monica',
      'culver-city',
      'torrance',
      'long-beach',
      'santa-clarita',
      'pomona',
      'thousand-oaks',
      'anaheim',
      'santa-ana',
      'irvine',
      'huntington-beach',
      'riverside',
      'san-bernardino',
      'ontario',
    ],
    relatedHeading: 'Pair Leather Cleaning With Other Services',
    relatedSegments: [
      { text: 'Many living rooms mix a leather sofa with fabric accent chairs or ottomans, and those pieces can be cleaned in the same visit through ' },
      { linkText: 'upholstery cleaning', href: '/upholstery-cleaning', textAfter: ', which uses fabric-safe methods instead. The carpet or rug under a leather sofa collects crumbs and pet hair that fall through the cushions, so adding ' },
      { linkText: 'carpet cleaning', href: '/carpet-cleaning', textAfter: ' refreshes the whole room at once. If a leather sofa sits on a tile floor, ' },
      { linkText: 'tile and grout cleaning', href: '/tile-and-grout-cleaning', textAfter: ' clears the grime that builds up in the grout lines around and under it.' },
    ],
    faqBadge: 'Common questions',
    faqHeading: 'Leather Couch Cleaning FAQs',
    faqIntro: 'These answers cover the leather questions we hear most. Booking, payment, and scheduling questions are answered in our full',
    faqLinkText: 'IQORA cleaning FAQ',
    faqLinkHref: '/faq/',
    faqOutro: '.',
    faqs: [
      { q: 'What types of leather do you clean?', a: 'We clean pigmented (protected) leather, which covers most leather sofas, along with semi-aniline and aniline leather. Aniline is the softest and most absorbent type, so it gets the gentlest products. We test a hidden area first on every piece before cleaning.' },
      { q: 'Can you clean faux leather or bonded leather?', a: 'Yes, we clean faux leather, vinyl, and bonded leather, since dirt and body oils build up on them just like real leather. Bonded leather that is already peeling or flaking can’t be repaired by cleaning, and cleaning may loosen pieces that are close to coming off.' },
      { q: 'Can you remove ink stains from leather?', a: 'Ink is one of the hardest stains on leather. Fresh ink on protected leather often lifts well, while older ink or ink on aniline leather may only lighten. Avoid rubbing alcohol or hairspray, which can strip the color, and send us a photo so we can advise.' },
      { q: 'Do you condition leather after cleaning?', a: 'Yes. Cleaning removes oils and grime, but it can also leave leather drier, so every leather cleaning ends with a conditioner that restores moisture and keeps the surface soft. Regular conditioning helps prevent the dryness that leads to cracking over time.' },
      { q: 'How often should a leather couch be cleaned and conditioned?', a: 'Most leather sofas benefit from a professional cleaning and conditioning every 6 to 12 months. Pieces that get heavy daily use, sit in direct sun, or belong to homes with pets and kids often need it every six months to stay soft and prevent drying.' },
      { q: 'How soon can I use my leather couch after cleaning?', a: 'Leather dries quickly because it’s cleaned with very little moisture. Most sofas can be used within an hour or two, once the conditioner has absorbed. Wipe off any remaining tacky feel with a soft, dry cloth before sitting, and avoid wearing dark denim right away.' },
      { q: 'Can you fix cracked or faded leather?', a: 'Cleaning and conditioning soften leather and improve minor dryness, but they can’t repair deep cracks, worn-through areas, peeling, or faded color. Those need leather repair or recoloring, which we don’t offer, and we’ll tell you before starting.' },
      { q: 'Can you clean white or light-colored leather?', a: 'Yes. White and cream leather often pick up blue dye transfer from denim, plus darker oil marks on arms and headrests. Fresh dye transfer usually lifts well. Transfer that has sat for months can soak into the finish and may only lighten after cleaning.' },
      { q: 'Can you clean pet stains on a leather couch?', a: 'We clean leather with pH-balanced, leather-safe products and treat urine spots carefully, since leather can absorb it. Fresh accidents usually clean up well. Claw scratches are physical damage, so cleaning won’t remove them, though it can soften their look.' },
      { q: 'Can you clean nubuck or suede furniture?', a: 'Nubuck and suede have a brushed, open surface that stains easily with water, so they need a dry or very low-moisture method rather than standard leather cleaning. Results vary more than on smooth leather, so we’ll check the piece and explain what to expect first.' },
    ],
    ctaTitle: 'Book Your Leather Couch Cleaning Today',
    ctaIntro: 'Tell us how many leather seats need cleaning, or send a photo of the couch, and we’ll confirm your exact price before any work begins. You can also reach us directly through',
    ctaLinkText: 'IQORA’s phone, WhatsApp, and email contact options',
    ctaLinkHref: '/contact-us/',
    ctaOutro: '.',
    ctaButton: 'Get My Free Quote',
    ctaTrustBadges: [
      'Conditioning included',
      'No travel fees',
      '7-day re-treat guarantee',
    ],
  },
  {
    id: 'scotchgard-protection',
    name: 'Scotchgard Protection',
    icon: ShieldCheck,
    image: '/assets/scotchgard-fabric-protection.png',
    title: 'Scotchgard Fabric Protection in Los Angeles & SoCal | IQORA',
    description: 'Scotchgard protection for sofas, carpet, and rugs across Los Angeles, Orange County, and the Inland Empire. From $27 per room and $30 per seat, applied in-home.',
    badge: 'Specialty service',
    tagline: 'Invisible protection that keeps spills from becoming stains',
    introBadge: 'Protect what you just cleaned',
    introHeading: 'Scotchgard Fabric Protection Services Across Southern California',
    intro: 'A freshly cleaned sofa or carpet is at its best, and the first spill is usually what undoes it. Untreated fibers soak up coffee, juice, and pet accidents almost instantly, so a stain sets before you can grab a towel. Scotchgard fabric protection coats each fiber with a thin, invisible layer that makes liquids bead up on the surface for a short time instead of sinking straight in, giving you the minutes you need to blot the spill away.',
    introSecondary: 'IQORA applies Scotchgard protection to sofas, sectionals, chairs, carpet, and area rugs in homes across Los Angeles, Orange County, the Inland Empire, and Thousand Oaks. It works best on clean fibers, so we usually apply it right after a professional cleaning in the same visit. Protection is $30 per seat for furniture and $27 per room for carpet, with the same prices in all 20 cities we serve.',
    ownerNote: 'Owner Gurbaj Singh has spent 5 years cleaning and protecting fabrics in Southern California homes, and protection is one of the most common add-ons for families with kids, pets, and light-colored furniture.',
    imageAlt: 'Scotchgard fabric protection being applied to a sofa in a Southern California home by IQORA Cleaning Services',
    chips: ['Applied after cleaning', 'Invisible finish', 'Same-day appointments', 'Sofas, carpet & rugs'],
    benefitsBadge: 'What you get',
    benefitsHeading: 'What’s Included in Every Scotchgard Treatment',
    benefits: [
      { title: 'Fabric Check', text: 'We check the fabric type and care code first, so protection is only applied to fibers that can take it safely.' },
      { title: 'Applied to Clean Fibers', text: 'Protection goes on after cleaning, never over dirt, so soil isn’t sealed into the fabric where it’s harder to remove later.' },
      { title: 'Even, Light Coverage', text: 'We apply a light, even coat across every surface, which protects the fabric without leaving a stiff or sticky feel.' },
      { title: 'Sofas, Carpet, and Rugs', text: 'Furniture, wall-to-wall carpet, and area rugs can all be treated in the same visit, each priced by seat, room, or square foot.' },
      { title: 'Invisible Finish', text: 'Protection doesn’t change the color, texture, or softness of your fabric. It simply helps it resist spills.' },
      { title: 'Spill Care Guidance', text: 'We explain how to handle spills on protected fabric, since quick blotting is what turns protection into a clean result.' },
    ],
    processBadge: 'Our process',
    processHeading: 'How We Apply Scotchgard Protection in 4 Steps',
    process: [
      { title: 'Fabric Inspection', text: 'We check the fabric, carpet, or rug fiber and its care code to confirm protection is suitable and will dry evenly.' },
      { title: 'Professional Cleaning', text: 'The fabric is cleaned first, usually as part of the same visit, so the protector bonds to clean fibers rather than sealing in soil.' },
      { title: 'Even Application', text: 'We apply the protector in a light, even coat across seats, backs, arms, and high-traffic carpet areas, where spills and wear are most common.' },
      { title: 'Drying and Curing', text: 'The treated fabric dries over a few hours and fully sets within about 24 hours. We explain how to speed up drying and when it’s ready for normal use.' },
    ],
    resultsBadge: 'Honest results',
    resultsHeading: 'What Fabric Protection Can and Can’t Do',
    resultsParagraphs: [
      'Scotchgard protection buys you time. When a drink tips over or a pet has an accident, treated fibers hold the liquid on the surface for a short while instead of absorbing it instantly, so blotting it up quickly usually leaves no stain. Dry soil also has a harder time clinging to protected fibers, which helps sofas and carpet look cleaner between visits.',
      'It doesn’t make fabric stain-proof. A spill left to sit for hours will eventually soak in, and strong dyes like red wine, coffee, or ink can still stain treated fabric. Protection also wears down over time from use, friction, and cleaning, so it isn’t permanent. Treated sofas usually stay protected for one to two years, while busy carpet areas wear faster. We’ll tell you honestly whether protection is worth it for your furniture before adding it.',
    ],
    pricingBadge: 'Transparent pricing',
    pricingHeading: 'Scotchgard Protection Prices',
    pricingIntro: 'Protection is priced by seat for furniture, by room for carpet, and by square foot for rugs. It’s only added when you ask for it, and your total is confirmed before work begins. Cleaning prices for every item are listed on the complete',
    pricingLinkText: 'IQORA cleaning price list',
    pricingLinkHref: '/cleaning-services-pricing/',
    pricingOutro: '.',
    pricingChecklist: [
      'Only added when you ask',
      'No hidden fees or travel fees',
      'Price confirmed before work starts',
    ],
    priceSummary: 'From $27 per room',
    pricingRows: [
      { item: 'Fabric sofa or chair protection', price: '$30 per seat' },
      { item: 'Carpet protection', price: '$27 per room' },
      { item: 'Area rug protection', price: '$1.80 per sq ft' },
    ],
    pricingNote: 'A three-seat sofa costs $87 to clean and $90 to protect, for a total of $177.',
    areasBadge: 'Service areas',
    areasHeading: 'Scotchgard Protection in All 20 Cities We Serve',
    areasDescription: 'Scotchgard protection is available in Los Angeles, Burbank, Glendale, Pasadena, West Hollywood, Beverly Hills, Santa Monica, Culver City, Torrance, Long Beach, Santa Clarita, Pomona, Thousand Oaks, Anaheim, Santa Ana, Irvine, Huntington Beach, Riverside, San Bernardino, and Ontario, all at the same prices with no travel fees. You can find local details for each city in our',
    areasLinkText: 'Southern California service areas',
    areasLinkHref: '/areas-we-serve/',
    areasOutro: '.',
    cityCardLabel: 'Scotchgard protection',
    cityOrder: [
      'los-angeles',
      'burbank',
      'glendale',
      'pasadena',
      'west-hollywood',
      'beverly-hills',
      'santa-monica',
      'culver-city',
      'torrance',
      'long-beach',
      'santa-clarita',
      'pomona',
      'thousand-oaks',
      'anaheim',
      'santa-ana',
      'irvine',
      'huntington-beach',
      'riverside',
      'san-bernardino',
      'ontario',
    ],
    relatedHeading: 'Pair Scotchgard With a Professional Cleaning',
    relatedSegments: [
      { text: 'Protection works best on fibers that were just cleaned, which is why most customers add it to another service rather than booking it alone. The most common pairing is a sofa or sectional, cleaned and protected in one visit through ' },
      { linkText: 'upholstery cleaning', href: '/upholstery-cleaning', textAfter: '. Families with kids or pets often protect the carpet in their living room and hallway after ' },
      { linkText: 'carpet cleaning', href: '/carpet-cleaning', textAfter: ', since those areas see the most spills. Light-colored and newly bought rugs benefit too, and protection can be added right after ' },
      { linkText: 'area rug cleaning', href: '/area-rug-cleaning-services', textAfter: ' while the fibers are fresh.' },
    ],
    faqBadge: 'Common questions',
    faqHeading: 'Scotchgard Protection FAQs',
    faqIntro: 'These answers cover the fabric protection questions we hear most. Booking, payment, and scheduling questions are answered in our full',
    faqLinkText: 'IQORA cleaning FAQ',
    faqLinkHref: '/faq/',
    faqOutro: '.',
    faqs: [
      { q: 'Does Scotchgard make fabric stain-proof?', a: 'No. Protection makes fibers resist spills so liquids bead up on the surface instead of soaking in right away. That gives you time to blot a spill before it becomes a stain. Spills left for hours, and strong dyes like red wine, can still stain treated fabric.' },
      { q: 'How long does Scotchgard protection last?', a: 'On sofas and chairs, protection usually lasts one to two years with normal use. On carpet, foot traffic wears it down faster, especially in hallways and entryways. Professional cleaning also removes some of it, so reapplying after each cleaning keeps it effective.' },
      { q: 'Is Scotchgard safe for kids and pets?', a: 'Once it has dried completely, protector forms a thin, invisible layer on the fibers and is considered safe for normal household use. Keep kids and pets off the treated furniture or carpet while it dries, and open a window or run a fan to help it dry and air out.' },
      { q: 'How long does Scotchgard take to dry?', a: 'Protector needs a few hours to dry, and about 24 hours to fully set. You can usually use a sofa or walk on carpet after a few hours, but try to avoid spills, heavy use, and placing furniture back on treated carpet until the next day if you can.' },
      { q: 'Will Scotchgard change how my fabric looks or feels?', a: 'It shouldn’t. A properly applied protector is invisible and doesn’t change the color, texture, or softness of the fabric. Applying too much can leave a slightly stiff feel on some fabrics, which is why we apply an even, light coat rather than soaking the surface.' },
      { q: 'Can Scotchgard be applied to leather?', a: 'No. Fabric protectors are made for textile fibers, not leather. Leather is protected through cleaning and conditioning instead, which keeps it soft and helps it resist spills and drying. If your living room has both, we treat each one with the method it needs.' },
      { q: 'Can you apply Scotchgard without cleaning first?', a: 'We apply protection to clean fabric only. Spraying it over dirty fibers seals the soil in, making the fabric look dull and harder to clean later. That’s why it’s best added right after a professional cleaning, when the fibers are free of dirt and residue.' },
      { q: 'What should I do if I spill on protected fabric?', a: 'Blot it right away with a clean, dry white cloth, working from the outside of the spill inward, and don’t rub. Treated fibers hold the liquid on the surface briefly, so quick blotting usually lifts it completely. Follow with a little cold water and blot dry again.' },
      { q: 'Does new furniture already come with fabric protection?', a: 'Many new sofas and carpets come with a factory-applied protector, but it wears down within the first year or two of use and isn’t always applied evenly. If your furniture is new, a professional cleaning won’t be needed yet, but protection can be refreshed later.' },
      { q: 'Does cleaning remove Scotchgard protection?', a: 'Regular vacuuming barely affects it, but foot traffic, friction, and professional cleaning gradually wear protection away. Hot water extraction removes a share of it each time, so reapplying protector right after each cleaning keeps your fabric protected year-round.' },
    ],
    ctaTitle: 'Book Your Scotchgard Protection Today',
    ctaIntro: 'Tell us which sofas, carpet, or rugs you’d like protected, and we’ll confirm your exact price for cleaning and protection before any work begins. You can also reach us directly through',
    ctaLinkText: 'IQORA’s phone, WhatsApp, and email contact options',
    ctaLinkHref: '/contact-us/',
    ctaOutro: '.',
    ctaButton: 'Get My Free Quote',
    ctaTrustBadges: [
      'Same-day appointments',
      'No travel fees',
      'Price confirmed upfront',
    ],
  },
  {
    id: 'curtain-cleaning',
    name: 'Curtain Cleaning',
    icon: Blinds,
    image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1200&auto=format&fit=crop',
    title: 'Curtain Cleaning Services in Los Angeles & SoCal | IQORA',
    description: 'In-home curtain and drapery cleaning from $80 per window across Los Angeles, Orange County, and the Inland Empire. No takedown, no dry cleaner, no waiting.',
    heroTitle: 'Curtain Cleaning Services in Los Angeles',
    badge: 'Specialty service',
    tagline: 'In-home curtain and drapery cleaning in Los Angeles and Southern California',
    introBadge: 'No takedown needed',
    introHeading: 'In-Home Curtain Cleaning Services Across Southern California',
    intro: 'Curtains are one of the easiest things in a home to forget about and one of the dustiest. Air moves through them every time a window opens, so they catch dust, pollen, pet dander, cooking grease, and smoke day after day. Most people only notice when the fabric looks gray in the sunlight or a room smells stale even after the floors are clean, and by then, taking curtains down, hauling them to a dry cleaner, and rehanging them feels like a whole weekend project.',
    introSecondary: 'IQORA cleans curtains and drapes right where they hang, in homes across Los Angeles, Orange County, the Inland Empire, and Thousand Oaks. We use a low-moisture method that lifts dust and odors from the fabric without soaking it, so most curtains are dry in a few hours and never leave your windows bare. Pricing is simple and per window, starting at $80, with the same rates in all 20 cities we serve.',
    ownerNote: 'Owner Gurbaj Singh has spent 5 years cleaning curtains in Southern California homes, from kitchen curtains coated in cooking grease to floor-length living room drapes on high ceilings.',
    imageAlt: 'In-home curtain cleaning on living room drapes in Southern California by IQORA Cleaning Services',
    chips: ['Cleaned while hanging', 'Dry in 2–4 hours', 'Same-day appointments', '7-day re-treat guarantee'],
    benefitsBadge: 'What you get',
    benefits: [
      { title: 'Cleaned While Hanging', text: 'Curtains stay on their rods the whole time, so there’s no takedown, no rehanging, and no bare windows for days.' },
      { title: 'Fabric and Label Check', text: 'We check the fabric and care label first, since linen, silk, and lined curtains need gentler handling than cotton or polyester.' },
      { title: 'Deep Dust Removal', text: 'Dust, pollen, and pet dander are vacuumed out of the folds, pleats, and hems before cleaning, where most of it collects.' },
      { title: 'Low-Moisture Cleaning', text: 'A light, controlled cleaning lifts grime and odors without soaking the fabric, which keeps shrinkage risk low and drying fast.' },
      { title: 'Odor Removal', text: 'Cooking smells, smoke, and pet odors trapped in the fabric are reduced, so the whole room smells fresher.' },
      { title: '7-Day Re-Treat Guarantee', text: 'If a treated spot reappears within 7 days, we come back to re-treat it free.' },
    ],
    processBadge: 'Our process',
    processHeading: 'How We Clean Curtains in 4 Steps',
    process: [
      { title: 'Fabric Inspection', text: 'We check the fabric type, lining, and condition of each curtain, looking for sun-weakened areas, loose hems, and stains before any cleaning begins.' },
      { title: 'Top-to-Bottom Vacuuming', text: 'We vacuum the curtains from the rod down, working through the folds and pleats to remove loose dust, cobwebs, and pet hair.' },
      { title: 'Spot Treatment and Cleaning', text: 'Marks and stains are pre-treated, then the fabric is cleaned with low moisture to lift grime and odors without soaking or stretching it.' },
      { title: 'Drying and Dressing', text: 'We straighten the folds so the curtains dry evenly and hang neatly, then leave them in place to dry, usually within 2 to 4 hours.' },
    ],
    resultsBadge: 'Honest results',
    resultsHeading: 'What Curtain Cleaning Can and Can’t Fix',
    resultsParagraphs: [
      'A professional cleaning brings back a lot. It removes the dust and gray film that dulls curtains in sunlight, reduces cooking, smoke, and pet odors trapped in the fabric, lifts most everyday marks, and makes sheers noticeably brighter.',
      'Some curtain problems aren’t dirt. Years of direct sun fade color and weaken fabric, especially along the folds facing the window, and faded color can’t be restored by cleaning. Sun-weakened fabric can also be fragile enough to tear when handled, and water stains from leaks or condensation may only lighten. When we spot brittle fabric or damage, we’ll tell you before cleaning rather than risk making it worse.',
    ],
    priceSummary: '$80 per window',
    pricingBadge: 'Transparent pricing',
    pricingHeading: 'Curtain Cleaning Prices',
    pricingIntro: 'Curtains are priced per window, so the price covers every panel hanging on that window, not each individual panel. Your total is confirmed before work begins, and the same prices apply in all 20 cities we serve. Every other service is listed on the complete',
    pricingLinkText: 'IQORA cleaning price list',
    pricingLinkHref: '/cleaning-services-pricing/',
    pricingOutro: '.',
    pricingChecklist: [
      'Priced per window, not per panel',
      'No hidden fees or travel fees',
      'Price confirmed before work starts',
    ],
    pricingRows: [
      { item: 'Small curtains', price: '$80 per window' },
      { item: 'Standard or large curtains', price: '$120 per window' },
      { item: 'Lined or blackout curtains', price: '$135 per window' },
      { item: 'Pleated & delicate drapery', price: '$155 per window' },
    ],
    areasBadge: 'Service areas',
    areasHeading: 'Curtain Cleaning in All 20 Cities We Serve',
    areasDescription: 'In-home curtain cleaning is available in Los Angeles, Burbank, Glendale, Pasadena, West Hollywood, Beverly Hills, Santa Monica, Culver City, Torrance, Long Beach, Santa Clarita, Pomona, Thousand Oaks, Anaheim, Santa Ana, Irvine, Huntington Beach, Riverside, San Bernardino, and Ontario, all at the same prices with no travel fees. You can find local details for each city in our',
    cityOrder: [
      'los-angeles',
      'burbank',
      'glendale',
      'pasadena',
      'west-hollywood',
      'beverly-hills',
      'santa-monica',
      'culver-city',
      'torrance',
      'long-beach',
      'santa-clarita',
      'pomona',
      'thousand-oaks',
      'anaheim',
      'santa-ana',
      'irvine',
      'huntington-beach',
      'riverside',
      'san-bernardino',
      'ontario',
    ],
    areasLinkText: 'Southern California service areas',
    areasLinkHref: '/areas-we-serve/',
    areasOutro: '.',
    relatedHeading: 'Pair Curtain Cleaning With Other Services',
    relatedSegments: [
      { text: 'Curtains rarely get dirty on their own. The dust they release when they move settles straight onto the furniture and floor below, so many customers clean the whole room in one visit. A sofa under a living room window collects that same dust and dander, and it can be refreshed through ' },
      { linkText: 'upholstery cleaning', href: '/upholstery-cleaning', textAfter: '. In bedrooms, cleaning curtains alongside ' },
      { linkText: 'mattress cleaning', href: '/mattress-cleaning-services', textAfter: ' clears the two biggest dust traps in the room, and ' },
      { linkText: 'carpet cleaning', href: '/carpet-cleaning', textAfter: ' removes what has already settled into the floor.' },
    ],
    faqBadge: 'Common questions',
    faqHeading: 'Curtain Cleaning FAQs',
    faqIntro: 'These answers cover the curtain questions we hear most. Booking, payment, and scheduling questions are answered in our full',
    faqLinkText: 'IQORA cleaning FAQ',
    faqLinkHref: '/faq/',
    faqOutro: '.',
    faqs: [
      { q: 'How is curtain cleaning priced per window?', a: 'Curtain cleaning is priced per window, not per panel, so the price covers all the curtain panels hanging on that window. Small windows are $80, standard or large windows are $120, lined or blackout curtains are $135, and pleated or delicate drapery is $155.' },
      { q: 'How long do curtains take to dry after cleaning?', a: 'Because curtains are cleaned with a low-moisture method while hanging, they usually dry in about 2 to 4 hours. Opening the windows slightly or running a fan helps. Heavy lined drapes take a little longer than light cotton or polyester curtains.' },
      { q: 'Can you clean blackout and lined curtains?', a: 'Yes. Lined and blackout curtains are heavier and have a coated or layered back that can crack or separate if over-wet, so they’re cleaned with extra care and low moisture. Cleaning lined or blackout curtains costs $135 per window, confirmed before we start.' },
      { q: 'Will my curtains shrink?', a: 'Our method uses very little moisture, which keeps shrinkage risk low for most fabrics. Linen, cotton, rayon, and silk are more sensitive, so we check the fabric and care label first. If a fabric has a real shrinkage risk, we’ll tell you before cleaning.' },
      { q: 'Can you remove smoke and cooking odors from curtains?', a: 'Yes. Curtains absorb cooking smells, smoke, and pet odors more than almost anything else in a home, because air passes through them all day. Cleaning removes much of the odor-causing residue. Heavy smoke buildup over many years may need more than one cleaning.' },
      { q: 'Can you clean sheer curtains?', a: 'Yes. Sheers are lightweight and delicate, so they’re cleaned gently with low moisture to avoid stretching or tearing the fabric. Sheers often show dust and gray film more than heavier curtains, so they usually look noticeably brighter after cleaning.' },
      { q: 'Can you clean sun-damaged curtains?', a: 'Sunlight slowly weakens curtain fabric, especially along the folds and the side facing the window. Badly sun-rotted fabric can tear during cleaning, and faded color can’t be restored. We check for weak, brittle areas first and tell you if cleaning isn’t safe.' },
      { q: 'How often should curtains be professionally cleaned?', a: 'Most curtains benefit from a professional cleaning every 12 to 18 months. Kitchen curtains, homes near busy roads, and homes with smokers, pets, or allergies often need it every 6 to 12 months, since curtains collect dust and odors faster in those spaces.' },
      { q: 'Can dirty curtains make allergies worse?', a: 'They can. Curtains trap dust, pollen, and pet dander every time a window is opened, then release it back into the room when they move. Regular cleaning removes those allergens, which helps bedrooms and living rooms feel fresher for people with allergies.' },
      { q: 'Can you clean curtains on tall windows and high ceilings?', a: 'Yes. Curtains on tall windows and high ceilings can be cleaned without taking them down. Let us know the ceiling height when you book so we bring the right ladder. Very tall or hard-to-reach curtains may be quoted at the large window rate, confirmed upfront.' },
    ],
    ctaTitle: 'Book Your Curtain Cleaning Today',
    ctaIntro: 'Tell us how many windows have curtains and what type they are, or send a photo, and we’ll confirm your exact price before any work begins. You can also reach us directly through',
    ctaLinkText: 'IQORA’s phone, WhatsApp, and email contact options',
    ctaLinkHref: '/contact-us/',
    ctaOutro: '.',
    ctaButton: 'Get My Free Quote',
    ctaTrustBadges: [
      'Same-day appointments',
      'No travel fees',
      '7-day re-treat guarantee',
    ],
  },
];

export const REVIEWS = [
  { name: 'Melissa R.', city: 'North Hollywood', service: 'Carpet Cleaning', rating: 5, date: '2 weeks ago', text: 'Our rental’s carpets were honestly embarrassing — two dogs and three years of neglect. IQORA got them cleaner than I expected possible. The pet odor is completely gone.' },
  { name: 'Daniel K.', city: 'Burbank', service: 'Upholstery Cleaning', rating: 5, date: '1 month ago', text: 'They steam-cleaned our sectional and it looks brand new. Tech was on time, shoe covers on, and explained the fiber test before starting. Very professional outfit.' },
  { name: 'Priya S.', city: 'Glendale', service: 'Tile & Grout Cleaning', rating: 5, date: '1 month ago', text: 'Our kitchen grout went from brown-ish to the original cream color. They sealed it afterward and it still looks great months later. Worth every penny.' },
  { name: 'James T.', city: 'Sherman Oaks', service: 'Area Rug Cleaning', rating: 5, date: '2 months ago', text: 'Free pickup and delivery for our wool rug — came back looking incredible, fringe detailed and everything. Facility cleaning is clearly a different level.' },
  { name: 'Angela M.', city: 'Studio City', service: 'Carpet Cleaning', rating: 5, date: '2 months ago', text: 'Booked online, got a text confirmation, tech showed up in the window promised. Carpets dried by dinner. Exactly the hassle-free experience I wanted.' },
  { name: 'Robert & Lynn H.', city: 'Encino', service: 'Leather Couch Cleaning', rating: 5, date: '3 months ago', text: 'Our leather sofa was drying out and dull. The cleaning plus conditioning brought the color back. They clearly know leather — will book the twice-yearly plan.' },
  { name: 'Sofia G.', city: 'Van Nuys', service: 'Mattress Cleaning', rating: 5, date: '3 months ago', text: 'My son’s allergies were waking him up nightly. After the mattress treatment, the difference was immediate. Wish we’d done it years ago.' },
  { name: 'Marcus W.', city: 'Pasadena', service: 'Tile & Grout Cleaning', rating: 5, date: '4 months ago', text: 'Color-sealed the grout in two bathrooms — picked a modern gray that totally updated the rooms. Meticulous work, clean job site every day.' },
  { name: 'Helen B.', city: 'Toluca Lake', service: 'Curtain Cleaning', rating: 5, date: '5 months ago', text: 'They cleaned our heavy lined drapes in our home while hanging — no bare windows, no shrinkage, no drama. Dust and years of mustiness gone.' },
];

export const PORTFOLIO = [
  { title: 'Pet-Damaged Family Room Revival', service: 'Carpet Cleaning', city: 'North Hollywood', image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=900&auto=format&fit=crop', description: 'Enzyme treatment + steam extraction on a pet-stained family room carpet. Odor eliminated, carpet saved from replacement.', result: '$1,800 replacement avoided' },
  { title: 'Media District Office Refresh', service: 'Carpet Cleaning', city: 'Burbank', image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=900&auto=format&fit=crop', description: 'After-hours cleaning of 4,000 sq ft of commercial carpet across a production office. Zero disruption to the workday.', result: '4,000 sq ft cleaned overnight' },
  { title: 'White Sectional Rescue', service: 'Upholstery Cleaning', city: 'Sherman Oaks', image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=900&auto=format&fit=crop', description: 'White performance-fabric sectional with coffee and makeup stains. Fiber-tested, extracted, and deodorized.', result: 'All 9 stains removed' },
  { title: 'Craftsman Kitchen Floors', service: 'Tile & Grout Cleaning', city: 'Pasadena', image: 'https://images.unsplash.com/photo-1584622781564-1d987f7333c1?q=80&w=900&auto=format&fit=crop', description: '1930s Craftsman kitchen tile with original grout. Gentle alkaline clean and clear sealer preserved the period character.', result: 'Original tile preserved' },
  { title: 'Persian Rug Restoration Clean', service: 'Area Rug Cleaning', city: 'Encino', image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=900&auto=format&fit=crop', description: 'Hand-made Persian wool rug with pet urine contamination. Full immersion dusting, wash, and submersion deodorizing.', result: 'Odor fully eliminated' },
  { title: 'Master Shower Makeover', service: 'Tile & Grout Cleaning', city: 'Glendale', image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=900&auto=format&fit=crop', description: 'Mold-stained shower tile and grout with antimicrobial treatment, hard-water spot removal, and re-seal.', result: 'Mold treated at the root' },
  { title: 'Sleep Allergy Relief', service: 'Mattress Cleaning', city: 'Van Nuys', image: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?q=80&w=900&auto=format&fit=crop', description: 'King mattress with years of dust-mite buildup. HEPA extraction, UV sanitize, and anti-allergen treatment.', result: 'Nighttime allergies gone' },
  { title: 'Executive Leather Care', service: 'Leather Couch Cleaning', city: 'Studio City', image: 'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?q=80&w=900&auto=format&fit=crop', description: 'Faded, dry leather club chairs cleaned, conditioned, and color-revived in a home office.', result: 'Leather supple again' },
  { title: 'Blackout Drapery Deep Clean', service: 'Curtain Cleaning', city: 'Toluca Lake', image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=900&auto=format&fit=crop', description: 'Heavy lined blackout panels, taken down, facility-cleaned, pressed, and re-hung by our team.', result: '5 years of dust removed' },
];

export const FAQ_GROUPS = [
  {
    group: 'General',
    items: [
      { q: 'What areas do you serve?', a: `We serve ${CITIES.length} areas across greater Los Angeles, Orange County, and the Inland Empire: ${CITIES.map((c) => c.name).join(', ')}. Each area has its own page with local details and pricing.` },
      { q: 'Are you licensed and insured?', a: 'Yes — IQORA Cleaning Services is fully licensed, bonded, and insured for both residential and commercial work.' },
      { q: 'What makes IQORA different from other cleaning companies?', a: 'We specialize in restorative cleaning of carpet, upholstery, tile, and fine furnishings — not general housekeeping. Every technician is certified, every job starts with an inspection, and every service is backed by a 100% satisfaction guarantee.' },
      { q: 'Are your products safe for kids and pets?', a: 'Yes. We use eco-certified, fragrance-free solutions by default and offer fully hypoallergenic product lines for sensitive households.' },
    ],
  },
  {
    group: 'Pricing & Payment',
    items: [
      { q: 'How much does carpet cleaning cost?', a: 'Most rooms run $89–$139, with whole-home packages that reduce the per-room rate. See our pricing page for the full breakdown by service.' },
      { q: 'Do you charge by the hour or by the job?', a: 'By the job — you approve the exact price after our on-site inspection, before any work begins. No hourly surprises.' },
      { q: 'What payment methods do you accept?', a: 'All major credit and debit cards, Apple Pay, Google Pay, Zelle, and cash. Payment is due at completion.' },
      { q: 'Is there a minimum charge?', a: 'Yes, our minimum service call is $149, which covers a single room or piece of furniture.' },
    ],
  },
  {
    group: 'Scheduling & Service Day',
    items: [
      { q: 'How soon can I get an appointment?', a: 'Most customers are scheduled within the same week, often within 2–3 days. Same-day service is sometimes available — call us to check.' },
      { q: 'How long will my appointment take?', a: 'A typical 3-room carpet cleaning takes 60–90 minutes. Upholstery, tile, and rug jobs vary; you’ll get a time estimate with your quote.' },
      { q: 'Do I need to be home during the cleaning?', a: 'Not necessarily. Many customers let us in and leave for the day. We can also arrange lock-out/lock-back access with prior approval.' },
      { q: 'What should I do before the crew arrives?', a: 'Remove small breakables from furniture being moved, pick up small items from floors, and secure pets. We handle the rest.' },
    ],
  },
  {
    group: 'Guarantees & After-Care',
    items: [
      { q: 'What if a stain comes back?', a: 'If any spot returns within 7 days of service, we come back and re-treat it free of charge. Some wicking from carpet padding can briefly re-surface in deep-stained areas.' },
      { q: 'What if I’m not satisfied with the results?', a: 'Tell us within 7 days and we’ll re-clean the area. If you’re still not satisfied, you don’t pay for that area. That’s our 100% satisfaction guarantee.' },
      { q: 'How can I keep my carpets cleaner between visits?', a: 'Vacuum weekly with a HEPA vacuum, blot spills immediately (never rub), and add a no-shoes rule at entries. Protector application also dramatically extends results.' },
      { q: 'Do you offer maintenance plans?', a: 'Yes — recurring plans (quarterly or semi-annual) come with priority scheduling and discounted rates on every visit.' },
    ],
  },
];

export const BLOG_POSTS = [
  {
    slug: 'how-much-does-carpet-cleaning-cost-in-north-hollywood',
    title: 'How Much Does Carpet Cleaning Cost in North Hollywood? (2026 Price Guide)',
    excerpt: 'Real price ranges for carpet cleaning in North Hollywood and the surrounding Valley — what drives the cost, how city-by-city prices compare, and how to get the most value from every visit.',
    date: 'January 15, 2026',
    readTime: '6 min read',
    image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=1200&auto=format&fit=crop',
    content: [
      { p: 'If you’re comparing carpet cleaning quotes in North Hollywood, you’ve probably seen everything from “$59 whole house” flyers to $400+ estimates — and wondered what the real number is. Here’s the honest breakdown based on thousands of jobs across the San Fernando Valley.' },
      { h2: 'Average carpet cleaning prices in North Hollywood' },
      { p: 'For a typical 3-bedroom home, most {city} customers pay between $180 and $350 for a professional, truck-mounted steam cleaning. Per-room pricing usually lands like this:' },
      { table: { head: ['Item', 'Typical Price Range'], rows: [['Bedroom (up to 150 sq ft)', '$89 – $139'], ['Living room / large room', '$99 – $149'], ['Hallway', '$25 – $40'], ['Stairs (per step)', '$5 – $8'], ['Whole-home package (4+ rooms)', '$280 – $450']] } },
      { h2: 'What actually drives the price' },
      { ul: ['Size and room count — the biggest factor, though packages drop the per-room rate', 'Soil level — heavily soiled or long-uncleaned carpet needs pre-treatment and extra passes', 'Pet contamination — urine treatment ($30–$60 per area) is separate because it requires enzyme products and padding-level work', 'Stairs — priced per step because they take disproportionately long', 'Protector — Scotchgard adds $20–$35 per room and extends your results'] },
      { h2: 'Why the “$59 whole house” ads are a trap' },
      { p: 'Rock-bottom prices are bait: the company arrives, then upsells room-by-room, pre-treatment, deodorizer, and “deep scrub” until the bill triples. A legitimate company quotes a firm price after inspection — before work starts — and honors it.' },
      { h2: 'How North Hollywood compares to nearby cities' },
      { p: 'Prices are remarkably consistent across North Hollywood, Burbank, Van Nuys, and the surrounding cities — you shouldn’t see more than a 10% difference for the same job. What varies far more is quality: truck-mounted equipment versus portable machines, and certified technicians versus day labor.' },
      { h2: 'How to get the most value from your cleaning' },
      { ul: ['Bundle rooms — per-room price drops as room count rises', 'Clean annually instead of waiting until carpet looks bad — restoration costs more than maintenance', 'Add protector on high-traffic rooms only, like hallways and family rooms', 'Vacuum thoroughly before the crew arrives; it lets them spend time on extraction, not dry soil'] },
      { h2: 'The bottom line' },
      { p: 'Budget $180–$350 for a standard 3-bedroom home in North Hollywood, with firm quotes and no surprises from IQORA. Book a free on-site estimate and we’ll confirm your exact price before any work begins.' },
    ],
  },
];

export const ALL_SERVICES = [...SERVICES, ...SPECIALTY_SERVICES];

export const MAIN_PAGE_ROUTES = {
  home: '/',
  about: '/about-us',
  'cleaning-services': '/cleaning-services',
  'areas-we-serve': '/areas-we-serve',
  pricing: '/cleaning-services-pricing',
  reviews: '/our-reviews',
  portfolio: '/portfolio',
  faq: '/faq',
  contact: '/contact-us',
  blog: '/blog',
};

export const SERVICE_CITY_ROUTE_PREFIXES = {
  'carpet-cleaning': '/carpet-cleaning-services-in-',
  'upholstery-cleaning': '/upholstery-cleaning-services-in-',
  'tile-and-grout-cleaning': '/tile-and-grout-cleaning-services-in-',
};

export const SERVICE_MAIN_ROUTE_PATHS = {
  'carpet-cleaning': '/carpet-cleaning',
  'upholstery-cleaning': '/upholstery-cleaning',
  'tile-and-grout-cleaning': '/tile-and-grout-cleaning',
};

export const AREA_ROUTE_PREFIX = '/cleaning-services-in-';

const parentCitySlug = (CITIES.find((c) => c.isParent) || CITIES[0]).slug;

export const SERVICE_ROUTE_PATHS = Object.fromEntries(
  Object.entries(SERVICE_CITY_ROUTE_PREFIXES).map(([serviceId, prefix]) => [
    serviceId,
    `${prefix}${parentCitySlug}`,
  ])
);

export const SPECIALTY_ROUTE_PATHS = {
  'area-rug-cleaning': '/area-rug-cleaning-services',
  'mattress-cleaning': '/mattress-cleaning-services',
  'leather-couch-cleaning': '/leather-couch-cleaning-services',
  'scotchgard-protection': '/scotchgard-protection-services',
  'curtain-cleaning': '/curtain-cleaning-services',
};

export const getMainPagePath = (pageKey) => MAIN_PAGE_ROUTES[pageKey] || '/';
export const getServiceMainPath = (serviceId) => SERVICE_MAIN_ROUTE_PATHS[serviceId] || '/cleaning-services';
export const getServicePath = (serviceId) => SERVICE_ROUTE_PATHS[serviceId] || '/cleaning-services';
export const getServiceCityPath = (serviceId, citySlug) => {
  const prefix = SERVICE_CITY_ROUTE_PREFIXES[serviceId];
  const city = getCity(citySlug) || getParentCity();

  if (!prefix || !city) {
    return getServicePath(serviceId);
  }

  return `${prefix}${city.slug}`;
};
export const getSpecialtyPath = (specialtyId) => SPECIALTY_ROUTE_PATHS[specialtyId] || '/cleaning-services';

export const getService = (id) => SERVICES.find((s) => s.id === id);
export const getSpecialty = (id) => SPECIALTY_SERVICES.find((s) => s.id === id);
export const getCity = (slug) => CITIES.find((c) => c.slug === slug);
export const getParentCity = () => CITIES.find((c) => c.isParent);
export const getAreaPath = (citySlug) => `${AREA_ROUTE_PREFIX}${citySlug}`;
export const getAreaCityPage = (citySlug) => AREA_CITY_PAGES[citySlug] || null;
export const getBlogPost = (slug) => BLOG_POSTS.find((p) => p.slug === slug);

export const EXTRA_STATIC_ROUTES = [
  '/our-team',
  '/privacy-policy',
  '/terms-of-service',
  '/satisfaction-guarantee',
  '/cancellation-policy',
  '/accessibility-statement',
  ...Object.values(SERVICE_MAIN_ROUTE_PATHS),
];

export const PRERENDER_ROUTES = [
  ...Object.values(MAIN_PAGE_ROUTES),
  ...EXTRA_STATIC_ROUTES,
  ...SERVICES.flatMap((service) => CITIES.map((city) => getServiceCityPath(service.id, city.slug))),
  ...Object.keys(SPECIALTY_ROUTE_PATHS).map((specialtyId) => getSpecialtyPath(specialtyId)),
  ...CITIES.map((city) => getAreaPath(city.slug)),
  ...BLOG_POSTS.map((post) => `/blog/${post.slug}`),
];

export const KNOWN_ROUTES = [...new Set(PRERENDER_ROUTES)];

export const isKnownRoute = (pathname = '/') => {
  let path = String(pathname || '/').split('?')[0].split('#')[0];

  if (path !== '/' && path.endsWith('/')) {
    path = path.slice(0, -1);
  }

  return KNOWN_ROUTES.includes(path || '/');
};
