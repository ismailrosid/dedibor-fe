/**
 * DEDI BOR - TypeScript Interfaces & Types
 * Mendefinisikan struktur data lengkap untuk Company Profile, Services,
 * Advantages, Gallery, Areas, Testimonials, FAQs, dan Kontak / Pesan.
 * Memudahkan integrasi dengan Backend REST API di masa mendatang.
 */

export interface CompanyAddress {
  street: string;
  subdistrict: string;
  city: string;
  province: string;
  postalCode: string;
  full: string;
}

export interface CompanyOperatingHours {
  weekday: string;
  weekend: string;
  emergency: string;
}

export interface CompanySocials {
  facebook?: string;
  instagram?: string;
  youtube?: string;
}

export interface CompanyProfile {
  id?: string;
  name: string;
  tagline: string;
  logoUrl?: string;
  foundedYear: number;
  phoneDisplay: string;
  phoneRaw: string;
  whatsappNumber: string;
  email: string;
  address: CompanyAddress;
  operatingHours: CompanyOperatingHours;
  socials?: CompanySocials;
  googleMapsEmbedUrl?: string;
  googleMapsUrl?: string;
}

export type ServiceCategory = 'drilling' | 'pump' | 'grounding' | 'plumbing' | 'maintenance';

export interface ServiceItem {
  id: string;
  category: ServiceCategory;
  title: string;
  shortDesc: string;
  fullDesc: string;
  specs: string[];
  imageUrl: string;
  badge: string;
  order?: number;
  isActive?: boolean;
}

export interface AdvantageItem {
  id?: string;
  icon: 'users' | 'shield-check' | 'tool' | 'message-square' | 'building';
  title: string;
  desc: string;
  order?: number;
}

export interface GalleryItem {
  id?: string;
  title: string;
  category: ServiceCategory;
  categoryName: string;
  location: string;
  imageUrl: string;
  images?: { url: string; alt?: string }[];
  desc: string;
  order?: number;
  featured?: boolean;
}

export type AreaTier = 'Area Utama' | 'Area Jangkauan' | 'By Request';

export interface MainRegionCard {
  id: string;
  name: string;
  tier: AreaTier;
  slug?: string;
  description?: string;
}

export interface DistrictItem {
  id: string;
  name: string;
  slug?: string;
  tier: AreaTier;
  villages: string[];
}

export interface RegencyItem {
  id: string;
  name: string;
  slug?: string;
  tier: AreaTier;
  districts: DistrictItem[];
}

export interface ProvinceItem {
  id: string;
  name: string;
  regencies: RegencyItem[];
}

export interface LocalSeoAreaContent {
  slug: string;
  name: string;
  type: 'Kabupaten/Kota' | 'Kecamatan';
  parentRegion?: string;
  tier: AreaTier;
  title: string;
  metaDescription: string;
  h1: string;
  leadText: string;
  soilCharacteristics: string;
  typicalDepth: string;
  recommendedPump: string;
  keyHighlights: string[];
  coveredDistrictsOrVillages: string[];
}

export interface ServiceArea {
  id?: string;
  name: string;
  region: string;
  status: string;
  badge: string;
}

export interface TestimonialItem {
  id?: string;
  name: string;
  role: string;
  location: string;
  service: string;
  rating: number;
  content: string;
  avatarUrl?: string;
}

export interface FaqItem {
  id?: string;
  question: string;
  answer: string;
  category?: string;
  order?: number;
}

export interface ContactInquiryPayload {
  name: string;
  phone: string;
  service: string;
  location?: string;
  message?: string;
}

export interface EstimatorPayload {
  serviceType: string;
  propertyType: string;
  location: string;
  estimatedDepth: number;
  notes?: string;
}

export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data: T;
}
