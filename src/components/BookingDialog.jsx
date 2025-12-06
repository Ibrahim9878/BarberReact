import { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './ui/dialog';
import { Button } from './ui/button';
import { Calendar } from './ui/calendar';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { services } from './ServicesSection';
import { barbers } from './StaffSection';
import { Input } from './ui/input';
import { Clock, CheckCircle2 } from 'lucide-react';
import { Textarea } from './ui/textarea';

const timeSlots = [
  '9:00 AM', '9:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
  '12:00 PM', '12:30 PM', '1:00 PM', '1:30 PM', '2:00 PM', '2:30 PM',
  '3:00 PM', '3:30 PM', '4:00 PM', '4:30 PM', '5:00 PM', '5:30 PM',
  '6:00 PM', '6:30 PM'
];

export function BookingDialog({ open, onOpenChange, selectedServiceId, selectedBarberId }) {
  const [step, setStep] = useState(1);
  const [selectedService, setSelectedService] = useState('');
  const [selectedBarber, setSelectedBarber] = useState('');
  const [selectedDate, setSelectedDate] = useState(undefined);
  const [selectedTime, setSelectedTime] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [isConfirmed, setIsConfirmed] = useState(false);

  useEffect(() => {
    if (selectedServiceId) {
      setSelectedService(selectedServiceId);
    }
    if (selectedBarberId) {
      setSelectedBarber(selectedBarberId);
    }
  }, [selectedServiceId, selectedBarberId]);

  const handleOpenChange = (newOpen) => {
    if (!newOpen) {
      setTimeout(() => {
        setStep(1);
        setSelectedService(selectedServiceId || '');
        setSelectedBarber(selectedBarberId || '');
        setSelectedDate(undefined);
        setSelectedTime('');
        setCustomerName('');
        setCustomerEmail('');
        setCustomerPhone('');
        setNotes('');
        setIsConfirmed(false);
      }, 200);
    }
    onOpenChange(newOpen);
  };

  const handleNext = () => {
    if (step < 3) {
      setStep(step + 1);
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const handleConfirm = () => {
    setIsConfirmed(true);
    setTimeout(() => {
      handleOpenChange(false);
    }, 3000);
  };

  const canProceed = () => {
    if (step === 1) return selectedService && selectedBarber;
    if (step === 2) return selectedDate && selectedTime;
    if (step === 3) return customerName && customerEmail && customerPhone;
    return false;
  };

  const selectedServiceData = services.find(s => s.id === selectedService);
  const selectedBarberData = barbers.find(b => b.id === selectedBarber);

  if (isConfirmed) {
    return (
      <Dialog open={open} onOpenChange={handleOpenChange}>
        <DialogContent className="max-w-md">
          <div className="text-center py-8">
            <CheckCircle2 className="w-16 h-16 mx-auto mb-4 text-green-600" />
            <h2 className="text-2xl mb-4 text-amber-950">Booking Confirmed!</h2>
            <p className="text-amber-800 mb-6">
              You will receive a confirmation email at {customerEmail}
            </p>
            <div className="bg-amber-50 p-4 rounded-lg text-left">
              <p className="text-sm mb-2"><span className="text-amber-700">Service:</span> {selectedServiceData?.name}</p>
              <p className="text-sm mb-2"><span className="text-amber-700">Barber:</span> {selectedBarberData?.name}</p>
              <p className="text-sm mb-2"><span className="text-amber-700">Date:</span> {selectedDate?.toLocaleDateString()}</p>
              <p className="text-sm"><span className="text-amber-700">Time:</span> {selectedTime}</p>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-amber-950">Book Appointment</DialogTitle>
          <DialogDescription className="text-amber-700">
            Step {step} of 3: {step === 1 ? 'Select Service & Barber' : step === 2 ? 'Choose Date & Time' : 'Your Information'}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {step === 1 && (
            <>
              <div className="space-y-2">
                <Label htmlFor="service" className="text-amber-900">Service</Label>
                <Select value={selectedService} onValueChange={setSelectedService}>
                  <SelectTrigger id="service" className="border-amber-300">
                    <SelectValue placeholder="Select a service" />
                  </SelectTrigger>
                  <SelectContent>
                    {services.map((service) => (
                      <SelectItem key={service.id} value={service.id}>
                        {service.name} - ${service.price} ({service.duration} min)
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="barber" className="text-amber-900">Barber</Label>
                <Select value={selectedBarber} onValueChange={setSelectedBarber}>
                  <SelectTrigger id="barber" className="border-amber-300">
                    <SelectValue placeholder="Select a barber" />
                  </SelectTrigger>
                  <SelectContent>
                    {barbers.filter(b => b.available).map((barber) => (
                      <SelectItem key={barber.id} value={barber.id}>
                        {barber.name} - {barber.specialty}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </>
          )}

          {step === 2 && (
            <>
              <div className="space-y-2">
                <Label className="text-amber-900">Select Date</Label>
                <div className="flex justify-center">
                  <Calendar
                    mode="single"
                    selected={selectedDate}
                    onSelect={setSelectedDate}
                    disabled={(date) => date < new Date() || date.getDay() === 0}
                    className="rounded-md border border-amber-300"
                  />
                </div>
              </div>

              {selectedDate && (
                <div className="space-y-2">
                  <Label className="text-amber-900">Select Time</Label>
                  <div className="grid grid-cols-4 gap-2">
                    {timeSlots.map((time) => (
                      <Button
                        key={time}
                        variant={selectedTime === time ? 'default' : 'outline'}
                        onClick={() => setSelectedTime(time)}
                        className={selectedTime === time ? 'bg-amber-700 hover:bg-amber-800 w-full' : 'border-amber-300 text-amber-900 hover:bg-amber-50 w-full'}
                        size="sm"
                      >
                        <Clock className="w-3 h-3 mr-1" />
                        {time}
                      </Button>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}

          {step === 3 && (
            <>
              <div className="bg-amber-50 p-4 rounded-lg mb-4 border border-amber-200">
                <h3 className="mb-2 text-amber-950">Booking Summary</h3>
                <div className="space-y-1 text-sm">
                  <p><span className="text-amber-700">Service:</span> {selectedServiceData?.name}</p>
                  <p><span className="text-amber-700">Barber:</span> {selectedBarberData?.name}</p>
                  <p><span className="text-amber-700">Date:</span> {selectedDate?.toLocaleDateString()}</p>
                  <p><span className="text-amber-700">Time:</span> {selectedTime}</p>
                  <p><span className="text-amber-700">Duration:</span> {selectedServiceData?.duration} min</p>
                  <p className="text-lg pt-2 text-amber-950"><span className="text-amber-700">Total:</span> ${selectedServiceData?.price}</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-amber-900">Full Name</Label>
                  <Input
                    id="name"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="John Doe"
                    className="border-amber-300"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email" className="text-amber-900">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    placeholder="john@example.com"
                    className="border-amber-300"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone" className="text-amber-900">Phone Number</Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="(214) 555-0123"
                    className="border-amber-300"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="notes" className="text-amber-900">Special Notes (Optional)</Label>
                  <Textarea
                    id="notes"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Any special requests or preferences..."
                    className="border-amber-300"
                  />
                </div>
              </div>
            </>
          )}
        </div>

        <div className="flex justify-between pt-4 border-t border-amber-200">
          <Button
            variant="outline"
            onClick={handleBack}
            disabled={step === 1}
            className="border-amber-300 text-amber-900 hover:bg-amber-50"
          >
            Back
          </Button>
          {step < 3 ? (
            <Button 
              onClick={handleNext} 
              disabled={!canProceed()}
              className="bg-amber-700 hover:bg-amber-800"
            >
              Next
            </Button>
          ) : (
            <Button 
              onClick={handleConfirm} 
              disabled={!canProceed()}
              className="bg-amber-700 hover:bg-amber-800"
            >
              Confirm Booking
            </Button>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
