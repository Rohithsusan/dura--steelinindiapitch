/* ------------------------------------------------------------------
   ALL COPY LIVES HERE. Edit this file to change any text in the pitch.
   Facts about Steel in Style come from steelinstyle.in (December 2026).
   Anything not confirmed there is marked "to be confirmed" or "to be collected".
------------------------------------------------------------------- */

export const settings = {
  // Where the contact form goes. Fill in ONE of these before sharing the pitch.
  formEndpoint: '',   // e.g. a Formspree / Tally / own API URL that accepts a JSON POST
  contactEmail: '',   // e.g. 'hello@yourdomain.com' (opens the visitor's email app)
  bookingUrl: '',     // e.g. a Calendly or Google Calendar booking link
}

// tone: background the header takes on in that chapter (clear, mist, blue, navy, graphite)
export const chapters = [
  { id: 'opening', name: 'Opening', tone: 'clear' },
  { id: 'pitch', name: 'The pitch', tone: 'blue' },
  { id: 'understanding', name: 'Steel in Style today', tone: 'mist' },
  { id: 'opportunity', name: 'The opportunity', tone: 'blue' },
  { id: 'strategy', name: 'Brand strategy', tone: 'mist' },
  { id: 'identity', name: 'Brand identity', tone: 'navy' },
  { id: 'catalogue', name: 'Product catalogue', tone: 'mist' },
  { id: 'profile', name: 'Company profile', tone: 'navy' },
  { id: 'website', name: 'Website', tone: 'mist' },
  { id: 'touchpoints', name: 'Every touchpoint', tone: 'blue' },
  { id: 'deliverables', name: 'What Dura delivers', tone: 'mist' },
  { id: 'work', name: 'Our work', tone: 'navy' },
  { id: 'films', name: 'Films', tone: 'mist' },
  { id: 'journey', name: 'The journey', tone: 'graphite' },
  { id: 'why', name: 'Why Dura', tone: 'blue' },
  { id: 'closing', name: 'Start', tone: 'clear' },
]

export const opening = {
  title: 'A strong product deserves a stronger identity.',
  body: "Let's build a brand that reflects the quality, precision and potential behind Steel in Style.",
  kind: 'A brand transformation proposal',
  scroll: 'Explore the opportunity',
}

export const pitch = {
  title: 'Dura wants to rebuild how Steel in Style looks, speaks and sells.',
  body: 'This is our proposal to you. You make the furniture. We build the brand around it, in four connected parts.',
  note: 'Designs shown are concepts. Final work follows discovery and your approval.',
  parts: [
    { name: 'Brand strategy', text: 'Decide what Steel in Style stands for, and who it speaks to.', link: 'strategy', kind: 'strategy' },
    { name: 'Brand identity', text: 'A refined logo, colours, type and guidelines.', link: 'identity', kind: 'identity' },
    { name: 'Catalogue and profile', text: 'Sales material that dealers and buyers can use.', link: 'catalogue', kind: 'collateral' },
    { name: 'New website', text: 'A faster site that makes it easy to find a product and enquire.', link: 'website', kind: 'website' },
  ],
}

export const understanding = {
  title: 'There is more to a product than what meets the eye.',
  body: 'Behind every product is engineering, functionality and effort. The opportunity is to make that value visible through a stronger brand experience.',
  factsTitle: 'What the current website tells us',
  facts: [
    { k: 'Based in', v: 'Coimbatore, Tamil Nadu' },
    { k: 'Makes', v: 'Modular kitchens, wardrobes, office, hostel and cafeteria furniture, laser cut panels, custom fabrication' },
    { k: 'Works with', v: 'Laser cutting, rust-proofing, powder coating, 3D design, delivery and installation' },
    { k: 'Serves', v: 'Homes, offices, PGs and hostels, schools and colleges, hospitals, restaurants' },
  ],
  identityTitle: 'The identity today',
  identityText: 'A house, a pendant lamp and a pool of warm light. There is a good idea in here, and we want to keep it.',
}

