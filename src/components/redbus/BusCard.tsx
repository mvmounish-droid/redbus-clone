'use client';

import { useBusStore } from '@/store/bus-store';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Star, Clock, Armchair, Wifi, Battery, Shield, Tv, Sparkles } from 'lucide-react';
import { format } from 'date-fns';
import type { BusResult } from '@/store/bus-store';

const amenityIcons: Record<string, React.ReactNode> = {
  'WiFi': <Wifi className="h-3.5 w-3.5" />,
  'Charging Point': <Battery className="h-3.5 w-3.5" />,
  'Water Bottle': <Sparkles className="h-3.5 w-3.5" />,
  'Blanket': <Shield className="h-3.5 w-3.5" />,
  'Pillow': <Armchair className="h-3.5 w-3.5" />,
  'TV': <Tv className="h-3.5 w-3.5" />,
  'Snacks': <Sparkles className="h-3.5 w-3.5" />,
  'Meals': <Sparkles className="h-3.5 w-3.5" />,
  'Emergency Exit': <Shield className="h-3.5 w-3.5" />,
};

function StarRating({ rating }: { rating: number }) {
  const stars = Math.round(rating);
  return (
    <div className="flex items-center gap-1">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`h-3.5 w-3.5 ${i < stars ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`}
        />
      ))}
    </div>
  );
}

interface BusCardProps {
  bus: BusResult;
}

export default function BusCard({ bus }: BusCardProps) {
  const { setSelectedBus, setView, setFromCity, setToCity, setTravelDate } = useBusStore();

  const handleSelectBus = () => {
    setSelectedBus(bus);
    setView('seatSelect');
  };

  return (
    <Card className="border border-gray-200 hover:border-red-200 hover:shadow-md transition-all duration-200 overflow-hidden">
      <div className="p-4 md:p-5">
        {/* Top Section: Operator & Bus Type */}
        <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
          <div>
            <h3 className="font-semibold text-gray-900 text-base">{bus.bus.operator.name}</h3>
            <div className="flex items-center gap-2 mt-0.5">
              <StarRating rating={bus.bus.operator.rating} />
              <span className="text-xs text-gray-500">{bus.bus.operator.rating.toFixed(1)}</span>
            </div>
          </div>
          <Badge variant="outline" className="text-xs font-medium border-red-200 text-red-600 bg-red-50">
            {bus.bus.type}
          </Badge>
        </div>

        {/* Middle Section: Time & Duration */}
        <div className="flex items-center gap-3 md:gap-6 mb-3">
          <div className="text-center min-w-[70px]">
            <p className="text-xl font-bold text-gray-900">{bus.departureTime}</p>
            <p className="text-xs text-gray-500 mt-0.5">{bus.fromCity}</p>
          </div>

          <div className="flex-1 flex flex-col items-center">
            <p className="text-xs text-gray-500 mb-1">{bus.duration}</p>
            <div className="w-full flex items-center gap-1">
              <div className="h-px flex-1 bg-gray-300" />
              <Clock className="h-3.5 w-3.5 text-gray-400" />
              <div className="h-px flex-1 bg-gray-300" />
            </div>
          </div>

          <div className="text-center min-w-[70px]">
            <p className="text-xl font-bold text-gray-900">{bus.arrivalTime}</p>
            <p className="text-xs text-gray-500 mt-0.5">{bus.toCity}</p>
          </div>

          <div className="text-right ml-auto">
            <p className="text-2xl font-bold text-red-600">₹{bus.price}</p>
            <p className="text-xs text-gray-500">per seat</p>
          </div>
        </div>

        {/* Amenities */}
        <div className="flex flex-wrap items-center gap-3 mb-4">
          {bus.bus.amenities.slice(0, 5).map((amenity) => (
            <div key={amenity} className="flex items-center gap-1 text-xs text-gray-500">
              {amenityIcons[amenity] || <Sparkles className="h-3.5 w-3.5" />}
              <span>{amenity}</span>
            </div>
          ))}
        </div>

        {/* Bottom: Seats Available & Book */}
        <div className="flex items-center justify-between pt-3 border-t border-gray-100">
          <div className="flex items-center gap-2">
            <Armchair className="h-4 w-4 text-gray-400" />
            <span className="text-sm text-gray-600">
              <span className={bus.bus.availableSeats < 5 ? 'text-red-600 font-semibold' : 'font-medium'}>
                {bus.bus.availableSeats} seats
              </span>{' '}
              left
            </span>
          </div>
          <Button
            onClick={handleSelectBus}
            className="bg-red-600 hover:bg-red-700 text-white rounded-lg px-5 h-9 text-sm font-semibold shadow-sm shadow-red-600/20"
          >
            Select Seats
          </Button>
        </div>
      </div>
    </Card>
  );
}
