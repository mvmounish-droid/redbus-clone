'client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Bus, Shield, Headphones, CreditCard, Star, TrendingUp, Users, MapPin } from 'lucide-react';

const features = [
  { icon: <Shield className="h-6 w-6" />, title: 'Safe & Secure', desc: 'Verified operators with safety ratings on every route' },
  { icon: <CreditCard className="h-6 w-6" />, title: 'Best Prices', desc: 'Lowest fares guaranteed with no hidden charges' },
  { icon: <Headphones className="h-6 w-6" />, title: '24/7 Support', desc: 'Round the clock customer service for all your needs' },
  { icon: <TrendingUp className="h-6 w-6" />, title: 'Easy Refunds', desc: 'Hassle-free cancellation with instant refunds' },
];

const popularRoutes = [
  { from: 'Mumbai', to: 'Pune', price: '₹350', rating: '4.5' },
  { from: 'Bangalore', to: 'Chennai', price: '₹550', rating: '4.3' },
  { from: 'Delhi', to: 'Jaipur', price: '₹400', rating: '4.4' },
  { from: 'Hyderabad', to: 'Vizag', price: '₹750', rating: '4.1' },
  { from: 'Chennai', to: 'Trivandrum', price: '₹900', rating: '4.2' },
  { from: 'Mumbai', to: 'Goa', price: '₹900', rating: '4.6' },
];

const stats = [
  { value: '50,000+', label: 'Routes', icon: <MapPin className="h-5 w-5" /> },
  { value: '1,000+', label: 'Operators', icon: <Bus className="h-5 w-5" /> },
  { value: '10M+', label: 'Happy Travellers', icon: <Users className="h-5 w-5" /> },
  { value: '4.8', label: 'App Rating', icon: <Star className="h-5 w-5" /> },
];

export default function HeroSection() {
  return (
    <main className="flex-1 bg-gray-50">
      {/* Popular Routes */}
      <section className="mx-auto max-w-7xl px-4 py-10">
        <h2 className="text-xl font-bold text-gray-900 mb-1">Popular Routes</h2>
        <p className="text-sm text-gray-500 mb-6">Most booked routes by travellers like you</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {popularRoutes.map((route) => (
            <Card key={`${route.from}-${route.to}`} className="border-gray-200 hover:border-red-200 hover:shadow-md transition-all cursor-pointer group">
              <CardContent className="p-4 flex items-center justify-between">
                <div>
                  <p className="font-semibold text-gray-900 group-hover:text-red-600 transition-colors">
                    {route.from} → {route.to}
                  </p>
                  <div className="flex items-center gap-2 mt-1">
                    <Star className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400" />
                    <span className="text-xs text-gray-500">{route.rating}</span>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xs text-gray-500">Starting from</p>
                  <p className="text-lg font-bold text-red-600">{route.price}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Stats */}
      <section className="bg-white py-10">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-red-50 rounded-full text-red-600 mb-3">
                  {stat.icon}
                </div>
                <p className="text-2xl md:text-3xl font-bold text-gray-900">{stat.value}</p>
                <p className="text-sm text-gray-500 mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-7xl px-4 py-10">
        <h2 className="text-xl font-bold text-gray-900 mb-1">Why Choose redBus?</h2>
        <p className="text-sm text-gray-500 mb-6">Travel with confidence on India&apos;s most trusted platform</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {features.map((feature) => (
            <Card key={feature.title} className="border-gray-200 hover:shadow-md transition-all">
              <CardContent className="p-5 text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-red-50 rounded-full text-red-600 mb-3">
                  {feature.icon}
                </div>
                <h3 className="font-semibold text-gray-900 mb-1">{feature.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{feature.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </main>
  );
}
