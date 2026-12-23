export const business = {
  name: 'MICHGOLD NAIL LOUNGE',
  location: 'Bonsaac, Asaba, Delta State, Nigeria',
  email: 'chisommichelle40@gmail.com',
  whatsapp: '2349036128263',
  phone: '09036128263',
  hours: 'Monday – Saturday',
  sunday: 'Sunday by appointment',
  maps: 'https://www.google.com/maps/search/?api=1&query=Bonsaac%2C%20Asaba%2C%20Delta%20State%2C%20Nigeria',
}

export const services = [
  { slug: 'nails', name: 'Nail artistry', category: 'Nails', image: '/images/gallery/red-floral-nails.jpg', description: 'From clean, understated finishes to expressive nail art, enjoy a manicure tailored to your style.', enquiry: 'nail services' },
  { slug: 'lashes', name: 'Lash extensions', category: 'Lashes', image: '/images/inspiration-lash-volume.jpg', description: 'Discover lash extensions designed to frame your eyes and complement your preferred look.', enquiry: 'lash services' },
  { slug: 'brows', name: 'Brow shaping', category: 'Eyebrows', image: '/images/inspiration-brow-arch.jpg', description: 'Refine your brow shape with careful carving and shaping for a polished, natural finish.', enquiry: 'eyebrow carving and shaping' },
  { slug: 'piercing', name: 'Piercing', category: 'Piercing', image: '/images/inspiration-ear-styling.jpg', description: 'Enquire about professional piercing services and discuss your preferred look with the lounge.', enquiry: 'piercing services' },
  { slug: 'home', name: 'Home beauty', category: 'Home beauty', image: '/images/inspiration-beauty-workspace.jpg', description: 'Enjoy the convenience of beauty services at home. Contact the lounge to discuss availability and arrangements.', enquiry: 'home beauty services' },
] as const

export type GalleryCategory = 'Nails' | 'Lashes' | 'Eyebrows' | 'Piercing'
export type GalleryItem = {
  id: string
  category: GalleryCategory
  image: string
  alt: string
  video?: string
  source?: 'supplied'
}

