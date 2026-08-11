'use client';

import { useBusStore } from '@/store/bus-store';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { CheckCircle2, Download, Share2, Printer, MapPin, Clock, Calendar, Bus, User, Phone, Mail } from 'lucide-react';
import { format } from 'date-fns';

export default function BookingConfirmation() {
  const { bookingResult, reset } = useBusStore();

  if (!bookingResult) return null;

  const bookingDate = format(new Date(bookingResult.bookingDate), 'dd MMM yyyy, hh:mm a');

  const handleNewSearch = () => {
    reset();
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Success Header */}
      <div className="bg-gradient-to-r from-green-600 to-green-700 text-white">
        <div className="mx-auto max-w-3xl px-4 py-8 text-center">
          <CheckCircle2 className="h-16 w-16 mx-auto mb-3" />
          <h1 className="text-2xl md:text-3xl font-bold mb-2">Booking Confirmed!</h1>
          <p className="text-green-100">Your ticket has been booked successfully</p>
        </div>
      </div>

      <div className="mx-auto max-w-3xl px-4 -mt-4 pb-8">
        <Card className="shadow-lg overflow-hidden">
          {/* Ticket Header */}
          <div className="bg-red-600 text-white p-5 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Bus className="h-5 w-5" />
              <span className="font-bold text-lg">redBus</span>
            </div>
            <Badge className="bg-green-500 text-white border-0 font-semibold">CONFIRMED</Badge>
          </div>

          {/* Reference Number */}
          <div className="bg-red-50 p-4 border-b border-red-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-500">Booking Reference</p>
                <p className="text-xl font-bold font-mono text-red-600">{bookingResult.bookingRef}</p>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" className="border-gray-200 text-gray-600">
                  <Printer className="h-3.5 w-3.5 mr-1" /> Print
                </Button>
                <Button variant="outline" size="sm" className="border-gray-200 text-gray-600">
                  <Download className="h-3.5 w-3.5 mr-1" /> Download
                </Button>
              </div>
            </div>
          </div>

          {/* Journey Details */}
          <div className="p-5">
            <h3 className="font-semibold text-gray-900 mb-4">Journey Details</h3>

            <div className="flex items-center gap-4 md:gap-8 mb-5">
              <div className="text-center">
                <p className="text-2xl font-bold text-gray-900">{bookingResult.route.departureTime}</p>
                <p className="text-sm text-gray-500 mt-0.5">{bookingResult.route.fromCity}</p>
              </div>
              <div className="flex-1 flex flex-col items-center">
                <p className="text-xs text-gray-500 mb-1">{bookingResult.route.duration}</p>
                <div className="w-full h-px bg-gray-300 relative">
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-red-500" />
                  <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-red-500" />
                </div>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-gray-900">{bookingResult.route.arrivalTime}</p>
                <p className="text-sm text-gray-500 mt-0.5">{bookingResult.route.toCity}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-5">
              <div className="flex items-center gap-2 text-sm">
                <Calendar className="h-4 w-4 text-gray-400" />
                <div>
                  <p className="text-gray-500">Travel Date</p>
                  <p className="font-medium text-gray-900">{bookingResult.travelDate}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Bus className="h-4 w-4 text-gray-400" />
                <div>
                  <p className="text-gray-500">Bus Operator</p>
                  <p className="font-medium text-gray-900">{bookingResult.route.bus.operator.name}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Bus className="h-4 w-4 text-gray-400" />
                <div>
                  <p className="text-gray-500">Bus Type</p>
                  <p className="font-medium text-gray-900">{bookingResult.route.bus.type}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <MapPin className="h-4 w-4 text-gray-400" />
                <div>
                  <p className="text-gray-500">Seat Number(s)</p>
                  <p className="font-medium text-red-600">{bookingResult.seatNumbers}</p>
                </div>
              </div>
            </div>

            <div className="border-t border-gray-100 pt-4">
              <h3 className="font-semibold text-gray-900 mb-3">Passenger Details</h3>
              <div className="grid grid-cols-2 gap-3">
                <div className="flex items-center gap-2 text-sm">
                  <User className="h-4 w-4 text-gray-400" />
                  <span className="text-gray-700">{bookingResult.passengerName}</span>
                </div>
                <div className="text-sm text-gray-700">
                  Age: {bookingResult.passengerAge} | {bookingResult.passengerGender}
                </div>
                {bookingResult.passengerPhone && (
                  <div className="flex items-center gap-2 text-sm">
                    <Phone className="h-4 w-4 text-gray-400" />
                    <span className="text-gray-700">+91 {bookingResult.passengerPhone}</span>
                  </div>
                )}
                {bookingResult.passengerEmail && (
                  <div className="flex items-center gap-2 text-sm">
                    <Mail className="h-4 w-4 text-gray-400" />
                    <span className="text-gray-700">{bookingResult.passengerEmail}</span>
                  </div>
                )}
              </div>
            </div>

            <div className="border-t border-gray-100 mt-4 pt-4 flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-500">Total Paid</p>
                <p className="text-2xl font-bold text-red-600">₹{bookingResult.totalFare}</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-gray-500">Payment Method</p>
                <p className="text-sm font-medium text-gray-900">{bookingResult.paymentMethod}</p>
                <p className="text-xs text-gray-400">Booked on {bookingDate}</p>
              </div>
            </div>
          </div>

          {/* Dashed divider (ticket tear) */}
          <div className="border-t-2 border-dashed border-gray-200" />

          {/* Footer actions */}
          <div className="p-5 bg-gray-50 flex flex-col sm:flex-row gap-3 justify-center">
            <Button
              onClick={handleNewSearch}
              className="bg-red-600 hover:bg-red-700 text-white rounded-lg px-6 font-semibold"
            >
              Book Another Bus
            </Button>
            <Button variant="outline" className="border-gray-200 text-gray-700 rounded-lg px-6">
              <Share2 className="h-4 w-4 mr-2" /> Share Itinerary
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}
