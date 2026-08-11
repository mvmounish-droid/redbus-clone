import { create } from 'zustand';

export type AppView = 'search' | 'results' | 'seatSelect' | 'booking' | 'confirmation';

interface SelectedSeat {
  id: string;
  seatNumber: string;
  seatType: string;
  row: number;
  col: number;
}

interface BusResult {
  id: string;
  fromCity: string;
  toCity: string;
  departureTime: string;
  arrivalTime: string;
  duration: string;
  price: number;
  bus: {
    id: string;
    name: string;
    type: string;
    totalSeats: number;
    amenities: string[];
    operator: {
      name: string;
      rating: number;
    };
    availableSeats: number;
  };
}

interface BookingResult {
  id: string;
  bookingRef: string;
  passengerName: string;
  passengerAge: number;
  passengerGender: string;
  passengerPhone: string;
  passengerEmail: string;
  seatNumbers: string;
  totalFare: number;
  travelDate: string;
  status: string;
  bookingDate: string;
  paymentMethod: string;
  route: {
    fromCity: string;
    toCity: string;
    departureTime: string;
    arrivalTime: string;
    duration: string;
    bus: {
      name: string;
      type: string;
      operator: {
        name: string;
        rating: number;
      };
    };
  };
}

interface BusStore {
  view: AppView;
  setView: (view: AppView) => void;

  // Search
  fromCity: string;
  toCity: string;
  travelDate: string;
  setFromCity: (city: string) => void;
  setToCity: (city: string) => void;
  setTravelDate: (date: string) => void;

  // Results
  searchResults: BusResult[];
  setSearchResults: (results: BusResult[]) => void;
  selectedBus: BusResult | null;
  setSelectedBus: (bus: BusResult | null) => void;

  // Filters
  busTypeFilter: string;
  setBusTypeFilter: (type: string) => void;
  priceRange: [number, number];
  setPriceRange: (range: [number, number]) => void;
  sortBy: string;
  setSortBy: (sort: string) => void;
  depTimeRange: [string, string];
  setDepTimeRange: (range: [string, string]) => void;

  // Seats
  selectedSeats: SelectedSeat[];
  setSelectedSeats: (seats: SelectedSeat[]) => void;
  toggleSeat: (seat: SelectedSeat) => void;

  // Booking
  bookingResult: BookingResult | null;
  setBookingResult: (booking: BookingResult | null) => void;

  // Reset
  reset: () => void;
}

const initialState = {
  view: 'search' as AppView,
  fromCity: '',
  toCity: '',
  travelDate: '',
  searchResults: [] as BusResult[],
  selectedBus: null as BusResult | null,
  busTypeFilter: 'All',
  priceRange: [0, 5000] as [number, number],
  sortBy: 'departure',
  depTimeRange: ['00:00', '23:59'] as [string, string],
  selectedSeats: [] as SelectedSeat[],
  bookingResult: null as BookingResult | null,
};

export const useBusStore = create<BusStore>((set) => ({
  ...initialState,

  setView: (view) => set({ view }),
  setFromCity: (city) => set({ fromCity: city }),
  setToCity: (city) => set({ toCity: city }),
  setTravelDate: (date) => set({ travelDate: date }),
  setSearchResults: (results) => set({ searchResults: results }),
  setSelectedBus: (bus) => set({ selectedBus: bus }),
  setBusTypeFilter: (type) => set({ busTypeFilter: type }),
  setPriceRange: (range) => set({ priceRange: range }),
  setSortBy: (sort) => set({ sortBy: sort }),
  setDepTimeRange: (range) => set({ depTimeRange: range }),
  setSelectedSeats: (seats) => set({ selectedSeats: seats }),
  setBookingResult: (booking) => set({ bookingResult: booking }),

  toggleSeat: (seat) =>
    set((state) => {
      const exists = state.selectedSeats.find((s) => s.id === seat.id);
      if (exists) {
        return { selectedSeats: state.selectedSeats.filter((s) => s.id !== seat.id) };
      }
      return { selectedSeats: [...state.selectedSeats, seat] };
    }),

  reset: () => set(initialState),
}));
