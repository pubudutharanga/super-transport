export interface PhoneContact {
  type: "call" | "whatsapp";
  display: string;
  number: string;
  link: string;
}

export interface SocialLink {
  name: string;
  key: "facebook" | "whatsapp" | "youtube" | "tiktok";
  label: string;
  url: string;
}

export interface SiteConfig {
  companyName: string;
  websiteUrl: string;
  tagline: string;
  shortDescription: string;
  email: string;
  address: string;
  officeMapUrl: string;
  directionsUrl: string;
  officeEmbedMapUrl: string;
  operatingHours: string;
  phoneNumbers: PhoneContact[];
  socialLinks: SocialLink[];
  footerSocialLinks: SocialLink[];
  appLinks: {
    googlePlayUrl: string;
    appStoreUrl: string;
    isPublished: boolean;
  };
  legalLinks: {
    privacyPolicy: string;
    termsOfService: string;
  };
  routes: {
    home: string;
    about: string;
    findEmptyLorry: string;
    bookVehicle: string;
    registerVehicle: string;
    faq: string;
    contact: string;
    reviews: string;
    login: string;
    privacy: string;
    terms: string;
  };
}

export const siteConfig: SiteConfig = {
  companyName: "Super Transport",
  websiteUrl: "https://supertransport.vercel.app",
  tagline: "Track every Super Transport lorry live on the map of Sri Lanka.",
  shortDescription: "Live lorry tracking and reliable goods transport across Sri Lanka.",
  email: "pubudutharange@gmail.com",
  address: "Pettah Goods Terminal, Colombo 11, Sri Lanka",
  officeMapUrl: "https://maps.google.com/?q=Pettah+Goods+Terminal,+Colombo+11,+Sri+Lanka",
  directionsUrl: "https://www.google.com/maps/dir/?api=1&destination=Pettah+Goods+Terminal,+Colombo+11,+Sri+Lanka",
  officeEmbedMapUrl: "https://maps.google.com/maps?q=Pettah+Goods+Terminal,+Colombo+11,+Sri+Lanka&t=&z=15&ie=UTF8&iwloc=&output=embed",
  operatingHours: "Mon–Sat, 8:00 am – 6:00 pm (24/7 Hotline)",
  phoneNumbers: [
    {
      type: "call",
      display: "0766330916",
      number: "0766330916",
      link: "tel:0766330916",
    },
    {
      type: "whatsapp",
      display: "0766330916",
      number: "0766330916",
      link: "https://wa.me/94766330916",
    },
  ],
  socialLinks: [
    {
      name: "Facebook",
      key: "facebook",
      label: "Facebook",
      url: "https://www.facebook.com/pubudusolutions",
    },
    {
      name: "WhatsApp",
      key: "whatsapp",
      label: "WhatsApp",
      url: "https://wa.me/94766330916",
    },
    {
      name: "YouTube",
      key: "youtube",
      label: "YouTube",
      url: "",
    },
    {
      name: "TikTok",
      key: "tiktok",
      label: "TikTok",
      url: "",
    },
  ],
  footerSocialLinks: [
    {
      name: "Facebook",
      key: "facebook",
      label: "Facebook",
      url: "https://www.facebook.com/pubudusolutions",
    },
    {
      name: "WhatsApp",
      key: "whatsapp",
      label: "WhatsApp",
      url: "https://wa.me/94766330916",
    },
    {
      name: "YouTube",
      key: "youtube",
      label: "YouTube",
      url: "",
    },
    {
      name: "TikTok",
      key: "tiktok",
      label: "TikTok",
      url: "",
    },
  ],
  appLinks: {
    googlePlayUrl: "#",
    appStoreUrl: "#",
    isPublished: false, // React Native driver app is coming soon
  },
  legalLinks: {
    privacyPolicy: "/privacy",
    termsOfService: "/terms",
  },
  routes: {
    home: "/",
    about: "/about",
    findEmptyLorry: "/find-empty-lorry",
    bookVehicle: "/book-vehicle",
    registerVehicle: "/register-vehicle",
    faq: "/faq",
    contact: "/contact",
    reviews: "/reviews",
    login: "/login",
    privacy: "/privacy",
    terms: "/terms",
  },
};
