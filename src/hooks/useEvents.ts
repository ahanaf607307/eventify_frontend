import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { EventStatus } from '@/lib/config';

export interface EventHighlight {
  dressCode?: string;
  workshops?: number;
  wifiAvailable?: boolean;
  parkingFacility?: string;
}

export interface EventCategory {
  id: string;
  name: string;
  slug: string;
  iconUrl?: string | null;
}

export interface EventData {
  id: string;
  title: string;
  slug: string;
  description?: string | null;
  about?: string | null;
  ticketPrice: number;
  location: string;
  date: string;
  time: string;
  eventHighlight?: EventHighlight | null;
  seatCount: number;
  availableSeats: number;
  bannerUrl?: string | null;
  bannerUrlPath?: string | null;
  images?: string[];
  status: EventStatus;
  isFeatured: boolean;
  isActive: boolean;
  categoryId: string;
  category?: EventCategory;
  createdAt: string;
}

interface EventsParams {
  page?: number;
  limit?: number;
  searchTerm?: string;
  categoryId?: string;
  status?: string;
  sort?: string;
  maxPrice?: number;
  isFeatured?: boolean;
}

export function useEvents(params: EventsParams = {}) {
  return useQuery({
    queryKey: ['events', params],
    queryFn: async () => {
      const res = await api.get('/events', { params });
      return res.data;
    },
  });
}