export const opportunity = {
  title: 'From making products to building brand recognition.',
  body: 'The same kitchen, presented two ways. Drag the light across.',
  before: ['Visual style changes from page to page', 'Products shown with a photo and a line of text', 'No set layout for catalogue information', 'Brand name and tone vary', 'Digital experience built page by page'],
  after: ['One identity people recognise', 'One visual language everywhere', 'Products presented with intent', 'Information in a clear, repeatable order', 'A modern, connected digital experience'],
}

export const strategy = {
  title: 'First, define what the brand stands for.',
  body: 'Each answer supports the one above it. Once the stack is set, every design decision has something solid to rest on.',
  steps: [
    { name: 'Brand discovery', text: 'Your story, your people, your process. We listen before we draw.' },
    { name: 'Market and competitors', text: 'Who else is in the room, how they look and what they leave unsaid.' },
    { name: 'Target audience', text: 'Homeowners, architects, institutions and dealers each need a different proof.' },
    { name: 'Brand positioning', text: 'The one place in the market that Steel in Style can own.' },
    { name: 'Brand personality', text: 'How the brand behaves: its character, energy and manner.' },
    { name: 'Values and purpose', text: 'What stays true when products, prices and trends change.' },
    { name: 'Messaging and tone', text: 'What we say, in what order, in a voice that sounds like you.' },
  ],
  questionsTitle: 'Three questions we would start with',
  questionsNote: 'Each one comes from reading your current website.',
  questions: [
    { q: 'Which name leads?', a: 'The site uses Steel In Style, Saraswathy Steel Furniture and Saraswathi Steel Industries. One should carry the brand.' },
    { q: 'What is the material story?', a: 'Some pages describe stainless steel, others powder-coated CRCA steel. Both are strong. Buyers need to know which is which.' },
    { q: 'When does the story begin?', a: 'The About page mentions more than three decades, the year 2000 and a 2018 milestone. The right date is worth celebrating.' },
  ],
}

export const identity = {
  title: 'An identity people recognise before they read the name.',
  body: 'We develop a complete visual identity, not only a logo. This is one possible direction, drawn from the mark you already own.',
  conceptNote: 'Concept direction. The final identity follows discovery and your approval.',
  stages: [
    { name: 'Where it is today', text: 'House, lamp, chair, table, plant and room lines. Charming at full size, hard to read on a label.' },
    { name: 'Sketch', text: 'We explore what can go. The house stays. The lamp stays. The light stays.' },
    { name: 'Construct', text: 'Drawn on a grid with one line weight, like a single folded steel bar.' },
    { name: 'Refine', text: 'Two shapes. A steel frame and the light inside it.' },
    { name: 'Name it', text: 'Symbol and wordmark share the same weight, so they work together or alone.' },
  ],
  systemTitle: 'Try the system',
  surfaces: [
    { id: 'navy', name: 'Deep navy' }, { id: 'white', name: 'White' }, { id: 'steel', name: 'Brushed steel' }, { id: 'blue', name: 'Steel blue' },
  ],
  lockups: [
    { id: 'primary', name: 'Primary' }, { id: 'stacked', name: 'Stacked' }, { id: 'symbol', name: 'Symbol' }, { id: 'wordmark', name: 'Wordmark' },
  ],
  palette: [
    { name: 'Deep navy', hex: '#0B1F45', use: 'Primary' }, { name: 'Steel blue', hex: '#1D56D8', use: 'Primary' },
    { name: 'Brushed silver', hex: '#C3CCD8', use: 'Secondary' }, { name: 'White', hex: '#FFFFFF', use: 'Secondary' },
    { name: 'Lamp light', hex: '#EEBD64', use: 'Kept from today' },
  ],
  typeNote: 'Archivo, set wide for names and regular for information.',
  patternNote: 'The frame repeats into a pattern for laser cut panels, packaging and wallpapers.',
  imageNote: 'Imagery direction. Same photograph, neutral light, so steel looks like steel.',
  guidelinesNote: 'Brand guidelines record every rule: spacing, sizes, colour and use.',
  applicationsTitle: 'Then it goes to work',
}

