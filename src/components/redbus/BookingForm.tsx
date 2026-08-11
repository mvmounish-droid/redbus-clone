'use client';

import { useBusStore } from '@/store/bus-store';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { ArrowLeft, CreditCard, ShieldCheck, Lock } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';

export default function BookingForm() {
  const { selectedBus, selectedSeats, travelDate, setView, setBookingResult } = useBusStore();

  const [form, setForm] = useState({
    passengerName: '',
    passengerAge: '',
    passengerGender: 'Male',
    passengerPhone: '',
    passengerEmail: '',
  });
  const [submitting, setSubmitting] = useState(false);

  if (!selectedBus) return null;

  const totalFare = selectedSeats.length * selectedBus.price;
  const serviceFee = Math.round(totalFare * 0.05);
  const grandTotal = totalFare + serviceFee;

  const handleSubmit = async () => {
    if (!form.passengerName || !form.passengerAge || !form.passengerPhone) {
      toast.error('Please fill in all required fields');
      return;
    }
    if (parseInt(form.passengerAge) < 1 || parseInt(form.passengerAge) > 120) {
      toast.error('Please enter a valid age');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/booking', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          routeId: selectedBus.id,
          passengerName: form.passengerName,
          passengerAge: parseInt(form.passengerAge),
          passengerGender: form.passengerGender,
          passengerPhone: form.passengerPhone,
          passengerEmail: form.passengerEmail,
          seatNumbers: selectedSeats.map((s) => s.seatNumber).join(', '),
          totalFare: grandTotal,
          travelDate,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || 'Booking failed');
        return;
      }

      setBookingResult(data);
      setView('confirmation');
      toast.success('Booking confirmed! 🎉');
    } catch {
      toast.error('Something went wrong. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="mx-auto max-w-7xl px-4 py-3">
          <div className="flex items-center justify-between">
            <button
              onClick={() => setView('seatSelect')}
              className="flex items-center gap-2 text-gray-600 hover:text-red-600 transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              <span className="text-sm font-medium">Back to seats</span>
            </button>
            <h2 className="font-semibold text-gray-900">Passenger Details</h2>
            <div className="w-24" />
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Form */}
          <div className="lg:col-span-2">
            <Card className="p-5 md:p-6">
              <h3 className="font-semibold text-lg text-gray-900 mb-5">Traveller Information</h3>

              <div className="space-y-5">
                {/* Name */}
                <div className="space-y-1.5">
                  <Label htmlFor="name" className="text-sm font-medium text-gray-700">
                    Full Name <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="name"
                    placeholder="Enter your full name"
                    value={form.passengerName}
                    onChange={(e) => setForm({ ...form, passengerName: e.target.value })}
                    className="h-11 border-gray-200 focus:border-red-400 focus:ring-red-400/20"
                  />
                </div>

                {/* Age & Gender */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <Label htmlFor="age" className="text-sm font-medium text-gray-700">
                      Age <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id="age"
                      type="number"
                      min="1"
                      max="120"
                      placeholder="Age"
                      value={form.passengerAge}
                      onChange={(e) => setForm({ ...form, passengerAge: e.target.value })}
                      className="h-11 border-gray-200 focus:border-red-400 focus:ring-red-400/20"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <Label className="text-sm font-medium text-gray-700">Gender <span className="text-red-500">*</span></Label>
                    <RadioGroup
                      value={form.passengerGender}
                      onValueChange={(val) => setForm({ ...form, passengerGender: val })}
                      className="flex gap-4 pt-2"
                    >
                      {['Male', 'Female', 'Other'].map((g) => (
                        <div key={g} className="flex items-center space-x-1.5">
                          <RadioGroupItem value={g} id={`gender-${g}`} className="border-red-300 text-red-600" />
                          <Label htmlFor={`gender-${g}`} className="text-sm text-gray-600 font-normal cursor-pointer">{g}</Label>
                        </div>
                      ))}
                    </RadioGroup>
                  </div>
                </div>

                {/* Phone */}
                <div className="space-y-1.5">
                  <Label htmlFor="phone" className="text-sm font-medium text-gray-700">
                    Mobile Number <span className="text-red-500">*</span>
                  </Label>
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-gray-500 bg-gray-100 px-3 h-11 rounded-md flex items-center border border-r-0 border-gray-200">+91</span>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="Enter 10-digit mobile number"
                      value={form.passengerPhone}
                      onChange={(e) => setForm({ ...form, passengerPhone: e.target.value })}
                      className="h-11 border-gray-200 focus:border-red-400 focus:ring-red-400/20"
                      maxLength={10}
                    />
                  </div>
                </div>

                {/* Email */}
                <div className="space-y-1.5">
                  <Label htmlFor="email" className="text-sm font-medium text-gray-700">Email (Optional)</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="Enter your email"
                    value={form.passengerEmail}
                    onChange={(e) => setForm({ ...form, passengerEmail: e.target.value })}
                    className="h-11 border-gray-200 focus:border-red-400 focus:ring-red-400/20"
                  />
                </div>
              </div>
            </Card>

            {/* Payment Section */}
            <Card className="p-5 md:p-6 mt-5">
              <div className="flex items-center gap-2 mb-4">
                <CreditCard className="h-5 w-5 text-red-600" />
                <h3 className="font-semibold text-lg text-gray-900">Payment Method</h3>
              </div>

              <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-white rounded-lg border border-gray-200 flex items-center justify-center">
                      <CreditCard className="h-5 w-5 text-gray-600" />
                    </div>
                    <div>
                      <p className="font-medium text-sm text-gray-900">Credit/Debit Card</p>
                      <p className="text-xs text-gray-500">Visa, Mastercard, Rupay</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Lock className="h-3.5 w-3.5 text-green-600" />
                    <span className="text-xs text-green-600 font-medium">Secure</span>
                  </div>
                </div>
                <p className="text-xs text-gray-500">This is a demo. No actual payment will be processed.</p>
              </div>
            </Card>
          </div>

          {/* Price Summary */}
          <div className="lg:col-span-1">
            <Card className="p-5 sticky top-20">
              <h3 className="font-semibold text-gray-900 mb-4">Fare Summary</h3>

              <div className="space-y-3 mb-4">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Base Fare ({selectedSeats.length} seats × ₹{selectedBus.price})</span>
                  <span className="text-gray-900">₹{totalFare}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Service Fee</span>
                  <span className="text-gray-900">₹{serviceFee}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">GST (included)</span>
                  <span className="text-green-600">Included</span>
                </div>
              </div>

              <div className="border-t border-gray-100 pt-4 flex justify-between items-center mb-5">
                <span className="font-semibold text-gray-900">Total Amount</span>
                <span className="text-2xl font-bold text-red-600">₹{grandTotal}</span>
              </div>

              <div className="bg-green-50 rounded-lg p-3 mb-5 flex items-start gap-2">
                <ShieldCheck className="h-4 w-4 text-green-600 mt-0.5 shrink-0" />
                <p className="text-xs text-green-700">100% refund on cancellation up to 24 hours before departure</p>
              </div>

              <Button
                onClick={handleSubmit}
                disabled={submitting}
                className="w-full bg-red-600 hover:bg-red-700 text-white h-12 rounded-lg font-semibold text-base shadow-lg shadow-red-600/25"
              >
                {submitting ? (
                  <div className="flex items-center gap-2">
                    <div className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full" />
                    Processing...
                  </div>
                ) : (
                  `Pay ₹${grandTotal}`
                )}
              </Button>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
