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
  footerBlurb: 'IQORA is a family-run cleaning company serving North Hollywood and the San Fernando Valley with expert carpet, upholstery, and tile & grout cleaning — eco-friendly products, honest pricing, and a satisfaction guarantee on every job. We speak English, Spanish, Hindi, and Punjabi.',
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
    note: 'Pomona’s historic homes and rentals trust IQORA for careful fiber-id testing and pet-safe carpet and upholstery cleaning.',
  },
  {
    slug: 'anaheim',
    name: 'Anaheim',
    note: 'Anaheim households — from the Colony to Anaheim Hills — count on us for allergen-friendly carpet cleaning and grout restoration.',
  },
  {
    slug: 'huntington-beach',
    name: 'Huntington Beach',
    note: 'Coastal living means sand and salt — our Huntington Beach crews specialize in deep carpet extraction and tile & grout cleaning that stands up to beach traffic.',
  },
  {
    slug: 'long-beach',
    name: 'Long Beach',
    note: 'From Bixby Knolls apartments to Naples Island homes, Long Beach customers trust our eco-certified carpet, rug, and tile cleaning.',
  },
  {
    slug: 'torrance',
    name: 'Torrance',
    note: 'Torrance families and South Bay offices book our same-week appointments for pet-safe carpet cleaning and gleaming tile floors.',
  },
  {
    slug: 'santa-monica',
    name: 'Santa Monica',
    note: 'Santa Monica’s beachside apartments and boutiques need discreet, fast-drying cleaning — our low-moisture methods deliver exactly that.',
  },
  {
    slug: 'los-angeles',
    name: 'Los Angeles',
    isParent: true,
    note: 'Our home base. From Hollywood apartments to Westside family homes, we clean carpets, upholstery, and tile across the city every week.',
  },
  {
    slug: 'pasadena',
    name: 'Pasadena',
    note: 'From Old Pasadena businesses to Craftsman-era homes, we use heritage-safe methods on every floor and fabric.',
  },
  {
    slug: 'santa-clarita',
    name: 'Santa Clarita',
    note: 'Santa Clarita’s family homes and new builds rely on us for whole-home carpet packages and grout sealing, usually within the same week.',
  },
  {
    slug: 'thousand-oaks',
    name: 'Thousand Oaks',
    note: 'Thousand Oaks families refer us again and again for detail-obsessed upholstery care and deep carpet cleaning in the Conejo Valley.',
  },
  {
    slug: 'beverly-hills',
    name: 'Beverly Hills',
    note: 'Beverly Hills estates and designer interiors receive white-glove care — from fine upholstery and delicate rugs to stone-safe tile cleaning.',
  },
  {
    slug: 'west-hollywood',
    name: 'West Hollywood',
    note: 'WeHo apartments, showrooms, and restaurants book us for discreet, after-hours carpet and upholstery cleaning that never interrupts business.',
  },
  {
    slug: 'culver-city',
    name: 'Culver City',
    note: 'From downtown lofts to studio offices, Culver City homes and businesses trust our eco-certified, fragrance-free cleaning.',
  },
  {
    slug: 'glendale',
    name: 'Glendale',
    note: 'Serving Glendale families and businesses — from the Americana corridor to the Verdugo Woodlands — with eco-certified cleaning products.',
  },
  {
    slug: 'burbank',
    name: 'Burbank',
    note: 'From Media District studios to Magnolia Park bungalows, Burbank homes and offices trust IQORA for fast-drying, low-moisture cleaning.',
  },
];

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
export const getBlogPost = (slug) => BLOG_POSTS.find((p) => p.slug === slug);

export const PRERENDER_ROUTES = [
  ...Object.values(MAIN_PAGE_ROUTES),
  ...SERVICES.flatMap((service) => CITIES.map((city) => getServiceCityPath(service.id, city.slug))),
  ...Object.keys(SPECIALTY_ROUTE_PATHS).map((specialtyId) => getSpecialtyPath(specialtyId)),
  ...CITIES.map((city) => getAreaPath(city.slug)),
  ...BLOG_POSTS.map((post) => `/blog/${post.slug}`),
];
