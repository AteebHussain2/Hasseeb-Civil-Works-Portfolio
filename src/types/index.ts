export interface CompanyContact {
  phone: string;
  phone2?: string;
  email: string;
  email2?: string;
  address: string;
  city: string;
  country: string;
  postalCode: string;
  mapLat: number;
  mapLng: number;
}

export interface CompanySocial {
  facebook?: string;
  instagram?: string;
  linkedin?: string;
  youtube?: string;
  whatsapp?: string;
  twitter?: string;
}

export interface CompanyAward {
  title: string;
  org: string;
}

export interface Company {
  name: string;
  tagline: string;
  subTagline: string;
  description: string;
  mission: string;
  vision: string;
  values: string[];
  founded: number;
  registrationNo: string;
  employees: string;
  logo: string;
  contact: CompanyContact;
  serviceAreas: string[];
  workingHours: {
    weekdays: string;
    sunday: string;
  };
  social: CompanySocial;
  certifications: string[];
  awards: CompanyAward[];
}

export interface Service {
  id: number;
  title: string;
  slug: string;
  shortDescription: string;
  description: string;
  icon: string;
  image: string;
  features: string[];
  priceRange: string;
}

export interface Project {
  id: number;
  title: string;
  slug: string;
  description: string;
  shortDescription: string;
  category: 'residential' | 'commercial' | 'renovation' | 'infrastructure';
  location: string;
  year: number;
  client: string;
  status: 'completed' | 'ongoing' | 'upcoming';
  area: string;
  duration: string;
  value: string;
  coverImage: string;
  images: string[];
  features: string[];
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  company: string;
  location: string;
  quote: string;
  rating: number;
  avatar: string;
  projectType: string;
}

export interface Stat {
  id: number;
  value: number;
  suffix: string;
  label: string;
  description: string;
  icon: string;
}

export interface TeamMemberSocial {
  linkedin?: string;
  email?: string;
  twitter?: string;
}

export interface TeamMember {
  id: number;
  name: string;
  role: string;
  bio: string;
  avatar: string;
  qualifications: string;
  social: TeamMemberSocial;
}

export interface FAQ {
  question: string;
  answer: string;
}
