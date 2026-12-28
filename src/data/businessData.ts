export interface ServiceDiscipline {
  id: 'civil' | 'carpentry' | 'mep';
  index: string;
  title: string;
  shortTitle: string;
  summary: string;
  imagePath: string;
  imageAlt: string;
  deliverables: string[];
  residentialFocus: string;
  commercialFocus: string;
}

export interface ExecutionStage {
  id: string;
  step: string;
  title: string;
  tradesCoordinated: string;
  description: string;
  clientBenefit: string;
}

export const BUSINESS_INFO = {
  name: 'NJS Infra Projects',
  tagline: 'Engineering Infrastructure. Crafting Exceptional Spaces.',
  serviceRegions: [
    'Dombivli',
    'Thane',
    'Kalyan',
    'Navi Mumbai',
    'Mumbai Metropolitan Region (MMR)',
  ],
  address:
    '1st Floor, Flat No. 109, Fresca Wing D, 16th Street, Multilevel Parking, Palava City Phase 2, Kalyan, Thane, Maharashtra 421204',
  gstin: '27BMKPS5211G1ZY',
  workingHours: {
    days: 'Mon–Sat',
    time: '9:30 AM – 7:00 PM',
  },
  phones: [
    {display: '+91 9167495235', href: 'tel:+919167495235', waNumber: '919167495235'},
    {display: '+91 8080087771', href: 'tel:+918080087771', waNumber: '918080087771'},
  ],
  email: 'njsinfraprojects9@gmail.com',
  instagramHandle: '@njsinfraprojects9',
  instagramUrl: 'https://www.instagram.com/njsinfraprojects9/',
  aboutOverview:
    'NJS Infra Projects is a Dombivali- and Mumbai-based civil and interior contracting firm delivering integrated turnkey solutions for residential and commercial spaces. Instead of coordinating with separate civil workers, carpenters, electricians, and plumbers, clients rely on NJS Infra Projects as a single-point execution partner—managing every stage from structural modification to final interior handover.',
} as const;

export const HERO_IMAGE = {
  src: '/images/hero_turnkey_interior_1794825954526.webp',
  alt: 'Completed turnkey residential and commercial interior featuring travertine vitrified flooring, custom walnut paneling, gypsum ceiling, and warm LED profile lighting',
};

export const KEY_CAPABILITIES = [
  {
    index: '01',
    label: 'Execution Model',
    value: 'Single-Point Turnkey',
    detail: 'One accountable partner from structural work to handover',
  },
  {
    index: '02',
    label: 'Project Sectors',
    value: 'Residential & Commercial',
    detail: 'Apartments, villas, executive offices, and retail spaces',
  },
  {
    index: '03',
    label: 'Core Disciplines',
    value: 'Civil · Carpentry · MEP',
    detail: 'In-house coordination across masonry, joinery, and utilities',
  },
  {
    index: '04',
    label: 'Service Territory',
    value: 'Dombivli to MMR',
    detail: 'Dombivli, Thane, Kalyan, Navi Mumbai & Mumbai Metro',
  },
] as const;

export const SERVICE_DISCIPLINES: ServiceDiscipline[] = [
  {
    id: 'civil',
    index: '01',
    title: 'Civil & Interior Finishing Work',
    shortTitle: 'Civil & Finishing',
    summary:
      'Foundational structural alterations, waterproofing integrity, precision flooring, false ceilings, and smooth architectural wall surfaces built for long-term durability.',
    imagePath: '/images/service_civil_finishing_1794825954492.webp',
    imageAlt:
      'Modern interior showcasing mirror-polished vitrified marble tiling, smooth POP punning walls, and layered gypsum false ceiling',
    deliverables: [
      'Structural masonry',
      'RCC modifications',
      'Waterproofing',
      'Vitrified and marble tiling',
      'Gypsum and grid false ceilings',
      'POP punning',
      'On-site carpentry & furniture work',
      'Interior and exterior painting',
    ],
    residentialFocus:
      'Layout wall modifications, bathroom & terrace waterproofing, Italian marble or large-format vitrified flooring, cove gypsum ceilings, and zero-wave POP punning.',
    commercialFocus:
      'Core-and-shell civil prep, acoustic grid ceilings, high-traffic commercial vitrified tiling, fire-rated partitions, and durable exterior/interior paint systems.',
  },
  {
    id: 'carpentry',
    index: '02',
    title: 'Furniture & Carpentry Work',
    shortTitle: 'Furniture & Carpentry',
    summary:
      'Precision-built modular and custom woodwork engineered to exact site measurements—combining ergonomic utility, clean joinery, and refined material finishes.',
    imagePath: '/images/service_custom_carpentry_1794825955025.webp',
    imageAlt:
      'Custom modular kitchen, fluted timber acoustic wall paneling, TV console, and floor-to-ceiling wardrobes',
    deliverables: [
      'Custom modular kitchens',
      'Sliding and hinged wardrobes',
      'TV units',
      'Executive office desks',
      'Modular workstations',
      'Acoustic wall paneling',
      'Flush doors',
    ],
    residentialFocus:
      'Bespoke modular kitchens, space-saving sliding and hinged wardrobes, living room TV consoles, flush doors, and warm timber wall paneling.',
    commercialFocus:
      'Ergonomic modular workstations, custom executive office desks, conference room acoustic wall paneling, reception counters, and heavy-duty flush doors.',
  },
  {
    id: 'mep',
    index: '03',
    title: 'Electrical & MEP Work',
    shortTitle: 'Electrical & MEP',
    summary:
      'Safe, concealed mechanical, electrical, and plumbing infrastructure integrated seamlessly behind walls and ceilings before finishing work begins.',
    imagePath: '/images/service_electrical_mep_clean_1794825970188.webp',
    imageAlt:
      'Commercial boardroom showing recessed architectural COB spotlights, linear LED profile lighting, and concealed HVAC diffusers',
    deliverables: [
      'Concealed electrical wiring',
      'Distribution board (DB) setup',
      'Architectural COB and LED profile lighting',
      'HVAC ducting coordination',
      'Concealed sanitary plumbing',
    ],
    residentialFocus:
      'Load-balanced DB setup, concealed copper wiring, layered warm COB & LED profile lighting, split/VRV AC piping, and leak-tested concealed plumbing.',
    commercialFocus:
      'Three-phase DB panels, structured workstation power routing, continuous linear LED profile lighting, HVAC ducting coordination, and commercial restroom MEP.',
  },
];