// Add a video path and poster image for new clips. Mark supplied media with
// source: 'supplied'. Reference imagery remains labeled as inspiration.
export const galleryItems: GalleryItem[] = [
  { id: 'red-floral-nails', category: 'Nails', image: '/images/gallery/red-floral-nails.jpg', alt: 'Glossy red nails with pink floral accents', source: 'supplied' },
  { id: 'nail-session-01', category: 'Nails', image: '/images/gallery/nail-session-01.jpg', video: '/videos/nail-session-01.mp4', alt: 'Blue glitter nail video', source: 'supplied' },
  { id: 'session-02', category: 'Lashes', image: '/images/gallery/session-02.jpg', video: '/videos/session-02.mp4', alt: 'Eye styling and lash video', source: 'supplied' },
  { id: 'session-04', category: 'Eyebrows', image: '/images/gallery/session-04.jpg', video: '/videos/session-04.mp4', alt: 'Brow grooming video', source: 'supplied' },
  { id: 'session-03', category: 'Piercing', image: '/images/gallery/session-03.jpg', video: '/videos/session-03.mp4', alt: 'Jewellery styling video', source: 'supplied' },
  { id: 'nail-reference-01', category: 'Eyebrows', image: '/images/gallery/nail-reference-01.jpg', video: '/videos/nail-reference-01.mp4', alt: 'Brow shaping reference video' },
  { id: 'ivory-nails', category: 'Nails', image: '/images/inspiration-nail-ivory.jpg', alt: 'Ivory and gold nail art inspiration' },
  { id: 'burgundy-nails', category: 'Nails', image: '/images/inspiration-nail-burgundy.jpg', alt: 'Burgundy manicure inspiration' },
  { id: 'cat-eye-nails', category: 'Nails', image: '/images/inspiration-nail-cat-eye.jpg', alt: 'Burgundy cat-eye nail inspiration' },
  { id: 'green-nails', category: 'Nails', image: '/images/inspiration-nail-green.jpg', alt: 'Green floral nail inspiration' },
  { id: 'nail-detail', category: 'Nails', image: '/images/inspiration-nail-detail.jpg', alt: 'Decorative nail detail inspiration' },
  { id: 'green-french', category: 'Nails', image: '/images/inspiration-nail-french-green.jpg', alt: 'Green French tip nail inspiration' },
  { id: 'blue-swish', category: 'Nails', image: '/images/inspiration-nail-blue-swish.jpg', alt: 'Blue and gold swirled nail inspiration' },
  { id: 'black-gold', category: 'Nails', image: '/images/inspiration-nail-black-gold.jpg', alt: 'Black and gold nail art inspiration' },
  { id: 'forest-nails', category: 'Nails', image: '/images/inspiration-nail-forest.jpg', alt: 'Deep green manicure inspiration' },
  { id: 'red-line', category: 'Nails', image: '/images/inspiration-nail-red-line.jpg', alt: 'Red line nail art inspiration' },
  { id: 'rose-black', category: 'Nails', image: '/images/inspiration-nail-rose-black.jpg', alt: 'Rose and black nail inspiration' },
  { id: 'silver-tip', category: 'Nails', image: '/images/inspiration-nail-silver-tip.jpg', alt: 'Silver tip nail inspiration' },
  { id: 'monochrome', category: 'Nails', image: '/images/inspiration-nail-monochrome.jpg', alt: 'Monochrome patterned nail inspiration' },
  { id: 'yellow-flower', category: 'Nails', image: '/images/inspiration-nail-yellow-flower.jpg', alt: 'Yellow floral nail inspiration' },
  { id: 'pink-flower', category: 'Nails', image: '/images/inspiration-nail-pink-flower.jpg', alt: 'Pink floral nail inspiration' },
  { id: 'purple-art', category: 'Nails', image: '/images/inspiration-nail-purple-art.jpg', alt: 'Purple decorative nail inspiration' },
  { id: 'purple-pedicure', category: 'Nails', image: '/images/inspiration-nail-purple-pedicure.jpg', alt: 'Purple manicure and pedicure inspiration' },
  { id: 'brown-french', category: 'Nails', image: '/images/inspiration-nail-brown-french.jpg', alt: 'Brown French tip nail inspiration' },
  { id: 'lash-volume', category: 'Lashes', image: '/images/inspiration-lash-volume.jpg', alt: 'Full lash look inspiration' },
  { id: 'lash-application', category: 'Lashes', image: '/images/inspiration-lash-application.jpg', alt: 'Lash application inspiration' },
  { id: 'lash-soft', category: 'Lashes', image: '/images/inspiration-lash-soft.jpg', alt: 'Soft lash styling inspiration' },
  { id: 'lash-brow', category: 'Lashes', image: '/images/inspiration-lash-brow.jpg', alt: 'Lash and brow styling inspiration' },
  { id: 'brow-arch', category: 'Eyebrows', image: '/images/inspiration-brow-arch.jpg', alt: 'Defined brow arch inspiration' },
  { id: 'brow-shapes', category: 'Eyebrows', image: '/images/inspiration-brow-shapes.jpg', alt: 'Brow shaping inspiration' },
  { id: 'brow-application', category: 'Eyebrows', image: '/images/inspiration-brow-application.jpg', alt: 'Brow shaping application inspiration' },
  { id: 'brow-styling', category: 'Eyebrows', image: '/images/inspiration-brow-styling.jpg', alt: 'Brow styling reference' },
  { id: 'ear-styling', category: 'Piercing', image: '/images/inspiration-ear-styling.jpg', alt: 'Ear jewellery styling inspiration' },
  { id: 'nose-jewellery', category: 'Piercing', image: '/images/inspiration-nose-jewellery.jpg', alt: 'Nose jewellery styling inspiration' },
  { id: 'navel-jewellery', category: 'Piercing', image: '/images/inspiration-piercing-navel.jpg', alt: 'Navel jewellery styling inspiration' },
  { id: 'septum-jewellery', category: 'Piercing', image: '/images/inspiration-piercing-septum.jpg', alt: 'Septum jewellery styling inspiration' },
]
