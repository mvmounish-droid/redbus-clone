'use client';

import { useBusStore } from '@/store/bus-store';
import { useEffect, useState, useCallback, Suspense } from 'react';
import { Skeleton } from '@/components/ui/skeleton';
import FilterPanel from './FilterPanel';
import BusCard from './BusCard';
import { format, addDays } from 'date-fns';
import { ArrowLeft, X, SlidersHorizontal } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from '@/components/ui/sheet';
import { Badge } from '@/components/ui/badge';

export default function SearchResults() {
  const {
    fromCity, toCity, travelDate,
    searchResults, setSearchResults,
    busTypeFilter, priceRange, sortBy, depTimeRange,
    setView,
  } = useBusStore();

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const fetchBuses = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const params = new URLSearchParams({
        from: fromCity,
        to: toCity,
        date: travelDate,
        sortBy,
        busType: busTypeFilter,
        minPrice: priceRange[0].toString(),
        maxPrice: priceRange[1].toString(),
        depTimeStart: depTimeRange[0],
        depTimeEnd: depTimeRange[1],
      });

      const res = await fetch(`/api/buses?${params}`);
      const data = await res.json();

      if (!res.ok) {
        setError(data.error || 'Failed to fetch buses');
        return;
      }

      setSearchResults(data);
    } catch {
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  }, [fromCity, toCity, travelDate, sortBy, busTypeFilter, priceRange, depTimeRange, setSearchResults]);

  useEffect(() => {
    fetchBuses();
  }, [fetchBuses]);

  const formatDate = (dateStr: string) => {
    try {
      return format(new Date(dateStr + 'T00:00:00'), 'EEE, dd MMM yyyy');
    } catch {
      return dateStr;
    }
  };

  const nextDay = format(addDays(new Date(travelDate + 'T00:00:00'), 1), 'yyyy-MM-dd');
  const prevDay = format(addDays(new Date(travelDate + 'T00:00:00'), -1), 'yyyy-MM-dd');

  const handleBack = () => {
    setView('search');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Results Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="mx-auto max-w-7xl px-4 py-3">
          <div className="flex items-center justify-between">
            <button onClick={handleBack} className="flex items-center gap-2 text-gray-600 hover:text-red-600 transition-colors">
              <ArrowLeft className="h-4 w-4" />
              <span className="text-sm font-medium hidden sm:inline">Modify Search</span>
            </button>
            <div className="text-center">
              <p className="font-semibold text-gray-900 text-sm md:text-base">{fromCity} → {toCity}</p>
              <p className="text-xs text-gray-500">{formatDate(travelDate)}</p>
            </div>
            <Badge variant="secondary" className="text-xs bg-red-50 text-red-600">
              {searchResults.length} buses found
            </Badge>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-5">
        <div className="flex gap-5">
          {/* Desktop Filters */}
          <div className="hidden lg:block w-64 shrink-0">
            <FilterPanel />
          </div>

          {/* Results List */}
          <div className="flex-1 min-w-0">
            {/* Mobile Filter Button */}
            <div className="lg:hidden mb-4">
              <Sheet open={mobileFiltersOpen} onOpenChange={setMobileFiltersOpen}>
                <SheetTrigger asChild>
                  <Button variant="outline" className="w-full justify-center gap-2 border-gray-200">
                    <SlidersHorizontal className="h-4 w-4" />
                    Filters
                    {busTypeFilter !== 'All' && (
                      <Badge className="bg-red-100 text-red-600 border-0 text-[10px]">Active</Badge>
                    )}
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className="w-80 p-0">
                  <SheetTitle className="sr-only">Filters</SheetTitle>
                  <FilterPanel />
                </SheetContent>
              </Sheet>
            </div>

            {/* Date Navigation */}
            <div className="flex items-center gap-2 mb-4 overflow-x-auto pb-2">
              <Button
                variant="outline"
                size="sm"
                className="shrink-0 border-gray-200 text-xs"
                onClick={() => useBusStore.getState().setTravelDate(prevDay)}
              >
                ← {format(addDays(new Date(travelDate + 'T00:00:00'), -1), 'dd MMM')}
              </Button>
              <Button
                size="sm"
                className="shrink-0 bg-red-600 text-xs"
              >
                {formatDate(travelDate)}
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="shrink-0 border-gray-200 text-xs"
                onClick={() => useBusStore.getState().setTravelDate(nextDay)}
              >
                {format(addDays(new Date(travelDate + 'T00:00:00'), 1), 'dd MMM')} →
              </Button>
            </div>

            {/* Loading State */}
            {loading && (
              <div className="space-y-4">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="bg-white rounded-xl border border-gray-200 p-5">
                    <div className="flex items-center justify-between mb-3">
                      <Skeleton className="h-5 w-32" />
                      <Skeleton className="h-6 w-24" />
                    </div>
                    <div className="flex items-center gap-6 mb-3">
                      <Skeleton className="h-8 w-16" />
                      <Skeleton className="h-px flex-1" />
                      <Skeleton className="h-8 w-16" />
                      <Skeleton className="h-8 w-20 ml-auto" />
                    </div>
                    <Skeleton className="h-10 w-full" />
                  </div>
                ))}
              </div>
            )}

            {/* Error State */}
            {!loading && error && (
              <div className="bg-white rounded-xl border border-red-200 p-8 text-center">
                <p className="text-red-600 font-medium mb-2">Oops!</p>
                <p className="text-gray-600 text-sm">{error}</p>
                <Button onClick={fetchBuses} variant="outline" className="mt-4">Try Again</Button>
              </div>
            )}

            {/* Empty State */}
            {!loading && !error && searchResults.length === 0 && (
              <div className="bg-white rounded-xl border border-gray-200 p-8 text-center">
                <p className="text-gray-600 font-medium mb-2">No buses found</p>
                <p className="text-gray-400 text-sm">Try changing your filters or search for a different date</p>
              </div>
            )}

            {/* Bus Results */}
            {!loading && !error && searchResults.length > 0 && (
              <div className="space-y-3">
                {searchResults.map((bus) => (
                  <BusCard key={bus.id} bus={bus} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
