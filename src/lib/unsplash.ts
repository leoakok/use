const UNSPLASH_API = 'https://api.unsplash.com'

export async function getUnsplashImage(query: string) {
  const response = await fetch(
    `${UNSPLASH_API}/photos/random?query=${query}&orientation=landscape`,
    {
      headers: {
        Authorization: `Client-ID ${process.env.NEXT_PUBLIC_UNSPLASH_ACCESS_KEY}`,
      },
    }
  )
  const data = await response.json()
  return data.urls.regular
}

export const unsplashImages = {
  hero: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=2400', // Minimal workspace
  process: 'https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?w=2400', // Design process
  braun: 'https://images.unsplash.com/photo-1525909002-1b05e0c869d8?w=2400', // Minimal product
  portfolio: {
    digitalMinimalism: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=2400',
    functionalBeauty: 'https://images.unsplash.com/photo-1448932223592-d1fc686e76ea?w=2400',
    lessBetter: 'https://images.unsplash.com/photo-1542744094-3a31f272c490?w=2400',
    essentialOnly: 'https://images.unsplash.com/photo-1507149833265-60c372daea22?w=2400',
    projectImages: [
      'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=2400',
      'https://images.unsplash.com/photo-1542744094-3a31f272c490?w=2400',
      'https://images.unsplash.com/photo-1448932223592-d1fc686e76ea?w=2400',
    ],
  },
  team: {
    sarah: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=800',
    marcus: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800',
    anna: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800',
    david: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=800',
  },
  blog: {
    principles: 'https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?w=2400',
    minimalism: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=2400',
    whiteSpace: 'https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?w=2400',
    formFunction: 'https://images.unsplash.com/photo-1523726491678-bf852e717f6a?w=2400',
    authorImages: {
      john: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=800',
      emma: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=800',
      michael: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=800',
      sophia: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=800',
    },
  },
  testimonials: {
    client1: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=800',
    client2: 'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=800',
    client3: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=800',
  },
  contact: {
    office: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=2400',
    team: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=2400',
  },
} 