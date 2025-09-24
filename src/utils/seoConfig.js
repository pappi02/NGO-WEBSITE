export const siteConfig = {
  name: "Mary Nyangweso Foundation",
  description: "Empowering vulnerable children and women in Kenya through education, healthcare, and economic opportunities. Building sustainable futures, one life at a time.",
  url: "https://marynyangwesofoundation.org",
  logo: "https://marynyangwesofoundation.org/logo.png",
  socialLinks: [
    "https://facebook.com/marynyangwesofoundation",
    "https://twitter.com/mnyangweso",
    "https://instagram.com/marynyangweso",
    "https://linkedin.com/company/marynyangwesofoundation"
  ],
  contact: {
    email: "mnyangwesofoundation@gmail.com",
    phone: "0722383923",
    address: {
      street: "Ilungu Shopping Centre, P.O. Box 189-50314",
      city: "Emuhaya",
      state: "Vihiga",
      zipCode: "50314",
      country: "Kenya"
    }
  },
  keywords: [
    "NGO",
    "nonprofit",
    "charity",
    "education",
    "healthcare",
    "poverty relief",
    "human rights",
    "community empowerment",
    "volunteer",
    "donate",
    "make a difference"
  ]
};

export const pageMeta = {
  home: {
    title: "Mary Nyangweso Foundation - Empowering Communities in Kenya",
    description: "Join us in creating lasting change through education, healthcare, and poverty relief initiatives in Kenya.",
    keywords: ["NGO homepage", "charity organization", "make a difference"]
  },
  about: {
    title: "About Us - Our Mission & Impact | Mary Nyangweso Foundation",
    description: "Learn about our mission, vision, and the impact we've made in communities across Kenya.",
    keywords: ["about our NGO", "mission and vision", "our story"]
  },
  projects: {
    title: "Our Projects - Making a Real Difference | Mary Nyangweso Foundation",
    description: "Explore our ongoing projects in education, healthcare, and poverty relief across Kenyan counties.",
    keywords: ["our projects", "current initiatives", "development programs"]
  },
  donate: {
    title: "Donate - Support Our Mission | Mary Nyangweso Foundation",
    description: "Your donation helps provide education, healthcare, and poverty relief solutions to communities in need.",
    keywords: ["donate to charity", "support our cause", "make a donation"]
  },
  contact: {
    title: "Contact Us - Get in Touch | Mary Nyangweso Foundation",
    description: "Reach out to learn more about our work, volunteer opportunities, or partnership possibilities.",
    keywords: ["contact NGO", "get involved", "volunteer opportunities"]
  }
};

export const generatePageMeta = (pageName, customData = {}) => {
  const baseMeta = pageMeta[pageName] || pageMeta.home;
  return {
    title: customData.title || baseMeta.title,
    description: customData.description || baseMeta.description,
    keywords: [...baseMeta.keywords, ...(customData.keywords || [])],
    image: customData.image || `${siteConfig.url}/og-image.jpg`,
    url: customData.url || siteConfig.url
  };
};
