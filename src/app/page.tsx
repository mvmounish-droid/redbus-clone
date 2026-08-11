'use client';

import { useBusStore } from '@/store/bus-store';
import SearchHeader from '@/components/redbus/SearchHeader';
import SearchResults from '@/components/redbus/SearchResults';
import SeatSelector from '@/components/redbus/SeatSelector';
import BookingForm from '@/components/redbus/BookingForm';
import BookingConfirmation from '@/components/redbus/BookingConfirmation';
import HeroSection from '@/components/redbus/HeroSection';
import { Toaster } from '@/components/ui/sonner';
import { Bus } from 'lucide-react';

export default function Home() {
  const { view } = useBusStore();

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Toaster position="top-center" richColors />

      {/* Header - always visible */}
      <SearchHeader />

      {/* Main Content - conditional on view */}
      {view === 'search' && <HeroSection />}
      {view === 'results' && <SearchResults />}
      {view === 'seatSelect' && <SeatSelector />}
      {view === 'booking' && <BookingForm />}
      {view === 'confirmation' && <BookingConfirmation />}

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 mt-auto">
        <div className="mx-auto max-w-7xl px-4 py-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-2 text-white mb-3">
                <Bus className="h-6 w-6 text-red-500" />
                <span className="text-xl font-bold">redBus</span>
              </div>
              <p className="text-sm leading-relaxed">
                India&apos;s largest online bus ticket booking platform. Book your bus tickets with confidence.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-white font-semibold mb-3 text-sm">Quick Links</h4>
              <ul className="space-y-2 text-sm">
                <li><button className="hover:text-white transition-colors">About Us</button></li>
                <li><button className="hover:text-white transition-colors">Contact Us</button></li>
                <li><button className="hover:text-white transition-colors">FAQ</button></li>
                <li><button className="hover:text-white transition-colors">T&C</button></li>
              </ul>
            </div>

            {/* Bus Types */}
            <div>
              <h4 className="text-white font-semibold mb-3 text-sm">Bus Types</h4>
              <ul className="space-y-2 text-sm">
                <li><button className="hover:text-white transition-colors">AC Sleeper</button></li>
                <li><button className="hover:text-white transition-colors">Volvo Multi-Axle</button></li>
                <li><button className="hover:text-white transition-colors">AC Seater</button></li>
                <li><button className="hover:text-white transition-colors">Non-AC Sleeper</button></li>
              </ul>
            </div>

            {/* Top Routes */}
            <div>
              <h4 className="text-white font-semibold mb-3 text-sm">Top Routes</h4>
              <ul className="space-y-2 text-sm">
                <li><button className="hover:text-white transition-colors">Mumbai to Pune</button></li>
                <li><button className="hover:text-white transition-colors">Bangalore to Chennai</button></li>
                <li><button className="hover:text-white transition-colors">Delhi to Jaipur</button></li>
                <li><button className="hover:text-white transition-colors">Mumbai to Goa</button></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-xs">© 2026 redBus Clone. Built for demonstration purposes.</p>
            <div className="flex items-center gap-4 text-xs">
              <button className="hover:text-white transition-colors">Privacy Policy</button>
              <button className="hover:text-white transition-colors">Terms of Service</button>
              <button className="hover:text-white transition-colors">Sitemap</button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}