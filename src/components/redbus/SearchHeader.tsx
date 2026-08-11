'use client';

import { Bus, MapPin, Calendar, ArrowRightLeft, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar as CalendarComp } from '@/components/ui/calendar';
import { useBusStore } from '@/store/bus-store';
import { useState, useEffect, useCallback } from 'react';
import { format, addDays } from 'date-fns';
import { cn } from '@/lib/utils';

interface City {
  id: string;
  name: string;
  state: string;
}

export default function SearchHeader() {
  const {
    fromCity, toCity, travelDate,
    setFromCity, setToCity, setTravelDate,
    setView,
  } = useBusStore();

  const [cities, setCities] = useState<City[]>([]);
  const [fromQuery, setFromQuery] = useState('');
  const [toQuery, setToQuery] = useState('');
  const [fromOpen, setFromOpen] = useState(false);
  const [toOpen, setToOpen] = useState(false);
  const [calendarOpen, setCalendarOpen] = useState(false);
  const [searching, setSearching] = useState(false);

  useEffect(() => {
    fetch('/api/cities')
      .then((res) => res.json())
      .then((data) => setCities(data))
      .catch(console.error);
  }, []);

  const filteredFromCities = cities.filter(
    (c) => c.name.toLowerCase().includes(fromQuery.toLowerCase()) || c.state.toLowerCase().includes(fromQuery.toLowerCase())
  );

  const filteredToCities = cities.filter(
    (c) => c.name.toLowerCase().includes(toQuery.toLowerCase()) || c.state.toLowerCase().includes(toQuery.toLowerCase())
  );

  const swapCities = useCallback(() => {
    setFromCity(toCity);
    setToCity(fromCity);
    setFromQuery(toCity);
    setToQuery(fromCity);
  }, [fromCity, toCity, setFromCity, setToCity]);

  const handleSearch = async () => {
    if (!fromCity || !toCity || !travelDate) return;
    setSearching(true);
    setView('results');
    setSearching(false);
  };

  const today = new Date();

  return (
    <header className="relative bg-gradient-to-r from-red-600 to-red-700 text-white">
      {/* Top Bar */}
      <div className="border-b border-red-500/30">
        <div className="mx-auto max-w-7xl px-4 py-2 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Bus className="h-7 w-7" />
            <span className="text-2xl font-bold tracking-tight">redBus</span>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <button className="hover:text-red-200 transition-colors">Bus Tickets</button>
            <button className="hover:text-red-200 transition-colors">Help</button>
          </nav>
        </div>
      </div>

      {/* Search Box */}
      <div className="mx-auto max-w-7xl px-4 py-6">
        <div className="bg-white rounded-xl shadow-2xl p-4 md:p-6 text-gray-900">
          <div className="grid grid-cols-1 md:grid-cols-[1fr,auto,1fr,1fr,auto] gap-3 md:gap-4 items-end">
            {/* From */}
            <div className="space-y-1.5">
              <Label className="text-xs font-medium text-gray-500 uppercase tracking-wider">From</Label>
              <Popover open={fromOpen} onOpenChange={setFromOpen}>
                <PopoverTrigger asChild>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-red-500" />
                    <Input
                      placeholder="Leaving from..."
                      value={fromCity || fromQuery}
                      onChange={(e) => { setFromQuery(e.target.value); setFromCity(''); setFromOpen(true); }}
                      onFocus={() => setFromOpen(true)}
                      className="pl-9 h-12 text-base border-gray-200 focus:border-red-400 focus:ring-red-400/20"
                    />
                  </div>
                </PopoverTrigger>
                <PopoverContent className="w-[var(--radix-popover-trigger-width)] p-0" align="start">
                  <div className="max-h-48 overflow-y-auto">
                    {filteredFromCities.length === 0 ? (
                      <p className="p-3 text-sm text-gray-500">No cities found</p>
                    ) : (
                      filteredFromCities.map((city) => (
                        <button
                          key={city.id}
                          className={cn(
                            'w-full px-3 py-2.5 text-left hover:bg-red-50 flex items-center gap-3 transition-colors',
                            fromCity === city.name && 'bg-red-50 text-red-600'
                          )}
                          onClick={() => { setFromCity(city.name); setFromQuery(city.name); setFromOpen(false); }}
                        >
                          <MapPin className="h-4 w-4 text-gray-400" />
                          <div>
                            <p className="font-medium">{city.name}</p>
                            <p className="text-xs text-gray-500">{city.state}</p>
                          </div>
                        </button>
                      ))
                    )}
                  </div>
                </PopoverContent>
              </Popover>
            </div>

            {/* Swap Button */}
            <div className="flex justify-center md:pb-1">
              <Button
                variant="outline"
                size="icon"
                onClick={swapCities}
                className="rounded-full h-10 w-10 border-gray-200 hover:bg-red-50 hover:border-red-300 hover:text-red-600"
              >
                <ArrowRightLeft className="h-4 w-4" />
              </Button>
            </div>

            {/* To */}
            <div className="space-y-1.5">
              <Label className="text-xs font-medium text-gray-500 uppercase tracking-wider">To</Label>
              <Popover open={toOpen} onOpenChange={setToOpen}>
                <PopoverTrigger asChild>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-red-500" />
                    <Input
                      placeholder="Going to..."
                      value={toCity || toQuery}
                      onChange={(e) => { setToQuery(e.target.value); setToCity(''); setToOpen(true); }}
                      onFocus={() => setToOpen(true)}
                      className="pl-9 h-12 text-base border-gray-200 focus:border-red-400 focus:ring-red-400/20"
                    />
                  </div>
                </PopoverTrigger>
                <PopoverContent className="w-[var(--radix-popover-trigger-width)] p-0" align="start">
                  <div className="max-h-48 overflow-y-auto">
                    {filteredToCities.length === 0 ? (
                      <p className="p-3 text-sm text-gray-500">No cities found</p>
                    ) : (
                      filteredToCities.map((city) => (
                        <button
                          key={city.id}
                          className={cn(
                            'w-full px-3 py-2.5 text-left hover:bg-red-50 flex items-center gap-3 transition-colors',
                            toCity === city.name && 'bg-red-50 text-red-600'
                          )}
                          onClick={() => { setToCity(city.name); setToQuery(city.name); setToOpen(false); }}
                        >
                          <MapPin className="h-4 w-4 text-gray-400" />
                          <div>
                            <p className="font-medium">{city.name}</p>
                            <p className="text-xs text-gray-500">{city.state}</p>
                          </div>
                        </button>
                      ))
                    )}
                  </div>
                </PopoverContent>
              </Popover>
            </div>

            {/* Date */}
            <div className="space-y-1.5">
              <Label className="text-xs font-medium text-gray-500 uppercase tracking-wider">Travel Date</Label>
              <Popover open={calendarOpen} onOpenChange={setCalendarOpen}>
                <PopoverTrigger asChild>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-red-500" />
                    <Input
                      placeholder="Select date"
                      value={travelDate ? format(new Date(travelDate + 'T00:00:00'), 'dd MMM yyyy') : ''}
                      readOnly
                      className="pl-9 h-12 text-base border-gray-200 cursor-pointer"
                    />
                  </div>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <CalendarComp
                    mode="single"
                    selected={travelDate ? new Date(travelDate + 'T00:00:00') : undefined}
                    onSelect={(date) => {
                      if (date) {
                        setTravelDate(format(date, 'yyyy-MM-dd'));
                        setCalendarOpen(false);
                      }
                    }}
                    disabled={{ before: today }}
                    className="rounded-md"
                  />
                </PopoverContent>
              </Popover>
            </div>

            {/* Search Button */}
            <div className="flex justify-center md:pb-1">
              <Button
                onClick={handleSearch}
                disabled={!fromCity || !toCity || !travelDate || searching}
                className="bg-red-600 hover:bg-red-700 text-white h-12 px-6 md:px-8 rounded-lg text-base font-semibold shadow-lg shadow-red-600/25 transition-all hover:shadow-red-600/40"
              >
                <Search className="h-4 w-4 mr-2" />
                {searching ? 'Searching...' : 'Search'}
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Hero Section (only on search view) */}
      <div className="mx-auto max-w-7xl px-4 pb-8 hidden md:block">
        <h1 className="text-3xl font-bold mb-2">India&apos;s #1 Bus Ticket Booking App</h1>
        <p className="text-red-100 text-sm">Book buses from 1000+ operators across 50,000+ routes</p>
      </div>
    </header>
  );
}
