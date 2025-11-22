export interface Event {
  id: string;
  title: string;
  description: string;
  image: string;
  date: string;
  time: string;
  venue: string;
  price: number;
  totalTickets: number;
  soldTickets: number;
  subAdminId: string;
  createdAt: string;
}

export interface Ticket {
  id: string;
  eventId: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  qrCode: string;
  purchaseDate: string;
  isUsed: boolean;
}

export interface SubAdmin {
  id: string;
  name: string;
  email: string;
  password: string;
  createdAt: string;
}

export interface SuperAdmin {
  id: string;
  email: string;
  password: string;
}

export type UserRole = 'guest' | 'subadmin' | 'superadmin';

export interface AuthState {
  isAuthenticated: boolean;
  role: UserRole;
  userId: string | null;
  email: string | null;
}
