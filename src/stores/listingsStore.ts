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
  views?: number;
  wishlists?: number;
  transactions?: number;
  responseTime?: number; // in seconds
  memberSince?: Date;
};

export type EscrowState = 'NONE' | 'INITIATED' | 'ESCROW_HOLD' | 'DELIVERED' | 'RELEASED';

interface ListingsState {
  listings: Listing[];
  escrowStates: Record<number, EscrowState>;
  setListings: (listings: Listing[]) => void;
  addListing: (listing: Omit<Listing, 'id' | 'createdAt'>) => void;
  setEscrowState: (listingId: number, state: EscrowState) => void;
  getListingById: (id: number) => Listing | undefined;
  incrementViews: (id: number) => void;
}

const initialListings: Listing[] = [];

export const useListingsStore = create<ListingsState>((set, get) => ({
  listings: initialListings,
  escrowStates: {},
  
  setListings: (listings) => set({ listings }),
  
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

  prependListing: (listing) => set((state) => ({
    listings: [listing, ...state.listings]
  })),

  updateListing: (listing) => set((state) => ({
    listings: state.listings.map(l => l.id === listing.id ? { ...l, ...listing } : l),
  })),

  
  setEscrowState: (listingId, escrowState) => set((state) => ({
    escrowStates: { ...state.escrowStates, [listingId]: escrowState },
  })),
  
  getListingById: (id) => get().listings.find(l => l.id === id),
  
  incrementViews: (listingId) => set((state) => ({
    listings: state.listings.map(l =>
      l.id === listingId ? { ...l, views: (l.views || 0) + 1 } : l
    ),
  })),
  
  incrementWishlists: (listingId) => set((state) => ({
    listings: state.listings.map(l =>
      l.id === listingId ? { ...l, wishlists: (l.wishlists || 0) + 1 } : l
    ),
  })),
  
  decrementWishlists: (listingId) => set((state) => ({
    listings: state.listings.map(l =>
      l.id === listingId && l.wishlists ? { ...l, wishlists: l.wishlists - 1 } : l
    ),
  })),
  
  incrementTransactions: (listingId) => set((state) => ({
    listings: state.listings.map(l =>
      l.id === listingId ? { ...l, transactions: (l.transactions || 0) + 1 } : l
    ),
  })),
  
  updateResponseTime: (listingId, seconds: number) => set((state) => ({
    listings: state.listings.map(l =>
      l.id === listingId 
        ? { 
            ...l, 
            responseTime: l.responseTime 
              ? Math.min(l.responseTime, seconds)
              : seconds 
          }
        : l
    ),
  })),
}));
