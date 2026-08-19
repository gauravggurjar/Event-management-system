import { EventItem, EventCategory, User, Booking, NotificationItem, CheckInRecord } from '@/types';
import { INITIAL_EVENTS, INITIAL_CATEGORIES, INITIAL_USERS, INITIAL_BOOKINGS, INITIAL_NOTIFICATIONS } from './initial-data';

const STORAGE_KEYS = {
  EVENTS: 'evently_events',
  CATEGORIES: 'evently_categories',
  USERS: 'evently_users',
  BOOKINGS: 'evently_bookings',
  NOTIFICATIONS: 'evently_notifications',
  CHECK_INS: 'evently_checkins',
  FAVORITES: 'evently_favorites',
};

// Safe helper for LocalStorage
const getStorageItem = <T>(key: string, fallback: T): T => {
  if (typeof window === 'undefined') return fallback;
  try {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : fallback;
  } catch (err) {
    console.error(`Error reading ${key} from localStorage:`, err);
    return fallback;
  }
};

const setStorageItem = <T>(key: string, value: T): void => {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (err) {
    console.error(`Error writing ${key} to localStorage:`, err);
  }
};

// Initialize default data if empty
export const initializeData = (): void => {
  if (typeof window === 'undefined') return;

  if (!localStorage.getItem(STORAGE_KEYS.EVENTS)) {
    setStorageItem(STORAGE_KEYS.EVENTS, INITIAL_EVENTS);
  }
  if (!localStorage.getItem(STORAGE_KEYS.CATEGORIES)) {
    setStorageItem(STORAGE_KEYS.CATEGORIES, INITIAL_CATEGORIES);
  }
  if (!localStorage.getItem(STORAGE_KEYS.USERS)) {
    setStorageItem(STORAGE_KEYS.USERS, INITIAL_USERS);
  }
  if (!localStorage.getItem(STORAGE_KEYS.BOOKINGS)) {
    setStorageItem(STORAGE_KEYS.BOOKINGS, INITIAL_BOOKINGS);
  }
  if (!localStorage.getItem(STORAGE_KEYS.NOTIFICATIONS)) {
    setStorageItem(STORAGE_KEYS.NOTIFICATIONS, INITIAL_NOTIFICATIONS);
  }
  if (!localStorage.getItem(STORAGE_KEYS.CHECK_INS)) {
    setStorageItem(STORAGE_KEYS.CHECK_INS, []);
  }
  if (!localStorage.getItem(STORAGE_KEYS.FAVORITES)) {
    setStorageItem(STORAGE_KEYS.FAVORITES, ['evt-1', 'evt-4']);
  }
};

// --- EVENTS ---
export const getEvents = (): EventItem[] => {
  return getStorageItem(STORAGE_KEYS.EVENTS, INITIAL_EVENTS);
};

export const getEventById = (id: string): EventItem | undefined => {
  const events = getEvents();
  return events.find((e) => e.id === id);
};

export const createEvent = (newEvent: Omit<EventItem, 'id' | 'createdAt' | 'slug' | 'availableSeats'>): EventItem => {
  const events = getEvents();
  const id = `evt-${Date.now().toString().slice(-6)}`;
  const slug = newEvent.title.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  const eventToSave: EventItem = {
    ...newEvent,
    id,
    slug,
    availableSeats: newEvent.capacity,
    rating: 5.0,
    reviewsCount: 0,
    createdAt: new Date().toISOString().split('T')[0],
  };

  const updatedEvents = [eventToSave, ...events];
  setStorageItem(STORAGE_KEYS.EVENTS, updatedEvents);
  return eventToSave;
};

export const updateEvent = (id: string, updates: Partial<EventItem>): EventItem | null => {
  const events = getEvents();
  const index = events.findIndex((e) => e.id === id);
  if (index === -1) return null;

  events[index] = { ...events[index], ...updates };
  setStorageItem(STORAGE_KEYS.EVENTS, events);
  return events[index];
};

