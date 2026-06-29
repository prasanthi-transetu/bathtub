export interface Product {
  id: string
  title: string
  handle: string
  price: number
  image: string
  category: 'bathtub' | 'basin'
  finishes: string[]
  description: string
  details: string[]
  dimensions: string
  weight: string
}

export const products: Product[] = [
  {
    id: 'prod_1',
    title: 'Noir Copper Soaking Tub',
    handle: 'noir-copper-soaking-tub',
    price: 385000,
    image: '/images/noir_copper_soaking_tub.png',
    category: 'bathtub',
    finishes: ['Aged Copper', 'Polished Nickel', 'Antique Brass', 'Verdigris'],
    description: 'A masterpiece of artisanal metalwork. Individually hand-beaten from heavy-gauge copper sheets, this deep soaking tub features a rich, organic exterior patina contrasted with a warm, burnished metal interior. Designed to hold heat exceptionally and age with cinematic grace.',
    details: [
      'Individually hand-crafted by master coppersmiths',
      'Excellent heat retention properties, cooling much slower than cast iron',
      'Treated with high-durability wax coating to preserve the selected finish patina',
      'Standard waste outlet alignment'
    ],
    dimensions: '1700mm (L) x 720mm (W) x 680mm (H)',
    weight: '48 kg (empty)'
  },
  {
    id: 'prod_2',
    title: 'Obsidian Slipper Bath',
    handle: 'obsidian-slipper-bath',
    price: 295000,
    image: '/images/obsidian_slipper_bath.png',
    category: 'bathtub',
    finishes: ['Obsidian Stone', 'Nero Marquina Marble', 'Carrara Marble'],
    description: 'Carved from a single block of volcanic obsidian-toned stone resin, this slipper bath exhibits organic curves with a dramatic high-back silhouette. Hand-polished to a velvety, semi-matte finish, it stands as a sculptural monolith in any obsidian gallery layout.',
    details: [
      'Cast from durable solid stone resin with a deep coal finish',
      'Ergonomically contoured high-back design for ultimate neck support',
      'Resistant to scratching, staining, and thermal shock',
      'Integrated hidden overflow channel'
    ],
    dimensions: '1650mm (L) x 800mm (W) x 820mm (H)',
    weight: '110 kg (empty)'
  },
  {
    id: 'prod_3',
    title: 'Lumière Nickel Bateau',
    handle: 'lumiere-nickel-bateau',
    price: 425000,
    image: '/images/lumiere_nickel_bateau.png',
    category: 'bathtub',
    finishes: ['Polished Nickel', 'Aged Copper', 'Brushed Brass', 'Chrome'],
    description: 'An iconic double-ended bateau bathtub featuring a mirror-like polished nickel cladding over a heavy cast iron core. This piece reflects ambient candlelight across its curved surface, creating a stunning luminous centerpiece in a dimly lit, atmospheric bathroom.',
    details: [
      'Heavy-gauge cast iron body with deep vitreous enamel interior',
      'Exterior hand-finished in mirror-polished nickel cladding',
      'Classic roll-top styling suitable for wall-mounted or deck standing mixers',
      'Traditional double-ended design'
    ],
    dimensions: '1720mm (L) x 710mm (W) x 700mm (H)',
    weight: '135 kg (empty)'
  },
  {
    id: 'prod_4',
    title: 'Atelier Brass Vessel Basin',
    handle: 'atelier-brass-vessel-basin',
    price: 68000,
    image: '/images/atelier_brass_vessel.png',
    category: 'basin',
    finishes: ['Antique Brass', 'Polished Nickel', 'Brushed Copper'],
    description: 'A circular vessel basin hand-beaten from premium solid brass. The detailed hammer marks create a tactile surface that plays beautifully under directional spotlights, while its natural living finish develops a deep character unique to its environment.',
    details: [
      'Solid brass construction with a living finish',
      'Countertop installation with pre-drilled drain clearance',
      'Subtle hand-beaten hammering marks for a unique surface texture',
      'Clean rim-less design'
    ],
    dimensions: '400mm (Diameter) x 140mm (H)',
    weight: '8.5 kg'
  },
  {
    id: 'prod_5',
    title: 'Nero Marquina Pedestal Basin',
    handle: 'nero-marquina-pedestal-basin',
    price: 145000,
    image: '/images/nero_marquina_pedestal.png',
    category: 'basin',
    finishes: ['Nero Marquina Marble', 'Carrara White Marble', 'Calacatta Viola'],
    description: 'Carved from selected blocks of authentic Nero Marquina marble, this pedestal basin features bold, dramatic white veining sweeping across a midnight black background. It combines structure and sculpture in a single, imposing museum-grade layout.',
    details: [
      'Hand-carved from single blocks of Grade-A Spanish marble',
      'Honed semi-matte surface finish, sealed for moisture and stain resistance',
      'Concealed back-entry pipework channel',
      'Monolithic floor-standing installation'
    ],
    dimensions: '450mm (Diameter) x 850mm (H)',
    weight: '85 kg'
  },
  {
    id: 'prod_6',
    title: 'Fluted Ivory Porcelain Basin',
    handle: 'fluted-ivory-porcelain-basin',
    price: 42000,
    image: '/images/fluted_ivory_porcelain.png',
    category: 'basin',
    finishes: ['Ivory Porcelain', 'Matte Obsidian', 'Celadon Sage'],
    description: 'Featuring delicate, vertically-fluted exterior ridges, this countertop basin is crafted from fine-grained kaolin clay and fired at 1300°C. The warm ivory glaze provides a soft satin sheen that resists scratching and captures shadows elegantly.',
    details: [
      'High-fired vitreous porcelain with premium ivory finish',
      'Fluted exterior texture with smooth easy-to-clean interior',
      'Slim-profile hairline edges',
      'Standard countertop mounting'
    ],
    dimensions: '420mm (L) x 420mm (W) x 130mm (H)',
    weight: '6.2 kg'
  }
]