export const EXECUTION_STAGES: ExecutionStage[] = [
  {
    id: 'stage-1',
    step: 'Stage 01',
    title: 'Structural & Civil Foundation',
    tradesCoordinated: 'Masonry, RCC & Waterproofing Teams',
    description:
      'Site survey, demolition where required, structural masonry, RCC modifications, and multi-coat waterproofing across wet areas before any utility chasing begins.',
    clientBenefit:
      'Prevents dampness, cracks, and misaligned walls before finishes are ordered.',
  },
  {
    id: 'stage-2',
    step: 'Stage 02',
    title: 'Concealed Electrical & MEP Rough-In',
    tradesCoordinated: 'Electricians, Plumbers & HVAC Technicians',
    description:
      'Conduit routing for concealed electrical wiring, distribution board (DB) positioning, concealed sanitary plumbing lines, pressure testing, and HVAC ducting coordination.',
    clientBenefit:
      'Eliminates post-painting wall chipping by locking utility routes prior to plastering and ceilings.',
  },
  {
    id: 'stage-3',
    step: 'Stage 03',
    title: 'False Ceilings, Flooring & Carpentry',
    tradesCoordinated: 'POP Artisans, Tilers & Master Carpenters',
    description:
      'Vitrified and marble tiling, gypsum and grid false ceilings, POP punning, followed by fabrication and installation of modular kitchens, wardrobes, workstations, acoustic paneling, and flush doors.',
    clientBenefit:
      'Zero friction between ceiling heights, lighting cutouts, and floor-to-ceiling carpentry tolerances.',
  },
  {
    id: 'stage-4',
    step: 'Stage 04',
    title: 'Architectural Lighting, Paint & Handover',
    tradesCoordinated: 'Lighting, Painting & Quality Inspection',
    description:
      'Final interior and exterior painting coats, architectural COB and LED profile light installation, sanitary fixture mounting, hardware alignment, and thorough snag clearance.',
    clientBenefit:
      'Single-point final inspection and ready-to-occupy residential or commercial handover.',
  },
];

export type GalleryCategory =
  | 'Residential Interiors'
  | 'Healthcare & Clinical'
  | 'Retail & Hospitality'
  | 'Office Interiors';

export interface GalleryProject {
  id: string;
  index: string;
  title: string;
  category: GalleryCategory;
  scopeSummary: string;
  highlights: string;
  imagePath: string;
  imageAlt: string;
}