export const deleteEvent = (id: string): boolean => {
  const events = getEvents();
  const filtered = events.filter((e) => e.id !== id);
  if (filtered.length === events.length) return false;
  setStorageItem(STORAGE_KEYS.EVENTS, filtered);
  return true;
};

// --- CATEGORIES ---
export const getCategories = (): EventCategory[] => {
  return getStorageItem(STORAGE_KEYS.CATEGORIES, INITIAL_CATEGORIES);
};

// --- BOOKINGS ---
export const getBookings = (): Booking[] => {
  return getStorageItem(STORAGE_KEYS.BOOKINGS, INITIAL_BOOKINGS);
};

export const getBookingById = (id: string): Booking | undefined => {
  const bookings = getBookings();
  return bookings.find((b) => b.id.toLowerCase() === id.toLowerCase());
};

export const createBooking = (bookingData: {
  eventId: string;
  userId: string;
  userName: string;
  userEmail: string;
  ticketTypeId: string;
  quantity: number;
  attendees: { name: string; email: string; phone?: string }[];
}): Booking | null => {
  const event = getEventById(bookingData.eventId);
  if (!event) return null;

  const ticketType = event.ticketTypes.find((t) => t.id === bookingData.ticketTypeId);
  if (!ticketType || ticketType.available < bookingData.quantity) return null;

  // Deduct available seats
  ticketType.available -= bookingData.quantity;
  event.availableSeats -= bookingData.quantity;
  updateEvent(event.id, {
    ticketTypes: event.ticketTypes,
    availableSeats: event.availableSeats,
  });

  const bookingId = `BKG-${Math.floor(1000 + Math.random() * 9000)}`;
  const qrCodeData = `EVENTLY-${bookingId}-${bookingData.userId}-${event.id}`;
  const totalAmount = ticketType.price * bookingData.quantity;

  const newBooking: Booking = {
    id: bookingId,
    eventId: event.id,
    eventTitle: event.title,
    eventDate: event.date,
    eventTime: event.startTime,
    eventVenue: `${event.venue}, ${event.city}`,
    eventImage: event.image,
    userId: bookingData.userId,
    userName: bookingData.userName,
    userEmail: bookingData.userEmail,
    ticketTypeId: ticketType.id,
    ticketTypeName: ticketType.name,
    unitPrice: ticketType.price,
    quantity: bookingData.quantity,
    totalAmount,
    bookingDate: new Date().toISOString().split('T')[0],
    status: 'confirmed',
    qrCodeData,
    attendees: bookingData.attendees,
  };

  const bookings = getBookings();
  setStorageItem(STORAGE_KEYS.BOOKINGS, [newBooking, ...bookings]);

  // Create notification
  addNotification({
    userId: bookingData.userId,
    title: 'Booking Confirmed 🎉',
    message: `Your ${newBooking.quantity} x ${newBooking.ticketTypeName} pass for ${event.title} is confirmed!`,
    type: 'booking',
    link: `/ticket/${newBooking.id}`,
  });

  return newBooking;
};

export const updateBookingStatus = (id: string, status: 'confirmed' | 'cancelled' | 'checked-in'): boolean => {
  const bookings = getBookings();
  const index = bookings.findIndex((b) => b.id.toLowerCase() === id.toLowerCase());
  if (index === -1) return false;

  bookings[index].status = status;
  if (status === 'checked-in') {
    bookings[index].checkedInAt = new Date().toISOString();
  }

  setStorageItem(STORAGE_KEYS.BOOKINGS, bookings);
  return true;
};

// --- CHECK-IN SCANNER ---
export const getCheckIns = (): CheckInRecord[] => {
  return getStorageItem(STORAGE_KEYS.CHECK_INS, []);
};

