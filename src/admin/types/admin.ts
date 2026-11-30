// ============================================================
// Admin Dashboard - TypeScript Types
// ============================================================

export interface AdminUser {
  id: number;
  name: string;
  username?: string;
  email: string;
  role: 'super_admin' | 'admin';
  avatar_url?: string;
  created_at: string;
  updated_at: string;
}

export interface AuthState {
  user: AdminUser | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

export interface LoginCredentials {
  username: string;
  password: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

export interface PaginatedResponse<T> {
  success: boolean;
  data: T[];
  meta: {
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
  };
}

// --- Services ---
export interface AdminService {
  id: number;
  title: string;
  slug: string;
  short_desc: string;
  full_desc?: string;
  badge?: string;
  category?: string;
  order: number;
  is_active: boolean;
  images: ServiceImage[];
  created_at: string;
  updated_at: string;
}

export interface ServiceImage {
  id: number;
  service_id: number;
  image_key: string;
  image_url: string;
  alt_text?: string;
  is_main: boolean;
  order: number;
}

// --- Gallery ---
export interface AdminGalleryItem {
  id: number;
  title: string;
  slug: string;
  category: string;
  category_name: string;
  location?: string;
  province?: string;
  regency?: string;
  district?: string;
  village?: string;
  address_detail?: string;
  description?: string;
  order: number;
  is_featured: boolean;
  images: GalleryImage[];
  created_at: string;
  updated_at: string;
}

export interface RegionOption {
  id: string;
  name: string;
}

export interface GalleryImage {
  id: number;
  gallery_item_id: number;
  image_key: string;
  image_url: string;
  alt_text?: string;
  is_main: boolean;
}

// --- Testimonials ---
export interface AdminTestimonial {
  id: number;
  name: string;
  location: string;
  rating: number;
  content: string;
  avatar_key?: string;
  avatar_url?: string;
  service_type?: string;
  is_active: boolean;
  order: number;
  created_at: string;
  updated_at: string;
}

// --- Areas ---
export interface AdminArea {
  id: number;
  name: string;
  slug: string;
  province: string;
  regency: string;
  district: string;
  tier: 'utama' | 'sekunder' | 'tersier';
  is_active: boolean;
  villages?: AreaVillage[];
  created_at: string;
  updated_at: string;
}

export interface AreaVillage {
  id: number;
  area_id: number;
  name: string;
  slug: string;
}

// --- FAQs ---
export interface AdminFaq {
  id: number;
  question: string;
  answer: string;
  order: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

// --- Inquiries ---
export interface AdminInquiry {
  id: number;
  name: string;
  phone: string;
  email?: string;
  service?: string;
  location?: string;
  message?: string;
  status: 'baru' | 'diproses' | 'selesai' | 'dibatalkan';
  source?: string;
  created_at: string;
  updated_at: string;
}

// --- Company Settings ---
export interface CompanySetting {
  id: number;
  key: string;
  value: string;
  updated_at: string;
}

// --- Media ---
export interface MediaFile {
  id: number;
  filename: string;
  original_name: string;
  mime_type: string;
  size: number;
  r2_key: string;
  public_url: string;
  alt_text?: string;
  uploaded_by?: number;
  created_at: string;
}

// --- AI Assistant ---
export interface AIMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export interface AIAssistRequest {
  prompt: string;
  context?: string;
  page?: string;
  mode?: 'chat' | 'inline';
  params?: Record<string, string>;
}

// --- Dashboard Stats ---
export interface DashboardStats {
  total_services: number;
  total_gallery: number;
  total_testimonials: number;
  total_areas: number;
  total_inquiries: number;
  new_inquiries: number;
  total_faqs: number;
}

// --- Upload ---
export interface UploadedFile {
  id?: number;
  file?: File;
  preview: string;
  name: string;
  alt_text: string;
  is_main: boolean;
  uploaded: boolean;
  r2_key?: string;
  public_url?: string;
  progress?: number;
  error?: string;
}
