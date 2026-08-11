'use client';

import { useBusStore } from '@/store/bus-store';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Slider } from '@/components/ui/slider';
import { Checkbox } from '@/components/ui/checkbox';
import { Button } from '@/components/ui/button';
import { SlidersHorizontal, X, Clock, Star, IndianRupee, ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';

export default function FilterPanel() {
  const {
    busTypeFilter, setBusTypeFilter,
    sortBy, setSortBy,
    depTimeRange, setDepTimeRange,
  } = useBusStore();

  const [showFilters, setShowFilters] = useState(true);
  const [showTimeSlots, setShowTimeSlots] = useState(true);
  const [showBusTypes, setShowBusTypes] = useState(true);

  const timeSlots = [
    { label: 'Before 6 AM', start: '00:00', end: '06:00' },
    { label: '6 AM - 12 PM', start: '06:00', end: '12:00' },
    { label: '12 PM - 6 PM', start: '12:00', end: '18:00' },
    { label: '6 PM - 12 AM', start: '18:00', end: '23:59' },
  ];

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
      {/* Header */}
      <button
        onClick={() => setShowFilters(!showFilters)}
        className="w-full flex items-center justify-between p-4 border-b border-gray-100"
      >
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="h-4 w-4 text-red-600" />
          <span className="font-semibold text-gray-900">Filters</span>
        </div>
        {showFilters ? <ChevronUp className="h-4 w-4 text-gray-400" /> : <ChevronDown className="h-4 w-4 text-gray-400" />}
      </button>

      {showFilters && (
        <div className="p-4 space-y-5">
          {/* Sort By */}
          <div>
            <Label className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
              <Star className="h-3.5 w-3.5" /> Sort By
            </Label>
            <RadioGroup value={sortBy} onValueChange={setSortBy} className="space-y-2">
              {[
                { value: 'departure', label: 'Departure Time' },
                { value: 'duration', label: 'Duration' },
                { value: 'price', label: 'Price (Low to High)' },
                { value: 'rating', label: 'Rating' },
              ].map((item) => (
                <div key={item.value} className="flex items-center space-x-2">
                  <RadioGroupItem value={item.value} id={`sort-${item.value}`} className="border-red-300 text-red-600" />
                  <Label htmlFor={`sort-${item.value}`} className="text-sm text-gray-600 font-normal cursor-pointer">
                    {item.label}
                  </Label>
                </div>
              ))}
            </RadioGroup>
          </div>

          <div className="border-t border-gray-100" />

          {/* Departure Time */}
          <div>
            <button
              onClick={() => setShowTimeSlots(!showTimeSlots)}
              className="flex items-center justify-between w-full mb-3"
            >
              <Label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                <Clock className="h-3.5 w-3.5" /> Departure Time
              </Label>
              {showTimeSlots ? <ChevronUp className="h-3.5 w-3.5 text-gray-400" /> : <ChevronDown className="h-3.5 w-3.5 text-gray-400" />}
            </button>
            {showTimeSlots && (
              <RadioGroup
                value={`${depTimeRange[0]}-${depTimeRange[1]}`}
                onValueChange={(val) => {
                  const [s, e] = val.split('-');
                  setDepTimeRange([s, e]);
                }}
                className="space-y-2"
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="00:00-23:59" id="time-all" className="border-red-300 text-red-600" />
                  <Label htmlFor="time-all" className="text-sm text-gray-600 font-normal cursor-pointer">All Times</Label>
                </div>
                {timeSlots.map((slot) => (
                  <div key={slot.label} className="flex items-center space-x-2">
                    <RadioGroupItem value={`${slot.start}-${slot.end}`} id={`time-${slot.start}`} className="border-red-300 text-red-600" />
                    <Label htmlFor={`time-${slot.start}`} className="text-sm text-gray-600 font-normal cursor-pointer">
                      {slot.label}
                    </Label>
                  </div>
                ))}
              </RadioGroup>
            )}
          </div>

          <div className="border-t border-gray-100" />

          {/* Bus Type */}
          <div>
            <button
              onClick={() => setShowBusTypes(!showBusTypes)}
              className="flex items-center justify-between w-full mb-3"
            >
              <Label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                <IndianRupee className="h-3.5 w-3.5" /> Bus Type
              </Label>
              {showBusTypes ? <ChevronUp className="h-3.5 w-3.5 text-gray-400" /> : <ChevronDown className="h-3.5 w-3.5 text-gray-400" />}
            </button>
            {showBusTypes && (
              <RadioGroup value={busTypeFilter} onValueChange={setBusTypeFilter} className="space-y-2">
                {['All', 'AC', 'Non-AC', 'Sleeper', 'Volvo', 'Seater'].map((type) => (
                  <div key={type} className="flex items-center space-x-2">
                    <RadioGroupItem value={type} id={`type-${type}`} className="border-red-300 text-red-600" />
                    <Label htmlFor={`type-${type}`} className="text-sm text-gray-600 font-normal cursor-pointer">
                      {type}
                    </Label>
                  </div>
                ))}
              </RadioGroup>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