export const catalogue = {
  title: 'Every product deserves a better presentation.',
  body: 'An editorial catalogue that dealers, architects and buyers can find their way through. Turn the pages.',
  note: 'Sample layouts using images and facts from steelinstyle.in. Items marked "to be confirmed" need your input.',
  outputs: [
    { name: 'Product catalogue design', text: 'One master layout system for every product.' },
    { name: 'Category structure', text: 'A clear section for each of your six ranges.' },
    { name: 'Digital PDF', text: 'Light, linked and easy to send on WhatsApp.' },
    { name: 'Print-ready artwork', text: 'Files set up for the press.' },
  ],
}

export const profile = {
  title: 'A company story worth presenting.',
  body: 'A profile you can hand to an architect, a college or a bank. Pick a section to see its page.',
  found: 'On your website', collect: 'To be collected',
  sections: [
    { name: 'Company introduction', img: 'kitchen-l', head: 'Steel furniture, made in Coimbatore.', points: ['Saraswathy Steel Furniture, Coimbatore', 'Furniture for homes, offices and institutions'], missing: ['Founding year', 'Founder story'] },
    { name: 'Vision and mission', img: 'wardrobe-wood', head: 'Everyday spaces, made inspiring.', points: ['Vision: timeless design, comfort and function', 'Mission: craftsmanship, good materials, lasting value'], missing: [] },
    { name: 'Manufacturing', img: 'factory', head: 'Cut, formed, coated, installed.', points: ['Laser cutting', 'Custom steel fabrication', 'Rust-proofing and powder coating'], missing: ['Machinery list', 'Monthly capacity'] },
    { name: 'Infrastructure', img: 'lockers', head: 'Inside the workshop.', points: [], missing: ['Factory floor area', 'Team size', 'Factory photography'] },
    { name: 'Product categories', img: 'laser', head: 'Six ranges. One material.', points: ['Kitchens and wardrobes', 'Office and laser cut designs', 'PG, hostel and cafeteria'], missing: [] },
    { name: 'Quality and processes', img: 'drawer', head: 'Protected before it is painted.', points: ['Rust-proofing before the powder coat', 'Warranty against manufacturing defects'], missing: ['Test standards', 'Certificates, if any'] },
    { name: 'Business strengths', img: 'pantry', head: 'Made to your measure.', points: ['Custom sizes, colours and finishes', '3D design and consultation', 'Delivery and installation'], missing: [] },
    { name: 'Market segments', img: 'office', head: 'From one home to a whole campus.', points: ['Homes and apartments', 'Offices, PGs and hostels', 'Schools, colleges, hospitals, restaurants'], missing: ['Projects you can name'] },
    { name: 'Contact', img: 'steel-kitchen', head: 'Come and see the steel.', points: ['Anna Nagar Extension, Neelikonampalayam, 641033', '+91 95663 95714'], missing: ['One official email address'] },
  ],
}

export const website = {
  title: 'A digital experience built around the value of your products.',
  body: 'Easier to look at, and easier to use. Visitors find a product faster and reach you in fewer steps.',
  tabs: [
    { id: 'home', name: 'Homepage', text: 'One clear promise, then straight into the six ranges.' },
    { id: 'category', name: 'Category page', text: 'Browse by layout and finish instead of scrolling one long page.' },
    { id: 'product', name: 'Product page', text: 'Photos, specifications and an enquiry button in one view.' },
  ],
  findingsTitle: 'What we noticed',
  findings: [
    { k: '10.9 MB', v: 'is what the main script weighs on the first visit, even compressed. On mobile data, that is a wait.' },
    { k: 'Banner headlines', v: 'are part of the image, so search engines and small screens cannot read them well.' },
    { k: 'The call button', v: 'in the contact section dials a different number from the one displayed. A quick fix worth making today.' },
  ],
  mapTitle: 'Recommended structure',
  map: [
    { name: 'Home', text: 'Brand introduction and highlights' }, { name: 'About us', text: 'Company story and capabilities' },
    { name: 'Products', text: 'Six structured categories' }, { name: 'Product details', text: 'Images, specifications, enquiry' },
    { name: 'Manufacturing', text: 'Factory, production, quality' }, { name: 'Applications', text: 'Homes, offices, institutions' },
    { name: 'Downloads', text: 'Catalogues and documents' }, { name: 'Contact', text: 'Enquiry forms and details' },
  ],
  improvements: ['Clear navigation', 'Browse by category', 'Detailed product pages', 'Mobile-first design', 'Fast loading', 'Clear enquiry paths', 'Search-friendly pages', 'Easy content updates'],
}

