export type UserRole = 'user' | 'organizer' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar: string;
  bio?: string;
  phone?: string;
  location?: string;
  status: 'active' | 'deactivated';
  createdAt: string;
}

export interface TicketType {
  id: string;
  name: string;
  price: number;
  available: number;
  total: number;
  description: string;
  features?: string[];
}

export interface ScheduleItem {
  id: string;
  time: string;
  title: string;
  description?: string;
  speaker?: string;
}

export interface Speaker {
  id: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
  bio?: string;
}

export interface EventCategory {
  id: string;
  name: string;
  slug: string;
  icon: string;
  description: string;
  image: string;
  color: string;
}

export interface EventItem {
  id: string;
  title: string;
  slug: string;
  description: string;
  shortDescription: string;
  category: string;
  image: string;
  bannerImage?: string;
  date: string; // YYYY-MM-DD
  startTime: string; // HH:MM
  endTime: string; // HH:MM
  venue: string;
  address: string;
  city: string;
  organizerId: string;
  organizerName: string;
  organizerAvatar: string;
  capacity: number;
  availableSeats: number;
  price: number; // Starting price
  ticketTypes: TicketType[];
  schedule: ScheduleItem[];
  speakers: Speaker[];
  status: 'published' | 'draft' | 'unpublished';
  featured: boolean;
  rating?: number;
  reviewsCount?: number;
  tags: string[];
  createdAt: string;
}

export interface AttendeeInfo {
  name: string;
  email: string;
  phone?: string;
}

export interface Booking {
  id: string;
  eventId: string;
  eventTitle: string;
  eventDate: string;
  eventTime: string;
  eventVenue: string;
  eventImage: string;
  userId: string;
  userName: string;
  userEmail: string;
  ticketTypeId: string;
  ticketTypeName: string;
  unitPrice: number;
  quantity: number;
  totalAmount: number;
  bookingDate: string;
  status: 'confirmed' | 'cancelled' | 'checked-in';
  qrCodeData: string;
  attendees: AttendeeInfo[];
  checkedInAt?: string;
}

export interface NotificationItem {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: 'booking' | 'reminder' | 'update' | 'system';
  read: boolean;
  timestamp: string;
  link?: string;
}

export interface Review {
  id: string;
  eventId: string;
  userId: string;
  userName: string;
  userAvatar: string;
  rating: number;
  comment: string;
  date: string;
}

export interface CheckInRecord {
  id: string;
  bookingId: string;
  eventId: string;
  scannedBy: string;
  scannedAt: string;
  attendeeName: string;
  ticketTypeName: string;
}

export interface EventFilterOptions {
  searchQuery: string;
  category: string;
  dateRange: string;
  location: string;
  minPrice: number;
  maxPrice: number;
  sortBy: 'popular' | 'date_asc' | 'date_desc' | 'price_asc' | 'price_desc';
}
