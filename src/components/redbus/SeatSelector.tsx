'use client';

import { useBusStore } from '@/store/bus-store';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, ArrowRight, Bus as BusIcon, Armchair } from 'lucide-react';
import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';

interface SeatData {
  id: string;
  seatNumber: string;
  seatType: string;
  row: number;
  col: number;
  isAvailable: boolean;
}

export default function SeatSelector() {
  const { selectedBus, selectedSeats, toggleSeat, setView, setSelectedBus, travelDate, fromCity, toCity } = useBusStore();
  const [seats, setSeats] = useState<SeatData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!selectedBus) return;
    setLoading(true);
    fetch(`/api/seats?busId=${selectedBus.bus.id}`)
      .then((res) => res.json())
      .then((data) => { setSeats(data); setLoading(false); })
      .catch(() => setLoading(false));
  }, [selectedBus]);

  if (!selectedBus) return null;

  const isSleeper = selectedBus.bus.type.includes('Sleeper');
  const cols = isSleeper ? 3 : 4;

  // Group seats by row
  const rows: SeatData[][] = [];
  for (let r = 1; r <= 10; r++) {
    const rowSeats = seats.filter((s) => s.row === r);
    if (rowSeats.length > 0) rows.push(rowSeats);
  }

  const selectedSeatNumbers = selectedSeats.map((s) => s.seatNumber);
  const totalFare = selectedSeats.length * selectedBus.price;

  const handleProceed = () => {
    setView('booking');
  };

  const handleBack = () => {
    setSelectedBus(null);
    setView('results');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Bar */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="mx-auto max-w-7xl px-4 py-3">
          <div className="flex items-center justify-between">
            <button onClick={handleBack} className="flex items-center gap-2 text-gray-600 hover:text-red-600 transition-colors">
              <ArrowLeft className="h-4 w-4" />
              <span className="text-sm font-medium">Back to results</span>
            </button>
            <div className="text-center">
              <p className="font-semibold text-gray-900">{selectedBus.bus.operator.name}</p>
              <p className="text-xs text-gray-500">{selectedBus.bus.type}</p>
            </div>
            <div className="w-24" />
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Seat Map */}
          <div className="lg:col-span-2">
            <Card className="p-5">
              <div className="flex items-center gap-2 mb-5">
                <BusIcon className="h-5 w-5 text-red-600" />
                <h2 className="font-semibold text-lg text-gray-900">Select Your Seats</h2>
              </div>

              {loading ? (
                <div className="flex items-center justify-center py-16">
                  <div className="animate-spin h-8 w-8 border-4 border-red-600 border-t-transparent rounded-full" />
                </div>
              ) : (
                <>
                  {/* Bus front indicator */}
                  <div className="mb-6 flex justify-center">
                    <div className="w-32 h-8 bg-gray-100 rounded-t-2xl border-2 border-b-0 border-gray-300 flex items-center justify-center">
                      <span className="text-xs font-medium text-gray-500">FRONT</span>
                    </div>
                  </div>

                  {/* Seat Grid */}
                  <div className="space-y-2">
                    {rows.map((rowSeats) => (
                      <div key={rowSeats[0]?.row} className="flex items-center justify-center gap-2">
                        {rowSeats.map((seat) => {
                          const isSelected = selectedSeatNumbers.includes(seat.seatNumber);
                          const isBooked = !seat.isAvailable;

                          return (
                            <button
                              key={seat.id}
                              disabled={isBooked}
                              onClick={() => toggleSeat({
                                id: seat.id,
                                seatNumber: seat.seatNumber,
                                seatType: seat.seatType,
                                row: seat.row,
                                col: seat.col,
                              })}
                              className={cn(
                                'w-12 h-10 md:w-14 md:h-11 rounded-lg border-2 flex flex-col items-center justify-center text-xs font-medium transition-all duration-150',
                                isSelected && 'bg-red-600 border-red-600 text-white shadow-md shadow-red-600/30',
                                !isSelected && !isBooked && 'bg-white border-gray-300 text-gray-700 hover:border-red-400 hover:bg-red-50',
                                isBooked && 'bg-gray-100 border-gray-200 text-gray-400 cursor-not-allowed',
                                isSleeper && 'h-14 md:h-16'
                              )}
                              title={`${seat.seatNumber} - ${seat.seatType}${isBooked ? ' (Booked)' : ''}`}
                            >
                              <span className="text-[10px] md:text-xs font-bold">{seat.seatNumber}</span>
                              {!isSleeper && <span className="text-[8px] md:text-[10px] opacity-70">{seat.seatType[0]}</span>}
                            </button>
                          );
                        })}
                        {/* Aisle indicator for 3-col sleeper layout */}
                        {isSleeper && rowSeats.length === 3 && (
                          <div className="w-8" />
                        )}
                      </div>
                    ))}
                  </div>

                  {/* Legend */}
                  <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-6 rounded border-2 border-gray-300 bg-white" />
                      <span className="text-xs text-gray-500">Available</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-6 rounded border-2 border-red-600 bg-red-600" />
                      <span className="text-xs text-gray-500">Selected</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-6 rounded border-2 border-gray-200 bg-gray-100" />
                      <span className="text-xs text-gray-500">Booked</span>
                    </div>
                  </div>
                </>
              )}
            </Card>
          </div>

          {/* Booking Summary Sidebar */}
          <div className="lg:col-span-1">
            <Card className="p-5 sticky top-20">
              <h3 className="font-semibold text-gray-900 mb-4">Booking Summary</h3>

              <div className="space-y-3 mb-5">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Route</span>
                  <span className="font-medium text-gray-900">{selectedBus.fromCity} → {selectedBus.toCity}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Date</span>
                  <span className="font-medium text-gray-900">{travelDate}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Departure</span>
                  <span className="font-medium text-gray-900">{selectedBus.departureTime}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Operator</span>
                  <span className="font-medium text-gray-900">{selectedBus.bus.operator.name}</span>
                </div>
              </div>

              {selectedSeats.length > 0 ? (
                <>
                  <div className="border-t border-gray-100 pt-4 mb-4">
                    <p className="text-sm font-medium text-gray-700 mb-2">Selected Seats</p>
                    <div className="flex flex-wrap gap-2">
                      {selectedSeats.map((seat) => (
                        <Badge key={seat.id} variant="outline" className="border-red-200 text-red-600 bg-red-50">
                          {seat.seatNumber}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="border-t border-gray-100 pt-4 mb-4">
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-500">{selectedSeats.length} x ₹{selectedBus.price}</span>
                      <span className="text-gray-900">₹{totalFare}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Service fee</span>
                      <span className="text-gray-900">₹{Math.round(totalFare * 0.05)}</span>
                    </div>
                  </div>

                  <div className="border-t border-gray-100 pt-4 flex justify-between items-center mb-5">
                    <span className="font-semibold text-gray-900">Total</span>
                    <span className="text-2xl font-bold text-red-600">₹{totalFare + Math.round(totalFare * 0.05)}</span>
                  </div>

                  <Button
                    onClick={handleProceed}
                    className="w-full bg-red-600 hover:bg-red-700 text-white h-11 rounded-lg font-semibold shadow-lg shadow-red-600/25"
                  >
                    Proceed to Book
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </>
              ) : (
                <div className="text-center py-6">
                  <Armchair className="h-10 w-10 text-gray-300 mx-auto mb-2" />
                  <p className="text-sm text-gray-500">Select seats to proceed</p>
                </div>
              )}
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
