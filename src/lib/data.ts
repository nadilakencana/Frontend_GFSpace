import { PlaceHolderImages } from './placeholder-images';

export interface User {
  id: string;
  name: string;
  email: string;
  avatarUrl: string;
  password?: string;
}

export interface Amenity {
  id: string;
  name: string;
  icon: 'Wifi' | 'Coffee' | 'Presentation' | 'Users';
}

export interface Review {
  id: string;
  roomId: string;
  userId: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface Room {
  id: string;
  name: string;
  description: string;
  capacity: number;
  pricePerHour: number;
  amenities: Amenity[];
  images: string[];
  location: string;
}

export interface Booking {
  id: string;
  roomId: string;
  userId: string;
  startTime: string;
  endTime: string;
  totalCost: number;
}

const findImage = (id: string) => PlaceHolderImages.find(img => img.id === id)?.imageUrl || '';

// --- MOCK DATA ---

export const amenities: Amenity[] = [
  { id: '1', name: 'High-speed Wi-Fi', icon: 'Wifi' },
  { id: '2', name: 'Free Coffee & Tea', icon: 'Coffee' },
  { id: '3', name: 'Projector & Screen', icon: 'Presentation' },
  { id: '4', name: 'Whiteboard', icon: 'Presentation' },
];

export const users: User[] = [
  { id: '1', name: 'Siti Aisyah', email: 'siti.aisyah@example.com', password: 'password123', avatarUrl: findImage('user-avatar-5') },
  { id: '2', name: 'Alex Johnson', email: 'alex.j@example.com', password: 'password123', avatarUrl: findImage('user-avatar-1') },
  { id: '3', name: 'Maria Garcia', email: 'maria.g@example.com', avatarUrl: findImage('user-avatar-2') },
  { id: '4', name: 'Sam Chen', email: 'sam.c@example.com', avatarUrl: findImage('user-avatar-3') },
];

export const rooms: Room[] = [
  {
    id: '1',
    name: 'The Visionary Vault',
    description: 'A premium conference room designed for executive meetings and high-stakes presentations. Features state-of-the-art video conferencing and a stunning city view.',
    capacity: 12,
    pricePerHour: 750000,
    amenities: [amenities[0], amenities[1], amenities[2], amenities[3]],
    images: [findImage('conference-room-1'), findImage('conference-room-2')],
    location: 'Floor 2, Tower A',
  },
  {
    id: '2',
    name: 'The Huddle Hub',
    description: 'A cozy and bright meeting room perfect for small team collaborations, brainstorming sessions, or client pitches. Equipped with a large whiteboard and comfortable seating.',
    capacity: 6,
    pricePerHour: 350000,
    amenities: [amenities[0], amenities[1], amenities[3]],
    images: [findImage('small-meeting-room-1'), findImage('small-meeting-room-2')],
    location: 'Floor 1, Tower B',
  },
  {
    id: '3',
    name: 'The Idea Incubator',
    description: 'A dynamic open-plan space that fosters creativity and collaboration. Ideal for workshops, team-building events, or as a flexible co-working area.',
    capacity: 25,
    pricePerHour: 1200000,
    amenities: [amenities[0], amenities[1]],
    images: [findImage('open-space-1')],
    location: 'Ground Floor, Main Hall',
  },
  {
    id: '4',
    name: 'The Focus Den',
    description: 'A quiet, private office designed for intense focus and individual work. Comes with an ergonomic chair, large desk, and high-speed internet. Your personal productivity sanctuary.',
    capacity: 1,
    pricePerHour: 150000,
    amenities: [amenities[0]],
    images: [findImage('private-office-1')],
    location: 'Floor 3, Tower A',
  },
   {
    id: '5',
    name: 'The Grand Assembly',
    description: 'A large, versatile event space suitable for corporate presentations, product launches, or large workshops. Features a stage, professional audio system, and flexible seating arrangements.',
    capacity: 50,
    pricePerHour: 2500000,
    amenities: [amenities[0], amenities[2]],
    images: [findImage('event-space-1')],
    location: 'Floor 5, Convention Center',
  },
  {
    id: '6',
    name: 'The Boardroom',
    description: 'An executive boardroom that exudes professionalism. Perfect for formal meetings with clients or board members. Includes premium furniture and privacy features.',
    capacity: 10,
    pricePerHour: 600000,
    amenities: [amenities[0], amenities[1], amenities[2], amenities[3]],
    images: [findImage('conference-room-2')],
    location: 'Floor 10, Executive Wing',
  }
];

export const reviews: Review[] = [
  { id: '1', roomId: '1', userId: '2', rating: 5, comment: 'Excellent facility, very professional. The view was a nice bonus!', createdAt: '2024-05-10T14:48:00.000Z' },
  { id: '2', roomId: '1', userId: '3', rating: 4, comment: 'Great room for our board meeting. Wi-Fi was a bit spotty at times but overall a good experience.', createdAt: '2024-05-12T11:20:00.000Z' },
  { id: '3', roomId: '2', userId: '4', rating: 5, comment: 'Perfect size for our team of 5. Very clean and had everything we needed.', createdAt: '2024-05-15T09:00:00.000Z' },
];

export const bookings: Booking[] = [
  { id: '1', roomId: '2', userId: '1', startTime: '2024-07-28T09:00:00.000Z', endTime: '2024-07-28T11:00:00.000Z', totalCost: 700000 },
  { id: '2', roomId: '1', userId: '1', startTime: '2024-05-20T14:00:00.000Z', endTime: '2024-05-20T17:00:00.000Z', totalCost: 2250000 },
];

// --- API FUNCTIONS (MOCK) ---

const MOCK_API_DELAY = 500;

export const getRooms = async (): Promise<Room[]> => {
  return new Promise(resolve => setTimeout(() => resolve(rooms), MOCK_API_DELAY));
};

export const getRoomById = async (id: string): Promise<Room | undefined> => {
  return new Promise(resolve => setTimeout(() => resolve(rooms.find(r => r.id === id)), MOCK_API_DELAY));
};

export const getReviewsByRoomId = async (roomId: string): Promise<Review[]> => {
  return new Promise(resolve => setTimeout(() => resolve(reviews.filter(r => r.roomId === roomId)), MOCK_API_DELAY));
};

export const getUserById = async (id: string): Promise<User | undefined> => {
    return new Promise(resolve => setTimeout(() => resolve(users.find(u => u.id === id)), MOCK_API_DELAY));
}

export const getBookingsByUserId = async (userId: string): Promise<Booking[]> => {
    return new Promise(resolve => setTimeout(() => resolve(bookings.filter(b => b.userId === userId)), MOCK_API_DELAY));
}