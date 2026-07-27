export const business = {
  name: "DEV ASSOCIATES",
  tagline: "Interior & Architecture Studio",
  phone: "099252 30137",
  phoneHref: "tel:+919925230137",
  whatsappHref: "https://wa.me/919925230137",
  address: "SF/11, Devpriya Complex, Motera Stadium Rd, Motera, Ahmedabad, Gujarat 380005",
  hours: "Mon – Sat, 10:00 AM – 8:00 PM",
  instagramHref: "https://www.instagram.com/devassociate_interiors",
  rating: 5.0,
  reviewCount: 16,
  serviceAreas: [
    "Ahmedabad",
    "Gandhinagar",
    "Motera",
    "SG Highway",
    "Bopal",
    "Satellite",
    "Science City",
    "Chandkheda",
  ],
} as const;

export const navLinks = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "services", label: "Services" },
  { id: "process", label: "Process" },
  { id: "portfolio", label: "Portfolio" },
  { id: "reviews", label: "Reviews" },
  { id: "faq", label: "FAQ" },
  { id: "contact", label: "Contact" },
] as const;

export const services = [
  {
    title: "Interior Design",
    description:
      "Bespoke residential and commercial interiors, from concept moodboards to finished spaces, tailored to how you actually live and work.",
  },
  {
    title: "Architecture",
    description:
      "Complete architectural planning and design for new builds and renovations, balancing structure, light, and long-term liveability.",
  },
  {
    title: "Civil Contracting",
    description:
      "End-to-end civil execution handled by our own on-ground team, so design intent survives all the way to handover.",
  },
  {
    title: "Furniture & Furnishing",
    description:
      "Custom furniture manufacturing and curated furnishing, built to match your interior's exact material and finish palette.",
  },
  {
    title: "Flooring & Finishes",
    description:
      "Premium flooring, false ceiling, and finish detailing that carries the luxury feel through every surface of the room.",
  },
  {
    title: "Painting & Decor",
    description:
      "Considered colour, texture, and decorative work that ties every room back to a single, cohesive design language.",
  },
] as const;

export const process = [
  {
    step: "01",
    title: "Consultation",
    description:
      "We visit your site, understand your brief, budget, and lifestyle, and align on a shared design vision.",
  },
  {
    step: "02",
    title: "Design",
    description:
      "Detailed layouts, 3D renders, and material boards are presented and refined until every detail feels right.",
  },
  {
    step: "03",
    title: "Execution",
    description:
      "Our in-house civil and furniture teams bring the design to life, with regular site reviews and quality checks.",
  },
  {
    step: "04",
    title: "Handover",
    description:
      "A final walkthrough, styling touch-ups, and a move-in ready space, backed by our post-handover support.",
  },
] as const;

export const stats = [
  { value: 16, suffix: "+", label: "Years of Experience" },
  { value: 200, suffix: "+", label: "Projects Completed" },
  { value: 150, suffix: "+", label: "Happy Clients" },
] as const;

export const founder = {
  name: "Sandeep Raval",
  role: "Founder & Principal Designer, DEV ASSOCIATES",
  quote:
    "Good design should feel effortless to live in. My job is to make the complicated parts invisible, so what's left is a space you genuinely love coming home to.",
  bio:
    "With years of hands-on experience across residential and commercial interiors, civil execution, and architecture, Sandeep leads DEV ASSOCIATES with a philosophy that blends artistry with practicality, delivering spaces that are as functional as they are beautiful.",
} as const;

