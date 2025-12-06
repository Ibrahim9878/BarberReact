import { MapPin, Phone, Clock, Heart } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

export function Header({ onBookNow, onToggleFavorites, favoritesCount }) {
  return (
    <header className="border-b border-amber-200 sticky top-0 bg-white z-50 shadow-sm">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl text-amber-900">Dallas Barber Shop</h1>
            <div className="flex items-center gap-4 mt-2 text-sm text-amber-700">
              <div className="flex items-center gap-1">
                <MapPin className="w-4 h-4" />
                <span>Dallas, TX</span>
              </div>
              <div className="flex items-center gap-1">
                <Phone className="w-4 h-4" />
                <span>(214) 555-0123</span>
              </div>
              <div className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                <span>9:00 AM - 7:00 PM</span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button 
              onClick={onToggleFavorites} 
              variant="outline"
              className="relative border-amber-600 text-amber-900 hover:bg-amber-50"
            >
              <Heart className="w-5 h-5" />
              {favoritesCount > 0 && (
                <Badge className="absolute -top-2 -right-2 bg-amber-600 hover:bg-amber-700 h-5 w-5 flex items-center justify-center p-0">
                  {favoritesCount}
                </Badge>
              )}
            </Button>
            <Button onClick={onBookNow} size="lg" className="bg-amber-700 hover:bg-amber-800 text-white">
              Book Appointment
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
