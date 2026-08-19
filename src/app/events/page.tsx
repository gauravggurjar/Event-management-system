'use client';

import React, { useState, useEffect, useMemo, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { Search, Filter, SlidersHorizontal, ArrowUpDown, X, Sparkles } from 'lucide-react';
import { EventCard } from '@/components/event-card';
import { getEvents, getCategories } from '@/lib/storage';
import { EventItem, EventCategory } from '@/types';

function EventsContent() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get('query') || '';
  const initialCat = searchParams.get('cat') || 'all';

  const [events, setEvents] = useState<EventItem[]>([]);
  const [categories, setCategories] = useState<EventCategory[]>([]);
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [selectedCat, setSelectedCat] = useState(initialCat);
  const [maxPriceFilter, setMaxPriceFilter] = useState<number>(600);
  const [sortBy, setSortBy] = useState<'popular' | 'date_asc' | 'date_desc' | 'price_asc' | 'price_desc'>('popular');

  useEffect(() => {
    setEvents(getEvents());
    setCategories(getCategories());
  }, []);

  const filteredEvents = useMemo(() => {
    return events
      .filter((evt) => {
        // Category filter
        if (selectedCat !== 'all') {
          const matchCat = categories.find((c) => c.slug === selectedCat || c.name.toLowerCase() === selectedCat.toLowerCase());
          if (matchCat && evt.category.toLowerCase() !== matchCat.name.toLowerCase()) {
            return false;
          }
        }
        // Text search
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          const matchTitle = evt.title.toLowerCase().includes(q);
          const matchDesc = evt.description.toLowerCase().includes(q);
          const matchCity = evt.city.toLowerCase().includes(q);
          const matchVenue = evt.venue.toLowerCase().includes(q);
          if (!matchTitle && !matchDesc && !matchCity && !matchVenue) return false;
        }
        // Price filter
        if (evt.price > maxPriceFilter) return false;

        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'popular') return (b.reviewsCount || 0) - (a.reviewsCount || 0);
        if (sortBy === 'date_asc') return new Date(a.date).getTime() - new Date(b.date).getTime();
        if (sortBy === 'date_desc') return new Date(b.date).getTime() - new Date(a.date).getTime();
        if (sortBy === 'price_asc') return a.price - b.price;
        if (sortBy === 'price_desc') return b.price - a.price;
        return 0;
      });
  }, [events, categories, searchQuery, selectedCat, maxPriceFilter, sortBy]);

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCat('all');
    setMaxPriceFilter(600);
    setSortBy('popular');
  };

  return (
    <div className="space-y-8 py-4">
      {/* Header Banner */}
      <div className="p-8 sm:p-10 rounded-3xl glass-card border border-slate-800 space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/30 text-xs font-semibold">
          <Sparkles className="w-3.5 h-3.5" /> Explore All Events
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-white">Find Your Next Experience</h1>
        <p className="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
          Filter through concerts, tech conferences, sports leagues, and masterclasses. Secure your tickets in real-time.
        </p>

        {/* Search Bar */}
        <div className="relative pt-2">
          <Search className="w-5 h-5 absolute left-4 top-6 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by event title, location, venue, or artist..."
            className="w-full pl-12 pr-10 py-3.5 rounded-2xl bg-slate-900 border border-slate-700 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-indigo-500"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-4 top-6 text-slate-400 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Filter Toolbar */}
      <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 p-4 rounded-2xl glass-card border border-slate-800">
        <div className="flex items-center gap-2 overflow-x-auto pb-2 lg:pb-0 scrollbar-none">
          <button
            onClick={() => setSelectedCat('all')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors ${
              selectedCat === 'all'
                ? 'bg-indigo-600 text-white'
                : 'bg-slate-900 text-slate-300 hover:bg-slate-800'
            }`}
          >
            All Categories
          </button>
          {categories.map((c) => (
            <button
              key={c.id}
              onClick={() => setSelectedCat(c.slug)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors ${
                selectedCat === c.slug
                  ? 'bg-indigo-600 text-white'
                  : 'bg-slate-900 text-slate-300 hover:bg-slate-800'
              }`}
            >
              {c.name}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-4 border-t lg:border-t-0 pt-3 lg:pt-0 border-slate-800">
          <div className="flex items-center gap-2 text-xs text-slate-300 min-w-[180px]">
            <SlidersHorizontal className="w-4 h-4 text-slate-400" />
            <span>Max Price: <strong>${maxPriceFilter}</strong></span>
            <input
              type="range"
              min="0"
              max="600"
              step="10"
              value={maxPriceFilter}
              onChange={(e) => setMaxPriceFilter(Number(e.target.value))}
              className="w-24 accent-indigo-500"
            />
          </div>

          <div className="flex items-center gap-2 text-xs text-slate-300">
            <ArrowUpDown className="w-4 h-4 text-slate-400" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-200 focus:outline-none"
            >
              <option value="popular">Most Popular</option>
              <option value="date_asc">Date (Earliest First)</option>
              <option value="date_desc">Date (Latest First)</option>
              <option value="price_asc">Price (Low to High)</option>
              <option value="price_desc">Price (High to Low)</option>
            </select>
          </div>

          {(searchQuery || selectedCat !== 'all' || maxPriceFilter < 600) && (
            <button
              onClick={handleResetFilters}
              className="text-xs text-rose-400 hover:underline font-medium"
            >
              Reset Filters
            </button>
          )}
        </div>
      </div>

      {/* Grid Results */}
      <div>
        <div className="flex items-center justify-between text-xs text-slate-400 mb-4 px-1">
          <span>Showing <strong>{filteredEvents.length}</strong> events</span>
        </div>

        {filteredEvents.length === 0 ? (
          <div className="p-12 text-center rounded-3xl glass-card border border-slate-800 space-y-4">
            <Filter className="w-12 h-12 text-slate-600 mx-auto" />
            <h3 className="text-xl font-bold text-white">No Events Found</h3>
            <p className="text-xs text-slate-400 max-w-sm mx-auto">
              No matching events found for your search criteria. Try adjusting your filters or clearing search.
            </p>
            <button
              onClick={handleResetFilters}
              className="px-5 py-2.5 rounded-xl bg-indigo-600 text-white font-bold text-xs"
            >
              Clear All Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredEvents.map((evt) => (
              <EventCard key={evt.id} event={evt} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default function EventsPage() {
  return (
    <Suspense fallback={<div className="py-24 text-center text-slate-400 text-sm">Loading Events Catalog...</div>}>
      <EventsContent />
    </Suspense>
  );
}