export const FALLBACK_EVENTS: Record<string, Partial<EventData>> = {
  'evt-ai-summit-2026': {
    id: 'evt-ai-summit-2026',
    title: 'Global AI & Deep Tech Leadership Summit 2026',
    slug: 'ai-summit-2026',
    description: 'Join industry pioneers, venture capitalists, and top researchers exploring generative systems, autonomous computing, and next-generation enterprise infrastructure.',
    about: 'Join industry pioneers, venture capitalists, and top researchers exploring generative systems, autonomous computing, and next-generation enterprise infrastructure.',
    ticketPrice: 2500,
    location: 'Bangabandhu International Conference Centre (BICC), Dhaka',
    date: '2026-12-15T09:00:00.000Z',
    time: '09:30 AM - 05:00 PM',
    seatCount: 500,
    availableSeats: 120,
    status: 'UPCOMING',
    isFeatured: true,
    isActive: true,
    categoryId: 'cat-tech',
    category: { id: 'cat-tech', name: 'Technology & AI', slug: 'tech' },
    bannerUrl: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=1000',
    eventHighlight: {
      dressCode: 'Business Casual',
      workshops: 4,
      wifiAvailable: true,
      parkingFacility: 'Free Valet Parking',
    },
    createdAt: new Date().toISOString(),
  },
  'evt-neon-music-fest': {
    id: 'evt-neon-music-fest',
    title: 'Echoes Neon Horizon Music Festival & DJ Arena',
    slug: 'neon-music-fest',
    description: 'Experience 8 hours of electrifying live performances, international electronic artists, laser showcases, and immersive spatial soundscapes.',
    about: 'Experience 8 hours of electrifying live performances, international electronic artists, laser showcases, and immersive spatial soundscapes.',
    ticketPrice: 1800,
    location: 'Army Stadium, Banani, Dhaka',
    date: '2026-12-22T17:00:00.000Z',
    time: '05:00 PM - 11:30 PM',
    seatCount: 3000,
    availableSeats: 480,
    status: 'UPCOMING',
    isFeatured: true,
    isActive: true,
    categoryId: 'cat-music',
    category: { id: 'cat-music', name: 'Live Concerts', slug: 'concert' },
    bannerUrl: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=1000',
    eventHighlight: {
      dressCode: 'Festival / Casual',
      workshops: 0,
      wifiAvailable: true,
      parkingFacility: 'Public Stadium Parking',
    },
    createdAt: new Date().toISOString(),
  },
  'evt-founders-masterclass': {
    id: 'evt-founders-masterclass',
    title: 'NextGen Startup Founders & Venture Masterclass',
    slug: 'founders-masterclass',
    description: 'An intensive executive masterclass focusing on seed-to-Series-A fundraising, cross-border corporate governance, and zero-to-one product market fit.',
    about: 'An intensive executive masterclass focusing on seed-to-Series-A fundraising, cross-border corporate governance, and zero-to-one product market fit.',
    ticketPrice: 3500,
    location: 'Radisson Blu Water Garden, Airport Road, Dhaka',
    date: '2026-12-28T10:00:00.000Z',
    time: '10:00 AM - 04:00 PM',
    seatCount: 150,
    availableSeats: 25,
    status: 'UPCOMING',
    isFeatured: true,
    isActive: true,
    categoryId: 'cat-business',
    category: { id: 'cat-business', name: 'Business & Startups', slug: 'business' },
    bannerUrl: 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?q=80&w=1000',
    eventHighlight: {
      dressCode: 'Formal / Smart Casual',
      workshops: 2,
      wifiAvailable: true,
      parkingFacility: 'Hotel Valet Available',
    },
    createdAt: new Date().toISOString(),
  },
  'evt-esports-championship': {
    id: 'evt-esports-championship',
    title: 'Apex Champions Grand Finals & Gaming Expo',
    slug: 'esports-championship',
    description: 'The national finals where top gaming squads battle live on massive LED stages for the championship cup and cash pool.',
    about: 'The national finals where top gaming squads battle live on massive LED stages for the championship cup and cash pool.',
    ticketPrice: 850,
    location: 'ICCB Hall 4, Bashundhara, Dhaka',
    date: '2027-01-08T14:00:00.000Z',
    time: '02:00 PM - 09:00 PM',
    seatCount: 1200,
    availableSeats: 350,
    status: 'UPCOMING',
    isFeatured: true,
    isActive: true,
    categoryId: 'cat-esports',
    category: { id: 'cat-esports', name: 'Esports & Gaming', slug: 'esports' },
    bannerUrl: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=1000',
    eventHighlight: {
      dressCode: 'Casual',
      workshops: 1,
      wifiAvailable: true,
      parkingFacility: 'ICCB Basement Parking',
    },
    createdAt: new Date().toISOString(),
  },
  'evt-cloud-devops-bootcamp': {
    id: 'evt-cloud-devops-bootcamp',
    title: 'Kubernetes, Cloud Architecture & DevOps Hands-on',
    slug: 'cloud-devops-bootcamp',
    description: 'Full-day hands-on cloud native architectural lab covering CI/CD pipelines, container orchestration, and multi-region failover.',
    about: 'Full-day hands-on cloud native architectural lab covering CI/CD pipelines, container orchestration, and multi-region failover.',
    ticketPrice: 4200,
    location: 'The Westin Dhaka, Gulshan 2',
    date: '2027-01-14T09:00:00.000Z',
    time: '09:00 AM - 06:00 PM',
    seatCount: 80,
    availableSeats: 12,
    status: 'UPCOMING',
    isFeatured: true,
    isActive: true,
    categoryId: 'cat-workshops',
    category: { id: 'cat-workshops', name: 'Workshops & Bootcamps', slug: 'workshop' },
    bannerUrl: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=1000',
    eventHighlight: {
      dressCode: 'Smart Casual',
      workshops: 6,
      wifiAvailable: true,
      parkingFacility: 'Westin Valet',
    },
    createdAt: new Date().toISOString(),
  },
  'evt-creative-design-conf': {
    id: 'evt-creative-design-conf',
    title: 'DesignCraft Global UX, Product & Motion Conference',
    slug: 'creative-design-conf',
    description: 'Celebrate visual storytelling, product typography, interaction patterns, and human-computer interfaces with global design directors.',
    about: 'Celebrate visual storytelling, product typography, interaction patterns, and human-computer interfaces with global design directors.',
    ticketPrice: 1500,
    location: 'Sheraton Dhaka, Banani',
    date: '2027-01-20T11:00:00.000Z',
    time: '11:00 AM - 06:30 PM',
    seatCount: 300,
    availableSeats: 85,
    status: 'UPCOMING',
    isFeatured: true,
    isActive: true,
    categoryId: 'cat-design',
    category: { id: 'cat-design', name: 'Design & Creative', slug: 'design' },
    bannerUrl: 'https://images.unsplash.com/photo-1523580494863-6f3031224c94?q=80&w=1000',
    eventHighlight: {
      dressCode: 'Creative / Casual',
      workshops: 2,
      wifiAvailable: true,
      parkingFacility: 'Hotel Parking',
    },
    createdAt: new Date().toISOString(),
  },
};

export const FALLBACK_EVENTS_LIST: EventData[] = Object.values(FALLBACK_EVENTS) as EventData[];

export function useEvent(id: string) {
  return useQuery<EventData>({
    queryKey: ['event', id],
    queryFn: async () => {
      try {
        const res = await api.get(`/events/${id}`);
        if (res.data?.data) return res.data.data;
      } catch (err) {
        if (FALLBACK_EVENTS[id]) {
          return FALLBACK_EVENTS[id] as EventData;
        }
        throw err;
      }
      if (FALLBACK_EVENTS[id]) {
        return FALLBACK_EVENTS[id] as EventData;
      }
      throw new Error('Event not found');
    },
    enabled: !!id,
  });
}

export function useCreateEvent() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (formData: FormData) => {
      const res = await api.post('/events', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['events'] });
    },
  });
}

export function useUpdateEvent(id: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (formData: FormData) => {
      const res = await api.patch(`/events/${id}`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['events'] });
      queryClient.invalidateQueries({ queryKey: ['event', id] });
    },
  });
}

export function useDeleteEvent() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      const res = await api.delete(`/events/${id}`);
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['events'] });
    },
  });
}
export type { EventsParams };
