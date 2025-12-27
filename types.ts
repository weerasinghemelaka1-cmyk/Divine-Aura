
export enum OrderStatus {
  PENDING = 'PENDING',
  AWAITING_PAYMENT = 'AWAITING_PAYMENT',
  PAID = 'PAID',
  PROCESSING = 'PROCESSING',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED'
}

export type DeliverySpeed = 'standard' | '1day' | '6hour' | '2hour';

export interface Review {
  author: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  image: string;
  imageAlt?: string;
  category?: string;
  tag?: string;
  metaTitle?: string;
  metaDescription?: string;
  reviews?: Review[];
  schemaMarkup?: string;
}

export interface User {
  id: string;
  email: string;
  password?: string;
  name: string;
  birthday: string;
  job: string;
  maritalStatus: string;
  address: string;
  country: string;
  whatsapp: string;
  profileImageUrl?: string;
  auraPoints: number; 
  createdAt: string;
  isVerified: boolean;
}

export interface SanctumSettings {
  googleClientId: string;
  googleClientSecret: string;
  enableGoogleLogin: boolean;
  smtpHost: string;
  smtpUser: string;
  verificationEmailSubject: string;
  bankName: string;
  accountNumber: string;
  accountHolder: string;
  paypalEmail: string;
  price1Day: number;
  price6Hour: number;
  price2Hour: number;
  priceAngelGuidance: number;
  logoUrl: string;
  seoTitle: string;
  seoDescription: string;
  seoKeywords: string;
}

export interface Order {
  id: string;
  userId?: string; 
  productId: string;
  productName: string;
  price: number;
  currency: 'LKR' | 'USD';
  withAngelGuidance?: boolean;
  deliverySpeed: DeliverySpeed;
  customerName: string;
  email: string;
  address: string;
  country: string;
  birthday: string;
  job: string;
  maritalStatus: string;
  whatsapp: string;
  selfieUrl?: string;
  paymentSlipUrl?: string;
  readingImages?: string[]; // Multiple images for the spread
  status: OrderStatus;
  createdAt: string;
  pdfUrl?: string;
  messages: Message[];
}

export interface Message {
  id: string;
  sender: 'admin' | 'user';
  text: string;
  timestamp: string;
}

export interface CartItem {
  id: string;
  product: Product;
  quantity: number;
  withAngelGuidance: boolean;
  deliverySpeed: DeliverySpeed;
}
