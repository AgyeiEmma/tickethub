import { Event, Ticket, SubAdmin, User } from '@/types';

// In-memory storage for events (in production, this would be a database)
let eventsStore: Event[] = [
  {
    id: '1',
    title: 'Summer Music Festival 2024',
    description: 'Join us for an unforgettable night of live music featuring top artists from around the world.',
    image: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=800&q=80',
    date: '2024-07-15',
    time: '18:00',
    venue: 'Central Park Arena',
    price: 75,
    totalTickets: 500,
    soldTickets: 342,
    subAdminId: 'sub-1',
    createdAt: '2024-01-10',
  },
  {
    id: '2',
    title: 'Tech Conference 2024',
    description: 'Explore the latest innovations in technology with industry leaders and networking opportunities.',
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80',
    date: '2024-08-20',
    time: '09:00',
    venue: 'Convention Center',
    price: 150,
    totalTickets: 300,
    soldTickets: 245,
    subAdminId: 'sub-1',
    createdAt: '2024-01-15',
  },
  {
    id: '3',
    title: 'Food & Wine Expo',
    description: 'Taste exquisite dishes and wines from renowned chefs and wineries.',
    image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&q=80',
    date: '2024-09-05',
    time: '17:00',
    venue: 'Grand Hotel Ballroom',
    price: 95,
    totalTickets: 200,
    soldTickets: 180,
    subAdminId: 'sub-1',
    createdAt: '2024-01-20',
  },
  {
    id: '4',
    title: 'Art Gallery Opening',
    description: 'Experience contemporary art from emerging and established artists.',
    image: 'https://images.unsplash.com/photo-1531243269054-5ebf6f34081e?w=800&q=80',
    date: '2024-07-30',
    time: '19:00',
    venue: 'Modern Art Museum',
    price: 45,
    totalTickets: 150,
    soldTickets: 89,
    subAdminId: 'sub-1',
    createdAt: '2024-01-25',
  },
];

// Export getter and setter functions
export const mockEvents = eventsStore;

export const getEvents = () => eventsStore;

export const addEvent = (event: Event) => {
  eventsStore.push(event);
  return event;
};

export const updateEvent = (id: string, updatedEvent: Partial<Event>) => {
  const index = eventsStore.findIndex(e => e.id === id);
  if (index !== -1) {
    eventsStore[index] = { ...eventsStore[index], ...updatedEvent };
    return eventsStore[index];
  }
  return null;
};

export const deleteEvent = (id: string) => {
  const index = eventsStore.findIndex(e => e.id === id);
  if (index !== -1) {
    eventsStore.splice(index, 1);
    return true;
  }
  return false;
};

// Tickets storage
let ticketsStore: Ticket[] = [];

export const mockTickets = ticketsStore;

export const getTickets = () => ticketsStore;

export const addTicket = (ticket: Ticket) => {
  ticketsStore.push(ticket);
  return ticket;
};

export const getTicketsByUserId = (userId: string) => {
  return ticketsStore.filter(ticket => ticket.userId === userId);
};

export const getTicketsByEventId = (eventId: string) => {
  return ticketsStore.filter(ticket => ticket.eventId === eventId);
};

// Users storage
let usersStore: User[] = [];

export const mockUsers = usersStore;

export const getUsers = () => usersStore;

export const addUser = (user: User) => {
  usersStore.push(user);
  return user;
};

export const getUserByEmail = (email: string) => {
  return usersStore.find(user => user.email === email);
};

export const updateUser = (id: string, updatedUser: Partial<User>) => {
  const index = usersStore.findIndex(u => u.id === id);
  if (index !== -1) {
    usersStore[index] = { ...usersStore[index], ...updatedUser };
    return usersStore[index];
  }
  return null;
};

// Sub Admins storage
let subAdminsStore: SubAdmin[] = [
  {
    id: 'sub-1',
    name: 'John Smith',
    email: 'subadmin@ticketapp.com',
    password: 'sub123',
    createdAt: '2024-01-01',
  },
];

export const mockSubAdmins = subAdminsStore;

export const addSubAdmin = (subAdmin: SubAdmin) => {
  subAdminsStore.push(subAdmin);
  return subAdmin;
};

export const getSubAdminByEmail = (email: string) => {
  return subAdminsStore.find(admin => admin.email === email);
};