export const checkInAttendee = (bookingId: string, scannedBy: string): { success: boolean; message: string; booking?: Booking } => {
  const booking = getBookingById(bookingId);
  if (!booking) {
    return { success: false, message: 'Invalid Booking ID or QR Code.' };
  }

  if (booking.status === 'cancelled') {
    return { success: false, message: 'This booking has been cancelled.' };
  }

  if (booking.status === 'checked-in') {
    return { success: false, message: `Attendee already checked in at ${booking.checkedInAt ? new Date(booking.checkedInAt).toLocaleTimeString() : 'earlier'}.`, booking };
  }

  updateBookingStatus(booking.id, 'checked-in');

  const checkIns = getCheckIns();
  const record: CheckInRecord = {
    id: `chk-${Date.now()}`,
    bookingId: booking.id,
    eventId: booking.eventId,
    scannedBy,
    scannedAt: new Date().toISOString(),
    attendeeName: booking.userName,
    ticketTypeName: booking.ticketTypeName,
  };

  setStorageItem(STORAGE_KEYS.CHECK_INS, [record, ...checkIns]);
  return { success: true, message: `Check-in successful! Welcome, ${booking.userName}`, booking };
};

// --- USERS ---
export const getUsers = (): User[] => {
  return getStorageItem(STORAGE_KEYS.USERS, INITIAL_USERS);
};

export const updateUserStatus = (userId: string, status: 'active' | 'deactivated'): void => {
  const users = getUsers();
  const user = users.find((u) => u.id === userId);
  if (user) {
    user.status = status;
    setStorageItem(STORAGE_KEYS.USERS, users);
  }
};

export const updateUserRole = (userId: string, role: User['role']): void => {
  const users = getUsers();
  const user = users.find((u) => u.id === userId);
  if (user) {
    user.role = role;
    setStorageItem(STORAGE_KEYS.USERS, users);
  }
};

// --- NOTIFICATIONS ---
export const getNotifications = (userId: string): NotificationItem[] => {
  const notifs = getStorageItem<NotificationItem[]>(STORAGE_KEYS.NOTIFICATIONS, INITIAL_NOTIFICATIONS);
  return notifs.filter((n) => n.userId === userId || n.userId === 'all');
};

export const markNotificationRead = (id: string): void => {
  const notifs = getStorageItem<NotificationItem[]>(STORAGE_KEYS.NOTIFICATIONS, INITIAL_NOTIFICATIONS);
  const updated = notifs.map((n) => (n.id === id ? { ...n, read: true } : n));
  setStorageItem(STORAGE_KEYS.NOTIFICATIONS, updated);
};

export const addNotification = (notif: Omit<NotificationItem, 'id' | 'timestamp' | 'read'>): void => {
  const notifs = getStorageItem<NotificationItem[]>(STORAGE_KEYS.NOTIFICATIONS, INITIAL_NOTIFICATIONS);
  const newNotif: NotificationItem = {
    ...notif,
    id: `notif-${Date.now()}`,
    read: false,
    timestamp: new Date().toISOString().replace('T', ' ').slice(0, 16),
  };
  setStorageItem(STORAGE_KEYS.NOTIFICATIONS, [newNotif, ...notifs]);
};

// --- FAVORITES ---
export const getFavorites = (userId: string): string[] => {
  return getStorageItem<string[]>(STORAGE_KEYS.FAVORITES, ['evt-1', 'evt-4']);
};

export const toggleFavorite = (userId: string, eventId: string): string[] => {
  const favs = getFavorites(userId);
  const exists = favs.includes(eventId);
  const updated = exists ? favs.filter((id) => id !== eventId) : [...favs, eventId];
  setStorageItem(STORAGE_KEYS.FAVORITES, updated);
  return updated;
};

// Reset demo data
export const resetToDemoData = (): void => {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEYS.EVENTS, JSON.stringify(INITIAL_EVENTS));
  localStorage.setItem(STORAGE_KEYS.CATEGORIES, JSON.stringify(INITIAL_CATEGORIES));
  localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(INITIAL_USERS));
  localStorage.setItem(STORAGE_KEYS.BOOKINGS, JSON.stringify(INITIAL_BOOKINGS));
  localStorage.setItem(STORAGE_KEYS.NOTIFICATIONS, JSON.stringify(INITIAL_NOTIFICATIONS));
  localStorage.setItem(STORAGE_KEYS.CHECK_INS, JSON.stringify([]));
  localStorage.setItem(STORAGE_KEYS.FAVORITES, JSON.stringify(['evt-1', 'evt-4']));
};
