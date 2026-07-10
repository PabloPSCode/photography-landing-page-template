export type LandingNavigationItem = {
  label: string;
  href: string;
};

export type GalleryImage = {
  id: number;
  src: string;
  alt: string;
  aspectClass:
    | "aspect-[3/4]"
    | "aspect-[4/3]"
    | "aspect-square";
};

export type ServiceItem = {
  id: number;
  label: string;
  title: string;
  subtitle: string;
  description: string;
  features: string[];
  image: string;
  price: string;
  featured: boolean;
};

export type TestimonialItem = {
  id: number;
  quote: string;
  name: string;
  detail: string;
  stars: number;
  initial: string;
};

export const photographyLandingData = {
  brand: {
    name: "Damille Barros",
    label: "Fotografia",
  },
  navigation: [
    { label: "Início", href: "#hero" },
    { label: "Sobre", href: "#sobre" },
    { label: "Portfólio", href: "#portfolio" },
    { label: "Serviços", href: "#servicos" },
    { label: "Depoimentos", href: "#depoimentos" },
    { label: "Contato", href: "#contato" },
  ] satisfies LandingNavigationItem[],
  hero: {
    eyebrow: "Fotografia de Casamentos",
    titleLines: ["Capturando o Amor", "com Arte"],
    description:
      "Cada história de amor merece ser contada com beleza e emoção. Fotografias que ficam para sempre na memória e no coração.",
    primaryCta: {
      label: "Ver Portfólio",
      href: "#portfolio",
    },
    secondaryCta: {
      label: "Agendar Sessão",
      href: "#contato",
    },
    scrollHint: "Role para baixo",
    backgroundImage: "/imgs/hero-wedding-couple.jpg",
  },
  about: {
    eyebrow: "Sobre Mim",
    title: "Damille Barros",
    subtitle: "Fotógrafa de Casamentos & Retratos",
    image: "/imgs/about-photographer.jpg",
    badgeValue: "8",
    badgeLabel: "Anos de Arte",
    paragraphs: [
      "Sou apaixonada por histórias de amor e pela magia dos momentos únicos. Há 8 anos fotografo casamentos, ensaios e celebrações com um olhar sensível e artístico, buscando sempre capturar a emoção genuína de cada instante.",
      "Meu trabalho é guiado pela luz natural, pelo cuidado com os detalhes e pelo desejo de entregar imagens que atravessam o tempo. São fotografias que emocionam hoje e por gerações.",
    ],
    stats: [
      { value: "500+", label: "Casamentos" },
      { value: "8", label: "Anos de Experiência" },
      { value: "12", label: "Prêmios" },
      { value: "98%", label: "Satisfação" },
    ],
  },
  gallery: {
    eyebrow: "Portfólio",
    title: "Momentos que Ficam",
    accent: "para Sempre",
    description:
      "Uma seleção das histórias mais especiais que tive o privilégio de contar através das minhas lentes.",
    images: [
      {
        id: 1,
        src: "/imgs/gallery-bride.jpg",
        alt: "Noiva em vestido elegante com luz natural",
        aspectClass: "aspect-[3/4]",
      },
      {
        id: 2,
        src: "/imgs/gallery-ceremony.jpg",
        alt: "Cerimônia romântica ao ar livre",
        aspectClass: "aspect-[4/3]",
      },
      {
        id: 3,
        src: "/imgs/gallery-couple-portrait.jpg",
        alt: "Retrato íntimo do casal",
        aspectClass: "aspect-[3/4]",
      },
      {
        id: 4,
        src: "/imgs/gallery-engagement.jpg",
        alt: "Ensaio de noivado ao ar livre",
        aspectClass: "aspect-[4/3]",
      },
      {
        id: 5,
        src: "/imgs/gallery-reception-details.jpg",
        alt: "Detalhes florais da recepção",
        aspectClass: "aspect-square",
      },
      {
        id: 6,
        src: "/imgs/gallery-first-dance.jpg",
        alt: "Primeira dança dos noivos",
        aspectClass: "aspect-[4/3]",
      },
      {
        id: 7,
        src: "/imgs/gallery-bridal-portrait.jpg",
        alt: "Retrato nupcial com luz de janela",
        aspectClass: "aspect-[3/4]",
      },
    ] satisfies GalleryImage[],
  },
  featuredBanner: {
    eyebrow: "Destaque · 2024",
    title: "Cada Dança,",
    accent: "uma Eternidade",
    meta: "Casamento Mariana & Rafael · São Paulo, Brasil",
    image: "/imgs/gallery-first-dance.jpg",
  },
  services: {
    eyebrow: "Serviços",
    title: "Como Posso",
    accent: "Contar a Sua História",
    description:
      "Cada pacote é pensado com dedicação para oferecer a melhor experiência fotográfica possível.",
    items: [
      {
        id: 1,
        label: "01",
        title: "Casamentos",
        subtitle: "O dia mais especial",
        description:
          "Cobertura completa do seu casamento, do making of à festa, capturando cada emoção e detalhe com sensibilidade e arte. Uma narrativa fotográfica única da sua história.",
        features: [
          "Making Of",
          "Cerimônia completa",
          "Recepção e festa",
          "Edição artística",
          "Galeria online",
        ],
        image: "/imgs/hero-wedding-couple.jpg",
        price: "Consulte valores",
        featured: true,
      },
      {
        id: 2,
        label: "02",
        title: "Ensaios de Casal",
        subtitle: "Amor em cada frame",
        description:
          "Ensaios externos ou em estúdio para eternizar o amor do casal. Sessões pré ou pós-casamento com luz natural e locações cuidadosamente escolhidas.",
        features: [
          "Locação escolhida a dois",
          "Luz natural",
          "Edição delicada",
          "30+ fotos editadas",
          "Entrega digital",
        ],
        image: "/imgs/gallery-engagement.jpg",
        price: "A partir de R$ 890",
        featured: false,
      },
      {
        id: 3,
        label: "03",
        title: "Retratos & Família",
        subtitle: "Vínculos eternizados",
        description:
          "Gestantes, newborn, aniversários e retratos de família. Cada fase da vida merece ser celebrada e registrada com carinho, cuidado e estética.",
        features: [
          "Gestantes",
          "Newborn",
          "Família completa",
          "Locação inclusa",
          "Álbum opcional",
        ],
        image: "/imgs/gallery-bridal-portrait.jpg",
        price: "A partir de R$ 690",
        featured: false,
      },
    ] satisfies ServiceItem[],
  },
  testimonials: {
    eyebrow: "Depoimentos",
    title: "O Que Dizem",
    accent: "Meus Clientes",
    description:
      "Mais de 500 casais já confiaram em mim para registrar os momentos mais importantes de suas vidas.",
    items: [
      {
        id: 1,
        quote:
          "A Damille capturou cada emoção do nosso casamento com uma sensibilidade incrível. As fotos são verdadeiras obras de arte. Choramos ao ver o álbum, de pura felicidade. Simplesmente perfeito.",
        name: "Mariana & Rafael",
        detail: "Casamento em São Paulo, 2024",
        stars: 5,
        initial: "M",
      },
      {
        id: 2,
        quote:
          "Profissional impecável do início ao fim. Nos deixou completamente à vontade durante o ensaio e o resultado superou todas as expectativas. Nossas fotos são lindas e cheias de significado.",
        name: "Camila & Lucas",
        detail: "Ensaio pré-casamento, 2024",
        stars: 5,
        initial: "C",
      },
      {
        id: 3,
        quote:
          "Escolher a Damille foi a melhor decisão que tomamos para o nosso casamento. Ela tem um olhar único para os detalhes e para os momentos espontâneos. As fotos contam a nossa história de um jeito mágico.",
        name: "Isabela & Pedro",
        detail: "Casamento em Campos do Jordão, 2023",
        stars: 5,
        initial: "I",
      },
    ] satisfies TestimonialItem[],
    trustItems: [
      { value: "500+", label: "Casais fotografados" },
      { value: "★ 5.0", label: "Avaliação média" },
      { value: "8 anos", label: "De experiência" },
    ],
  },
  contact: {
    eyebrow: "Contato",
    title: "Vamos Contar",
    accent: "a Sua História",
    description:
      "Adoraria conhecer a sua história e entender como posso tornar o seu dia ainda mais especial. Entre em contato e vamos conversar.",
    backgroundImage: "/imgs/gallery-couple-portrait.jpg",
    details: [
      {
        icon: "mail",
        text: "damillebarros@fotografia.com.br",
      },
      {
        icon: "phone",
        text: "+55 (11) 99999-0000",
      },
      {
        icon: "map",
        text: "São Paulo, Brasil",
      },
      {
        icon: "instagram",
        text: "@damillebarros.foto",
      },
    ] as const,
    note: {
      quote: "Respondo todas as mensagens em até 24 horas.",
      author: "Damille Barros",
    },
    serviceOptions: [
      "Casamento",
      "Ensaio de Casal",
      "Gestante",
      "Newborn",
      "Família",
      "Outro",
    ],
    responseTime: "Respondo em até 24 horas · Orçamento sem compromisso",
  },
  footer: {
    description:
      "Fotografia de casamentos e retratos com alma. Cada imagem é uma história contada com luz, emoção e arte.",
    navigationLinks: [
      { label: "Início", href: "#hero" },
      { label: "Sobre Mim", href: "#sobre" },
      { label: "Portfólio", href: "#portfolio" },
      { label: "Serviços", href: "#servicos" },
      { label: "Contato", href: "#contato" },
    ],
    serviceLinks: [
      { label: "Casamentos", href: "#servicos" },
      { label: "Ensaios de Casal", href: "#servicos" },
      { label: "Gestantes", href: "#servicos" },
      { label: "Newborn", href: "#servicos" },
      { label: "Família", href: "#servicos" },
    ],
    socials: [
      { iconName: "instagram", href: "#" },
      { iconName: "facebook", href: "#" },
      { iconName: "youtube", href: "#" },
    ] as const,
    contactLines: [
      "São Paulo, Brasil",
      "+55 (11) 99999-0000",
      "damillebarros@fotografia.com.br",
      "@damillebarros.foto",
    ],
    bottomLinks: [
      { label: "Política de Privacidade", href: "#" },
      { label: "Termos de Uso", href: "#" },
    ],
    copyright:
      "© 2026 Damille Barros Fotografia. Todos os direitos reservados.",
  },
} as const;

export const photographyImageUrls = [
  photographyLandingData.hero.backgroundImage,
  photographyLandingData.about.image,
  photographyLandingData.gallery.images[0].src,
  photographyLandingData.gallery.images[1].src,
  photographyLandingData.gallery.images[2].src,
  photographyLandingData.gallery.images[3].src,
  photographyLandingData.gallery.images[4].src,
  photographyLandingData.gallery.images[5].src,
  photographyLandingData.gallery.images[6].src,
] as const;