export const PROJECT_GALLERY: GalleryProject[] = [
  {
    id: 'res-modular-kitchen',
    index: '01',
    title: 'U-Shaped Modular Kitchen & Quartz Countertops',
    category: 'Residential Interiors',
    scopeSummary: 'Modular Carpentry · Concealed Plumbing · Dado & Marble Tiling',
    highlights:
      'Matte charcoal lower cabinetry with copper G-profile handles, high-gloss overhead units, backlit display niche, quartz counters, concealed gas/water lines, and vitrified dado cladding.',
    imagePath: '/assets/aistudio/WhatsApp_Image_2026-11-12_at_1.57.26_PM_a3444b3b.webp',
    imageAlt:
      'Completed U-shaped modular kitchen with white quartz countertops, charcoal drawers with copper profiles, and marble-finish flooring',
  },
  {
    id: 'res-luxury-bathroom',
    index: '02',
    title: 'Black & Gold Marble-Clad Turnkey Bathroom',
    category: 'Residential Interiors',
    scopeSummary: 'Waterproofing · Concealed Sanitary MEP · Glass Partition',
    highlights:
      'Multi-coat waterproofing, floor-to-ceiling black-gold veined porcelain wall cladding, frameless toughened glass shower enclosure, backlit round vanity mirror, and matte black fixtures.',
    imagePath: '/assets/aistudio/WhatsApp_Image_2026-11-12_at_1.57.24_PM_397f600e.webp',
    imageAlt:
      'Luxury turnkey bathroom featuring black-and-gold marble-vein tiling, frameless glass shower partition, backlit mirror, and matte black sanitaryware',
  },
  {
    id: 'res-dining-geometric-shelf',
    index: '03',
    title: 'Dining Hall, Geometric Shelving & Onyx Ceiling',
    category: 'Residential Interiors',
    scopeSummary: 'Gypsum False Ceiling · Bespoke Credenza · LED Profile Lighting',
    highlights:
      'Backlit alabaster ceiling recess with recessed warm cove, custom geometric floating LED shelf assembly, fluted grey sideboard credenza, and book-matched stone feature wall.',
    imagePath: '/assets/aistudio/WhatsApp_Image_2026-11-12_at_1.57.28_PM_54eae969.webp',
    imageAlt:
      'Finished residential dining space with backlit ceiling recess, geometric illuminated wall shelving, and fluted credenza',
  },
  {
    id: 'res-tinted-glass-wardrobe-bedroom',
    index: '04',
    title: 'Master Suite with Tinted Glass Sliding Wardrobe',
    category: 'Residential Interiors',
    scopeSummary: 'Sliding Wardrobe Carpentry · Fluted Wall Paneling · Cove Ceiling',
    highlights:
      'Floor-to-ceiling tinted glass and timber sliding wardrobe, vertical fluted timber columns framing a backlit marble backdrop, chevron upholstered headboard, and perimeter cove ceiling.',
    imagePath: '/assets/aistudio/WhatsApp_Image_2026-11-12_at_1.57.16_PM_86c48dbc.webp',
    imageAlt:
      'Master bedroom with tinted glass sliding wardrobe, fluted timber wall columns, marble backdrop, and cove ceiling lighting',
  },
  {
    id: 'res-curved-cove-bedroom',
    index: '05',
    title: 'Curved Cove False Ceiling & Full-Wall Wardrobe',
    category: 'Residential Interiors',
    scopeSummary: 'POP & Gypsum Ceiling · Loft Carpentry · Backlit Marble Wall',
    highlights:
      'Sculpted oval gypsum false ceiling with warm amber cove and continuous LED profile strip, glossy white wardrobe with overhead timber lofts, and geometric upholstered bed back.',
    imagePath: '/assets/aistudio/WhatsApp_Image_2026-11-12_at_1.57.29_PM__1__bb81e39c.webp',
    imageAlt:
      'Master bedroom with curved cove false ceiling, white gloss wardrobe with wood lofts, and backlit marble feature wall',
  },
  {
    id: 'res-living-tray-ceiling',
    index: '06',
    title: 'Contemporary Living Lounge & Mirror Tray Ceiling',
    category: 'Residential Interiors',
    scopeSummary: 'False Ceiling & Mirror Inlay · Italian-Finish Tiling · HVAC Coordination',
    highlights:
      'Layered tray false ceiling accented with beveled mirror border, concealed split AC electrical & drain routing, recessed COB downlights, and seamless marble-look vitrified flooring.',
    imagePath: '/assets/aistudio/WhatsApp_Image_2026-11-12_at_1.57.25_PM_fb5c41fb.webp',
    imageAlt:
      'Living room interior with mirror-bordered tray false ceiling, concealed AC coordination, and polished marble-finish flooring',
  },
  {
    id: 'res-villa-living-hall',
    index: '07',
    title: 'Villa Living Room & Perimeter Cove Execution',
    category: 'Residential Interiors',
    scopeSummary: 'Textured Plaster · Cove Lighting · Large-Format Tiling',
    highlights:
      'Double-height textured interior wall finishing, continuous warm perimeter ceiling cove lighting, black-framed fenestration coordination, and large-format matte porcelain floor tiling.',
    imagePath: '/assets/aistudio/WhatsApp_Image_2026-11-12_at_1.57.31_PM_da855cd7.webp',
    imageAlt:
      'Modern villa living room with perimeter cove lighting, large-format floor tiles, black-framed windows, and pendant fixtures',
  },
  {
    id: 'res-staircase-gallery',
    index: '08',
    title: 'Duplex Staircase 3D Paneling & Molded Gallery',
    category: 'Residential Interiors',
    scopeSummary: '3D Wall Paneling · Stone Stair Treads · Decorative Lighting',
    highlights:
      'Custom hexagonal 3D geometric wall reliefs opposite framed marble-vein moldings, fluted stone staircase risers and treads, recessed warm ceiling box, and chandelier electrical drop.',
    imagePath: '/assets/aistudio/WhatsApp_Image_2026-11-12_at_1.57.17_PM__1__2203135a.webp',
    imageAlt:
      'Duplex staircase featuring hexagonal 3D wall panels, framed marble-vein moldings, and stone stair treads',
  },
  {
    id: 'res-backlit-onyx-divider',
    index: '09',
    title: 'Backlit Onyx & Walnut Vertical Display Divider',
    category: 'Residential Interiors',
    scopeSummary: 'On-Site Carpentry · Translucent Onyx Shelves · Concealed LED',
    highlights:
      'Full-height walnut-veneer vertical display partition integrated with illuminated translucent onyx shelving, dark lacquered glass backing, and flush floor-to-ceiling joinery.',
    imagePath: '/assets/aistudio/WhatsApp_Image_2026-11-12_at_1.57.26_PM__1__b2056fb3.webp',
    imageAlt:
      'Floor-to-ceiling walnut vertical display unit with backlit translucent onyx shelves in a living room',
  },
  {
    id: 'res-molded-living-wall',
    index: '10',
    title: 'Wall Molding Panels & Architectural Sconce Wiring',
    category: 'Residential Interiors',
    scopeSummary: 'POP Punning & Moldings · Concealed Electrical · Marble Flooring',
    highlights:
      'Zero-wave POP punning with precision geometric wall frame moldings, two-tone velvet-finish interior painting, concealed linear sconce wiring points, and Italian marble skirting.',
    imagePath: '/assets/aistudio/WhatsApp_Image_2026-11-12_at_1.57.32_PM_43bd369d.webp',
    imageAlt:
      'Living room wall finished with custom POP moldings, concealed linear wall sconces, and marble flooring',
  },
  {
    id: 'res-matte-curved-wardrobe',
    index: '11',
    title: 'Matte White Wardrobe with Curved Wood Alcove',
    category: 'Residential Interiors',
    scopeSummary: 'Bespoke Joinery · Flush Door Cladding · Linear Ceiling LEDs',
    highlights:
      'Handleless matte white wardrobe engineered with CNC-curved wood-veneer bottom reveals, overhead passage loft, flush laminate-clad door, and triple linear LED ceiling strips.',
    imagePath: '/assets/aistudio/WhatsApp_Image_2026-11-12_at_1.57.30_PM__1__e69848b9.webp',
    imageAlt:
      'Custom matte white bedroom wardrobe with curved timber alcove cutouts, overhead loft, and linear ceiling LEDs',
  },
  {
    id: 'res-minimalist-vanity-bedroom',
    index: '12',
    title: 'Fluted Paneling, Oval Vanity & Molded Headboard Wall',
    category: 'Residential Interiors',
    scopeSummary: 'On-Site Carpentry · Fluted Wall Panels · Cove & Spot Lighting',
    highlights:
      'Bespoke curved oval open shelf above a floating curved dresser drawer, white fluted wall backdrop, backlit marble headboard panel, and classic molded accent wall.',
    imagePath: '/assets/aistudio/WhatsApp_Image_2026-11-12_at_1.57.31_PM__1__e158dae8.webp',
    imageAlt:
      'Bedroom featuring custom oval wall shelf, floating vanity drawer, vertical fluted paneling, and wall moldings',
  },
  {
    id: 'res-fluted-sliding-partition',
    index: '13',
    title: 'Fluted Sliding Partition & Arched Glass Door',
    category: 'Residential Interiors',
    scopeSummary: 'Custom Partition Carpentry · Fluted Glass Door · POP Medallion',
    highlights:
      'Full-height fluted white & black sliding partition with recessed pocket shelving, custom arched fluted-glass timber door, floating TV console, and ornate POP ceiling medallion.',
    imagePath: '/assets/aistudio/WhatsApp_Image_2026-11-12_at_1.57.17_PM_8de5b337.webp',
    imageAlt:
      'Custom fluted sliding partition door with built-in open shelving, arched glass door, and marble-finish flooring',
  },
  {
    id: 'res-bedroom-tv-marble-wall',
    index: '14',
    title: 'Bedroom Suite with Backlit TV Niche & Grooved Door',
    category: 'Residential Interiors',
    scopeSummary: 'Turnkey Interior · Custom TV Console · Architectural Lighting',
    highlights:
      'Integrated bedroom suite combining a backlit marble headboard panel, custom TV wall unit with illuminated display shelves, grooved white flush door, and overhead storage.',
    imagePath: '/assets/aistudio/WhatsApp_Image_2026-11-12_at_1.57.30_PM_41b67464.webp',
    imageAlt:
      'Finished bedroom interior showing backlit marble wall, floating TV console, grooved flush door, and cove ceiling',
  },
  {
    id: 'res-sculpted-gypsum-ceiling',
    index: '15',
    title: 'Multi-Tier Curved Gypsum & Profile Ceiling',
    category: 'Residential Interiors',
    scopeSummary: 'Gypsum False Ceiling · Linear LED Profile · COB Spotlights',
    highlights:
      'Double-layered curved gypsum ceiling drop finished in smooth POP punning, fitted with continuous recessed linear LED profile channel, warm indirect cove, and COB downlights.',
    imagePath: '/assets/aistudio/WhatsApp_Image_2026-11-12_at_1.57.29_PM_39b4510f.webp',
    imageAlt:
      'Close-up of curved multi-tier gypsum false ceiling with warm indirect cove and continuous LED profile lighting',
  },
  {
    id: 'res-fluted-glass-shutter',
    index: '16',
    title: 'Fluted Glass & High-Gloss Acrylic Wardrobe Detail',
    category: 'Residential Interiors',
    scopeSummary: 'Precision Carpentry · Aluminum Profile Frames · Soft-Close Hardware',
    highlights:
      'Fine joinery execution pairing high-gloss acrylic wardrobe shutters with dark anodized aluminum framing and vertical fluted glass panels fitted with soft-close channels.',
    imagePath: '/assets/aistudio/WhatsApp_Image_2026-11-12_at_1.57.27_PM_7d83910e.webp',
    imageAlt:
      'Detail of custom sliding wardrobe door with fluted glass, glossy acrylic finish, and bronze-toned aluminum frame',
  },
  {
    id: 'diag-lab-workstation',
    index: '17',
    title: 'Diagnostic Lab Workbench & Cabinetry',
    category: 'Healthcare & Clinical',
    scopeSummary: 'Civil Tiling · Modular Carpentry · Electrical & Grid Ceiling',
    highlights:
      'Full-height vitrified wall tiling, black granite lab counters, custom glass-shutter upper storage, modular drawers, acoustic grid false ceiling, and multi-circuit power outlets.',
    imagePath: '/assets/aistudio/WhatsApp_Image_2026-11-16_at_6.30.01_PM_3b411ad7.webp',
    imageAlt:
      'Completed diagnostic laboratory interior with grid false ceiling, recessed LED lights, granite counter, and modular wall cabinets',
  },
  {
    id: 'healthcare-reception',
    index: '18',
    title: 'Diagnostic Centre Reception & Waiting Hall',
    category: 'Healthcare & Clinical',
    scopeSummary: 'Turnkey Civil · Gypsum Ceiling · MEP & Custom Reception Desk',
    highlights:
      'Seamless gypsum false ceiling with recessed downlights, cassette AC coordination, fluted wood reception counter, backlit wall signage, and large-format vitrified flooring.',
    imagePath: '/assets/aistudio/WhatsApp_Image_2026-11-16_at_6.30.01_PM__1__a5e18e5a.webp',
    imageAlt:
      'Completed medical centre waiting lounge and reception counter with gypsum false ceiling, recessed lighting, and grey vitrified flooring',
  },
  {
    id: 'clinical-corridor',
    index: '19',
    title: 'Acoustic Fluted Paneling & Clinical Corridor',
    category: 'Healthcare & Clinical',
    scopeSummary: 'Wall Cladding · Marble-Finish Tiling · Concealed MEP',
    highlights:
      'Precision vertical fluted timber wall paneling, book-matched marble-veined vitrified cladding, concealed electrical points, and fire-safety MEP integration.',
    imagePath: '/assets/aistudio/WhatsApp_Image_2026-11-16_at_6.29.09_PM_388699f0.webp',
    imageAlt:
      'Hospital corridor featuring fluted timber wall paneling, marble-finish vitrified cladding, and recessed ceiling lighting',
  },
  {
    id: 'cafe-main-dining',
    index: '20',
    title: 'Flagship Café Dining & Suspended Canopy',
    category: 'Retail & Hospitality',
    scopeSummary: 'Turnkey Fit-Out · Custom Ceiling Joinery · HVAC & Track Lighting',
    highlights:
      'Suspended perforated timber ceiling canopy housing cassette HVAC, exposed dark-finished MEP ceiling with architectural track lighting, and wood-plank vitrified flooring.',
    imagePath: '/assets/aistudio/WhatsApp_Image_2026-11-16_at_6.48.14_PM_c7b43de0.webp',
    imageAlt:
      'Completed commercial cafe dining hall with suspended woven wood ceiling canopy, track lighting, and custom seating',
  },
  {
    id: 'retail-display-island',
    index: '21',
    title: 'Custom Merchandising Island & Feature Wall',
    category: 'Retail & Hospitality',
    scopeSummary: 'Bespoke Carpentry · Architectural Lighting · Flooring Transition',
    highlights:
      'Curved oak-veneer tiered display island with concealed plinth LED lighting, precision wall wainscoting, custom wall signage mounting, and terrazzo-to-wood floor transition.',
    imagePath: '/assets/aistudio/WhatsApp_Image_2026-11-16_at_6.47.47_PM_4bd09549.webp',
    imageAlt:
      'Custom curved oak retail display stand with plinth LED lighting and feature wall in a commercial cafe interior',
  },
  {
    id: 'cafe-lounge-bay',
    index: '22',
    title: 'Hospitality Seating Bay & Acoustic Soffit',
    category: 'Retail & Hospitality',
    scopeSummary: 'Civil Flooring · Carpentry Wainscoting · Electrical & HVAC',
    highlights:
      'Integrated ceiling soffit framing climate control diffusers, continuous timber wall wainscoting, framed art illumination, and uniform wood-look tile installation.',
    imagePath: '/assets/aistudio/WhatsApp_Image_2026-11-16_at_6.47.37_PM_50a5abae.webp',
    imageAlt:
      'Cafe seating bay showing suspended timber ceiling canopy, cassette AC integration, and wood-plank tiled flooring',
  },
  {
    id: 'banquette-pendant-zone',
    index: '23',
    title: 'Built-In Banquette & Terrazzo Seating Zone',
    category: 'Retail & Hospitality',
    scopeSummary: 'Custom Furniture · Terrazzo Tiling · Decorative Pendant Lighting',
    highlights:
      'Continuous upholstered banquette seating with timber millwork, terrazzo floor tiling, suspended globe pendants with track spotlights, and metallic counter cladding.',
    imagePath: '/assets/aistudio/WhatsApp_Image_2026-11-16_at_6.47.51_PM_c2e04a3a.webp',
    imageAlt:
      'Built-in banquette seating bench, terrazzo floor tiles, and suspended pendant lights in a finished hospitality space',
  },
  {
    id: 'cafe-counter-flooring',
    index: '24',
    title: 'Service Counter & Dual-Zone Flooring Execution',
    category: 'Retail & Hospitality',
    scopeSummary: 'Full Turnkey · Service Counter Carpentry · MEP & Menu Rigging',
    highlights:
      'Curved brass-accented service counter, overhead digital menu board mounting, concealed plumbing & power for kitchen equipment, and flush terrazzo-wood floor inlay.',
    imagePath: '/assets/aistudio/WhatsApp_Image_2026-11-16_at_6.47.54_PM_f2dde8ab.webp',
    imageAlt:
      'Complete turnkey cafe interior showing curved service counter, terrazzo and wood-grain floor transition, and overhead lighting',
  },
  {
    id: 'law-office-blue-advocate-cabin',
    index: '25',
    title: 'Advocate’s Cabin with Lady Justice Feature Wall',
    category: 'Office Interiors',
    scopeSummary: '3D Design View · Law Office, Navi Mumbai · Storage Wall · Executive Desk · Profile Lighting',
    highlights:
      'Private cabin for a Navi Mumbai law office in white and royal blue, with a Lady Justice motif on full-height storage, backlit book and file shelving, a fluted-front desk, and a linear pendant light.',
    imagePath: '/assets/projects/law-office-navi-mumbai/blue-advocate-cabin.webp',
    imageAlt:
      '3D design view of a law office cabin with a Lady Justice wall motif, white storage, royal blue backlit shelves, and a fluted desk with two visitor chairs',
  },
  {
    id: 'law-office-blue-workstations',
    index: '26',
    title: 'Three-Seat Workstation Bay & Mandir Unit',
    category: 'Office Interiors',
    scopeSummary: '3D Design View · Law Office, Navi Mumbai · Modular Workstations · Overhead Storage · Task Lighting',
    highlights:
      'Staff work area in the white and royal blue scheme, with a continuous three-seat desk, two rows of overhead cabinets, warm under-cabinet lighting, and a built-in mandir unit beside the entrance.',
    imagePath: '/assets/projects/law-office-navi-mumbai/blue-workstations.webp',
    imageAlt:
      '3D design view of a law office workstation bay with three computer desks, white overhead cabinets with blue accents, and a built-in mandir unit',
  },
  {
    id: 'law-office-blue-frosted-partition',
    index: '27',
    title: 'Frosted Cabin Partition & Jaali Screen',
    category: 'Office Interiors',
    scopeSummary: '3D Design View · Law Office, Navi Mumbai · Glass Partition · CNC Jaali · Space Planning',
    highlights:
      'Frosted full-height partition that keeps client discussions private, set between the staff workstations with their patterned jaali screen and a compact pantry counter.',
    imagePath: '/assets/projects/law-office-navi-mumbai/blue-frosted-partition.webp',
    imageAlt:
      '3D design view of a law office showing a frosted cabin partition between a patterned jaali screen with workstations and a compact pantry',
  },
  {
    id: 'law-office-blue-storage-bookshelf',
    index: '28',
    title: 'Full-Height Storage & Backlit Bookshelf',
    category: 'Office Interiors',
    scopeSummary: '3D Design View · Law Office, Navi Mumbai · Storage Carpentry · Open Shelving · LED Lighting',
    highlights:
      'Full-height glossy storage with royal blue handles and skirting, turning the corner into an open, backlit bookshelf for law books and case files.',
    imagePath: '/assets/projects/law-office-navi-mumbai/blue-storage-bookshelf.webp',
    imageAlt:
      '3D design view of a law office storage wall with glossy white shutters, royal blue trim, and a tall backlit corner bookshelf',
  },
  {
    id: 'law-office-blue-reception-storage',
    index: '29',
    title: 'Front Desk, Storage & Waiting Bench',
    category: 'Office Interiors',
    scopeSummary: '3D Design View · Law Office, Navi Mumbai · Reception Desk · Overhead Storage · Built-In Seating',
    highlights:
      'Compact front desk in royal blue beside a tall storage unit, overhead cabinets, and a cushioned waiting bench with storage below.',
    imagePath: '/assets/projects/law-office-navi-mumbai/blue-reception-storage.webp',
    imageAlt:
      '3D design view of a law office front area with a royal blue desk, tall white storage unit, overhead cabinets, and a cushioned waiting bench',
  },
  {
    id: 'law-office-blue-feature-wall',
    index: '30',
    title: 'Royal Blue Diagonal Feature Wall',
    category: 'Office Interiors',
    scopeSummary: '3D Design View · Law Office, Navi Mumbai · Wall Finish · Floating Shelves · Cove Lighting',
    highlights:
      'High-gloss royal blue wall panel cut on a diagonal with contrast stripes, paired with staggered backlit floating shelves and a warm ceiling light line.',
    imagePath: '/assets/projects/law-office-navi-mumbai/blue-feature-wall.webp',
    imageAlt:
      '3D design view of a law office wall with a diagonal royal blue panel, staggered backlit floating shelves, and a compact desk',
  },
  {
    id: 'law-office-blue-pantry',
    index: '31',
    title: 'Compact Pantry with Blue Accents',
    category: 'Office Interiors',
    scopeSummary: '3D Design View · Law Office, Navi Mumbai · Pantry Carpentry · Plumbing Points · Cabinet Lighting',
    highlights:
      'Space-saving pantry counter with overhead and base cabinets, warm under-cabinet lighting, wall-mounted water points, and royal blue trim.',
    imagePath: '/assets/projects/law-office-navi-mumbai/blue-pantry.webp',
    imageAlt:
      '3D design view of a law office pantry counter with white cabinets, royal blue trim, and warm under-cabinet lighting',
  },
  {
    id: 'law-office-grey-advocate-cabin',
    index: '32',
    title: 'Advocate’s Cabin in Grey Woodgrain & Gold',
    category: 'Office Interiors',
    scopeSummary: '3D Design View · Law Office, Navi Mumbai · Storage Wall · Curved Desk · Glass Partition',
    highlights:
      'Alternate scheme for the same law office cabin, with a curved fluted desk, gold trim, warm backlit wood shelving, full-height storage, and glass side partitions.',
    imagePath: '/assets/projects/law-office-navi-mumbai/grey-advocate-cabin.webp',
    imageAlt:
      '3D design view of a law office cabin with a curved fluted grey desk, gold trim, backlit wood shelves, and glass partitions',
  },
  {
    id: 'law-office-grey-workstations',
    index: '33',
    title: 'Woodgrain Workstation Bay & Backlit Mandir',
    category: 'Office Interiors',
    scopeSummary: '3D Design View · Law Office, Navi Mumbai · Modular Workstations · CNC Jaali · Task Lighting',
    highlights:
      'Three-seat staff desk in grey woodgrain with glossy overhead storage, warm under-cabinet lighting, and a mandir unit with a backlit jaali panel.',
    imagePath: '/assets/projects/law-office-navi-mumbai/grey-workstations.webp',
    imageAlt:
      '3D design view of a law office workstation bay with three desks in grey woodgrain, white overhead cabinets, and a mandir with a jaali backdrop',
  },
  {
    id: 'law-office-grey-glass-cabin',
    index: '34',
    title: 'Glass Cabin & Open Office Layout',
    category: 'Office Interiors',
    scopeSummary: '3D Design View · Law Office, Navi Mumbai · Glass Partition · Privacy Film · Space Planning',
    highlights:
      'Glass-walled cabin with banded frosted film at the centre of the layout, sharing light with the workstations on one side and the pantry and storage on the other.',
    imagePath: '/assets/projects/law-office-navi-mumbai/grey-glass-cabin.webp',
    imageAlt:
      '3D design view of a law office layout with a central glass cabin, frosted privacy bands, workstations, and grey woodgrain storage',
  },
  {
    id: 'law-office-grey-cabin-waiting',
    index: '35',
    title: 'Glass Cabin with Client Waiting Area',
    category: 'Office Interiors',
    scopeSummary: '3D Design View · Law Office, Navi Mumbai · Glass Partition · Reception Desk · Built-In Seating',
    highlights:
      'View across the glass cabin to the front desk and cushioned waiting bench, with grey woodgrain and white finishes carried through both areas.',
    imagePath: '/assets/projects/law-office-navi-mumbai/grey-cabin-waiting.webp',
    imageAlt:
      '3D design view of a law office with a frosted-band glass cabin beside a front desk and cushioned waiting bench',
  },
  {
    id: 'law-office-grey-waiting-bench',
    index: '36',
    title: 'Client Waiting Bench & Overhead Storage',
    category: 'Office Interiors',
    scopeSummary: '3D Design View · Law Office, Navi Mumbai · Built-In Seating · Overhead Storage · Reception Desk',
    highlights:
      'Long cushioned waiting bench with cabinets below, glossy overhead storage with gold knobs, and a compact front desk in grey woodgrain.',
    imagePath: '/assets/projects/law-office-navi-mumbai/grey-waiting-bench.webp',
    imageAlt:
      '3D design view of a law office waiting area with a long cushioned storage bench, white overhead cabinets, and a compact front desk',
  },
  {
    id: 'law-office-grey-storage-wall',
    index: '37',
    title: 'Floor-to-Ceiling File Storage Wall',
    category: 'Office Interiors',
    scopeSummary: '3D Design View · Law Office, Navi Mumbai · Storage Carpentry · Loft Cabinets · Woodgrain Finish',
    highlights:
      'Four-door storage wall with loft cabinets above for files and records, next to a curved woodgrain divider that screens the pantry counter.',
    imagePath: '/assets/projects/law-office-navi-mumbai/grey-storage-wall.webp',
    imageAlt:
      '3D design view of a law office storage wall with four tall shutters and loft cabinets beside a curved woodgrain divider',
  },
  {
    id: 'law-office-grey-pantry',
    index: '38',
    title: 'Woodgrain Pantry & Tall Storage',
    category: 'Office Interiors',
    scopeSummary: '3D Design View · Law Office, Navi Mumbai · Pantry Carpentry · Plumbing Points · Cabinet Lighting',
    highlights:
      'Pantry counter in light grey woodgrain with gold trim, warm under-cabinet lighting, wall-mounted water points, and matching tall storage alongside.',
    imagePath: '/assets/projects/law-office-navi-mumbai/grey-pantry.webp',
    imageAlt:
      '3D design view of a law office pantry in light grey woodgrain with gold trim, under-cabinet lighting, and tall storage',
  },
];