export const touchpoints = {
  title: 'One identity. Consistent everywhere.',
  body: 'Select any piece to see its part in the whole.',
  items: [
    { id: 'logo', name: 'Logo', text: 'The source. Every other piece takes its line weight and colour from here.' },
    { id: 'cards', name: 'Visiting cards', text: 'Often the first thing a dealer keeps.' },
    { id: 'letterhead', name: 'Letterheads', text: 'Quotations that look as considered as the furniture.' },
    { id: 'profile', name: 'Company profile', text: 'The full story for institutions and partners.' },
    { id: 'catalogue', name: 'Product catalogue', text: 'The range, in a clear and repeatable order.' },
    { id: 'label', name: 'Product labels', text: 'A steel tag that stays with the product for life.' },
    { id: 'carton', name: 'Packaging', text: 'Recognised at the door, before it is opened.' },
    { id: 'signage', name: 'Factory signage', text: 'The brand at its largest scale.' },
    { id: 'web', name: 'Website', text: 'Where most people will meet you first.' },
    { id: 'social', name: 'Social media', text: 'Templates that keep every post on brand.' },
    { id: 'slides', name: 'Presentations', text: 'Ready for the next client meeting.' },
  ],
}

export const deliverables = {
  title: 'What Dura will deliver',
  groups: [
    { name: 'Brand strategy', kind: 'strategy', items: ['Brand discovery and research', 'Positioning and differentiation', 'Brand purpose and values', 'Target audience', 'Brand personality', 'Messaging and tagline'] },
    { name: 'Brand identity', kind: 'identity', items: ['Logo design and variations', 'Colour palette', 'Typography system', 'Graphic elements', 'Visual language', 'Brand guidelines', 'Stationery design'] },
    { name: 'Communication and collateral', kind: 'collateral', items: ['Product catalogue', 'Company profile', 'Product labels and tags', 'Packaging design', 'Marketing creatives', 'Presentation templates', 'Digital brand assets', 'Brand and corporate films, with SDS Films'] },
    { name: 'Website design and revamp', kind: 'website', items: ['Website strategy and structure', 'UI/UX design', 'Homepage and inner pages', 'Product listing and detail pages', 'Responsive design', 'Enquiry and conversion experience', 'Development and deployment, subject to agreed scope'] },
  ],
}

// Images live in public/img/work. `size` sets the tile width in the grid.
export const work = {
  title: 'Brands we have already built.',
  body: 'Identities, company profiles and brochures by Dura. Open any project to see the pages.',
  projects: [
    { id: 'vatio', name: 'Vatio', kind: 'Brand identity', size: 'l' },
    { id: 'colour-crafts', name: 'Colour Crafts', kind: 'Brand identity', size: 'm', focus: '85% 50%' },
    { id: 'mizaj', name: 'Mizaj India', kind: 'Brand identity', size: 'm' },
    { id: 'heavenly-bites', name: 'Heavenly Bites', kind: 'Brand identity', size: 'l' },
    { id: 'saran', name: 'Saran', kind: 'Company profile', size: 's' },
    { id: 'ss-constructions', name: 'SS Constructions', kind: 'Company profile', size: 's' },
    { id: 'enerjoy', name: 'Enerjoy Solar', kind: 'Company profile', size: 's' },
    { id: 'riviera', name: 'Riviera Solutions', kind: 'Company profile', size: 's' },
    { id: 'vision-aqua', name: 'Vision Aqua Tech', kind: 'Company profile', size: 'p' },
    { id: 'relearn', name: 'Relearn School', kind: 'Brochure', size: 'w' },
    { id: 'sound-minds', name: 'Sound Minds', kind: 'Flyer and brochure', size: 'p', focus: 'top' },
  ],
}

