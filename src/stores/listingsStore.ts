import { create } from 'zustand';

export type Listing = {
  id: number;
  title: string;
  price: number;
  originalPrice: number;
  condition: string;
  seller: string;
  sellerId: number;
  college: string;
  year: string;
  rating: number;
  reviews: number;
  image: string;
  verified: boolean;
  escrow: boolean;
  wishlist: boolean;
  category: string;
  description: string;
  status?: 'active' | 'sold' | 'removed' | 'pending';
  createdAt: Date;
};

export type EscrowState = 'NONE' | 'INITIATED' | 'ESCROW_HOLD' | 'DELIVERED' | 'RELEASED';

interface ListingsState {
  listings: Listing[];
  escrowStates: Record<number, EscrowState>;
  addListing: (listing: Omit<Listing, 'id' | 'createdAt'>) => void;
  setEscrowState: (listingId: number, state: EscrowState) => void;
  getListingById: (id: number) => Listing | undefined;
}

const initialListings: Listing[] = [
  {
    id: 1,
    title: "Engineering Drawing Kit",
    price: 450,
    originalPrice: 800,
    condition: "Like New",
    seller: "Rahul S.",
    sellerId: 101,
    college: "IIT Delhi",
    year: "2nd Year",
    rating: 4.9,
    reviews: 23,
    image: "📐",
    verified: true,
    escrow: true,
    wishlist: false,
    category: "other",
    description: "Complete engineering drawing kit with all instruments in excellent condition.",
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
  },
  {
    id: 2,
    title: "MacBook Air M1 2020",
    price: 55000,
    originalPrice: 92900,
    condition: "Good",
    seller: "Priya M.",
    sellerId: 102,
    college: "IIT Delhi",
    year: "4th Year",
    rating: 5.0,
    reviews: 12,
    image: "💻",
    verified: true,
    escrow: true,
    wishlist: true,
    category: "electronics",
    description: "Selling my MacBook Air M1 as I'm upgrading to the new M3 model. Battery health at 92%. Comes with original charger and box.",
    createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
  },
  {
    id: 3,
    title: "MTB Cycle - Firefox",
    price: 8500,
    originalPrice: 18000,
    condition: "Good",
    seller: "Amit K.",
    sellerId: 103,
    college: "IIT Delhi",
    year: "3rd Year",
    rating: 4.7,
    reviews: 8,
    image: "🚲",
    verified: true,
    escrow: true,
    wishlist: false,
    category: "cycles",
    description: "Well-maintained Firefox MTB. Great for campus commute and weekend rides.",
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
  },
  {
    id: 4,
    title: "JEE Advanced Study Material",
    price: 1200,
    originalPrice: 5000,
    condition: "Good",
    seller: "Sneha R.",
    sellerId: 104,
    college: "IIT Delhi",
    year: "1st Year",
    rating: 4.8,
    reviews: 31,
    image: "📖",
    verified: true,
    escrow: true,
    wishlist: false,
    category: "books",
    description: "Complete JEE Advanced preparation material including Physics, Chemistry, and Maths.",
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
  },
  {
    id: 5,
    title: "Study Table with Chair",
    price: 3500,
    originalPrice: 8000,
    condition: "Like New",
    seller: "Vikram P.",
    sellerId: 105,
    college: "IIT Delhi",
    year: "Final Year",
    rating: 4.6,
    reviews: 5,
    image: "🪑",
    verified: true,
    escrow: true,
    wishlist: false,
    category: "furniture",
    description: "Ergonomic study table with comfortable chair. Perfect for long study sessions.",
    createdAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000),
  },
  {
    id: 6,
    title: "Acoustic Guitar - Yamaha",
    price: 6000,
    originalPrice: 12000,
    condition: "Excellent",
    seller: "Arjun N.",
    sellerId: 106,
    college: "IIT Delhi",
    year: "2nd Year",
    rating: 5.0,
    reviews: 15,
    image: "🎸",
    verified: true,
    escrow: true,
    wishlist: true,
    category: "instruments",
    description: "Yamaha F310 acoustic guitar in excellent condition. Great sound quality.",
    createdAt: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000),
  },
];

export const useListingsStore = create<ListingsState>((set, get) => ({
  listings: initialListings,
  escrowStates: {},
  
  addListing: (listing) => set((state) => ({
    listings: [
      {
        ...listing,
        id: Math.max(...state.listings.map(l => l.id), 0) + 1,
        createdAt: new Date(),
      },
      ...state.listings,
    ],
  })),
  
  setEscrowState: (listingId, escrowState) => set((state) => ({
    escrowStates: { ...state.escrowStates, [listingId]: escrowState },
  })),
  
  getListingById: (id) => get().listings.find(l => l.id === id),
}));