export const reviews = [
  {
    name: "Rahul Varshney",
    meta: "Local Guide · 123 reviews",
    text: "Have consulted for my new project can say the service and knowledge of owner is awesome. Desired designed was fulfilled and cost effective. Highly recommend for home interior and civil projects.",
  },
  {
    name: "Asok Varma",
    meta: "Google Review",
    text: "Excellent work and elegant design good team work well behave staff I recommended for best cost and effective interior work.",
  },
  {
    name: "Chetan Patel",
    meta: "Local Guide · 88 reviews",
    text: "They are running with advance design & decorative items. Well behave staff and ontime delivery. Reliable & stable firm in interior word.",
  },
  {
    name: "Himansu Vishwakarma",
    meta: "Google Review",
    text: "Good knowledge with good team work I am really happy to done my interior of my 4BHK flat it's really recommended for others.",
  },
  {
    name: "Neeraj Agrawal",
    meta: "10 reviews · 6 photos",
    text: "Best service and excellent design provided. Recommended for best and cost effective interior work.",
  },
  {
    name: "Parth Patel",
    meta: "Google Review",
    text: "Excellent Work, Superior Quality, Affordable price and Best interior design.",
  },
  {
    name: "Prajapati Vinod",
    meta: "Google Review",
    text: "Very nice designing and approach with swift execution. Whole renovation was completed within the time frame.",
  },
  {
    name: "Kalpesh Dave",
    meta: "4 reviews",
    text: "Excellent work and outstanding guidance in selecting the wall colours, laminate sheets, lighting, pop work and furniture design. The colour combinations and furniture layout were thoughtfully planned to make the best use of available space.",
  },
  {
    name: "Dave Harsh",
    meta: "Google Review",
    text: "An interior designer who blends artistry with practicality. His designs are not only beautiful but deeply functional. Beyond his craft, he is a gentleman of values and sincerity.",
  },
] as const;

export const portfolio = [
  {
    title: "Contemporary Living Room",
    category: "Residential Interior",
    description:
      "A layered lounge built around a deep sectional sofa, flowing curtains, and a sculpted wood coffee table for easy, everyday living.",
    image: "/images/living-room.webp",
  },
  {
    title: "Serene Master Bedroom",
    category: "Residential Interior",
    description:
      "A calm, hotel-like retreat with a textured geometric accent wall, warm wood panelling, and soft ambient lighting.",
    image: "/images/master-bedroom.webp",
  },
  {
    title: "Modern Kitchen & Dining",
    category: "Residential Interior",
    description:
      "An open kitchen and dining layout finished with sleek modular cabinetry, statement pendant lighting, and a slatted wood partition.",
    image: "/images/kitchen.webp",
  },
  {
    title: "Private Home Office",
    category: "Residential Interior",
    description:
      "A quiet, focused work corner framed by a live-green partition wall and warm wood tones, tucked neatly into the home.",
    image: "/images/office-suite.webp",
  },
  {
    title: "Boutique Office Reception",
    category: "Commercial Interior",
    description:
      "Frosted glass cabins, marble flooring, and a warm wood reception counter designed to make the right first impression.",
    image: "/images/boutique.webp",
  },
  {
    title: "Statement Entrance",
    category: "Architecture",
    description:
      "A textured wood pivot door opening onto a backlit display niche, setting the tone the moment you step inside.",
    image: "/images/facade.webp",
  },
] as const;

export const faqs = [
  {
    question: "Which areas do you serve?",
    answer:
      "We work across Ahmedabad and nearby areas including Gandhinagar, Motera, SG Highway, Bopal, Satellite, Science City, and Chandkheda, for both residential and commercial projects.",
  },
  {
    question: "How long does a typical interior project take?",
    answer:
      "A standard 2–4 BHK home typically takes 60–120 days from design freeze to handover, depending on scope. Commercial and larger projects are scoped individually after the first site visit.",
  },
  {
    question: "What is the process to get started?",
    answer:
      "It starts with a free on-site consultation, where we understand your space, brief, and budget. From there we move to design, a detailed quote, and then execution once you approve the plan.",
  },
  {
    question: "Do you offer both design and execution?",
    answer:
      "Yes. DEV ASSOCIATES handles interior design, architecture, and civil execution in-house, including furniture, flooring, and painting, so you deal with a single accountable team from start to finish.",
  },
  {
    question: "What is your pricing like?",
    answer:
      "Pricing depends on the scope, materials, and finish level you choose. We provide a transparent, itemised quote after the first consultation, with options across different budgets.",
  },
  {
    question: "Do you provide post-handover support?",
    answer:
      "Yes, we offer post-handover support for snags, touch-ups, and finish-related queries, so your space continues to look and function as intended well after move-in.",
  },
] as const;