// `host` is file (public/film/<id>.mp4), youtube or instagram; the last two need the `video` id from their link. Stills: public/img/film.
export const films = {
  title: 'We put brands on film too.',
  body: 'Dura makes brand films and corporate films in collaboration with SDS Films. Script, shoot, drone, edit and sound come from one crew.',
  partner: 'In collaboration with',
  list: [
    { id: 'asal', name: 'ASAL Aluminium Formwork', kind: 'Brand film', host: 'file', text: 'The people and the factory floor behind an aluminium formwork maker.' },
    { id: 'wellkinrim', name: 'Wellkinrim', kind: 'Corporate film', host: 'file', text: 'Engineering, testing and precision, told through the product.' },
    { id: 'thinkgas', name: 'THINK Gas', kind: 'Corporate film', host: 'youtube', video: 'KAOV5sMDWP8', text: 'A customer explains what changed after moving to piped natural gas.' },
    { id: 'vatio-solar', name: 'Vatio rooftop solar', kind: 'Project film', host: 'file', text: 'A 250 kW rooftop plant, followed on site and from the air.' },
    { id: 'qpo-story', name: 'QPO brand story', kind: 'Animated brand film', host: 'file', text: 'How a shared ride works, from the rider\'s side.' },
    { id: 'qpo-product', name: 'QPO product motion', kind: 'Animated product film', host: 'file', text: 'The same service, explained for drivers.' },
    { id: 'vee-aura', name: 'Vee Aura Interiors', kind: 'Interior film', host: 'instagram', video: 'DZUw5i8pGPw', text: 'A vertical walkthrough made for Instagram.' },
  ],
  ideaTitle: 'What we would film for Steel in Style',
  ideas: [
    { name: 'Corporate film', text: 'Laser cutting, powder coating and assembly, so buyers can see how the furniture is made.' },
    { name: 'Brand film', text: 'Finished kitchens, wardrobes and workspaces, with the people who use them.' },
    { name: 'Short reels', text: 'Cut from the same shoot for Instagram, WhatsApp and the new website.' },
  ],
}

export const journey = {
  title: 'The proposed journey',
  body: 'Five phases, in order. Durations are open until we agree the scope together. Type into any field to plan it live.',
  placeholder: 'To be agreed',
  phases: [
    { name: 'Discover', text: 'Research, discussion, business understanding and brand audit.', duration: '' },
    { name: 'Define', text: 'Positioning, brand strategy and creative direction.', duration: '' },
    { name: 'Design', text: 'Logo, visual identity and brand guidelines.', duration: '' },
    { name: 'Communicate', text: 'Catalogue, company profile and brand applications.', duration: '' },
    { name: 'Digitalise', text: 'Website UI/UX, development and launch.', duration: '' },
  ],
}

export const why = {
  title: "We don't just design how a brand looks. We build how it is recognised.",
  body: 'Dura is a brand-building system: strategy, identity, design and communication, in a defined process. Build the brand like you build the product, with clarity, precision and purpose.',
  principles: [
    { name: 'Strategy before aesthetics', text: 'We agree what it means before we decide how it looks.' },
    { name: 'Design with purpose', text: 'Every line, colour and word has a job to do.' },
    { name: 'Consistency across every touchpoint', text: 'From a two-inch label to a factory wall.' },
    { name: 'Brands built for long-term recognition', text: 'Made to last, like the steel it stands for.' },
  ],
}

export const closing = {
  title: "Let's build the next chapter of Steel in Style.",
  body: "Your products already have a purpose. Let's build a brand experience that makes people recognise their value.",
  start: 'Start the project', book: 'Book a conversation',
  line: 'Dura builds brands that stand strong.',
  footer: 'Dura. Brand Building System.',
  credit: 'Product photographs and the current logo belong to Steel in Style and come from steelinstyle.in. New Steel in Style designs shown are concepts by Dura. Client names, logos and films belong to their owners.',
}