export const SITE_URL = 'https://www.njsinfo.com';

export const FAQS: Array<{question: string; answer: string}> = [
  {
    question: 'Which areas does NJS Infra Projects serve?',
    answer:
      'NJS Infra Projects serves Dombivli, Thane, Kalyan, Navi Mumbai, and the wider Mumbai Metropolitan Region (MMR).',
  },
  {
    question: 'What does a turnkey civil and interior contractor do?',
    answer:
      'A turnkey contractor manages every stage of a project — structural and civil work, concealed electrical and plumbing (MEP), false ceilings, flooring, custom carpentry, painting, and final handover — as a single point of accountability instead of coordinating separate trades.',
  },
  {
    question: 'What services does NJS Infra Projects provide?',
    answer:
      'We deliver three integrated disciplines: civil and interior finishing work (masonry, waterproofing, tiling, false ceilings, POP punning, painting); furniture and carpentry work (modular kitchens, wardrobes, TV units, workstations, acoustic paneling, flush doors); and electrical and MEP work (concealed wiring, distribution boards, architectural lighting, HVAC ducting coordination, concealed plumbing).',
  },
  {
    question: 'Do you handle both residential and commercial projects?',
    answer:
      'Yes. We complete turnkey interiors for residential apartments and villas as well as commercial offices, clinics, retail stores, cafés, and hospitality spaces across MMR.',
  },
  {
    question: 'Where is NJS Infra Projects based?',
    answer:
      'Our office is at 1st Floor, Flat No. 109, Fresca Wing D, 16th Street, Multilevel Parking, Palava City Phase 2, Kalyan, Thane, Maharashtra 421204.',
  },
  {
    question: 'How do I request a site visit or estimate?',
    answer:
      'Call or WhatsApp +91 91674 95235 or +91 80800 87771, email njsinfraprojects9@gmail.com, or use the site visit form on this page. Share your site location, space type, and scope of work.',
  },
];
