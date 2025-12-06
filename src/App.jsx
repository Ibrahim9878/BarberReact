import { useState } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { StaffSection } from './components/StaffSection';
import { ReviewsSection } from './components/ReviewsSection';
import { BookingDialog } from './components/BookingDialog';
import { FavoritesPanel } from './components/FavoritesPanel';

export default function App() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedService, setSelectedService] = useState(null);
  const [selectedBarber, setSelectedBarber] = useState(null);
  const [favorites, setFavorites] = useState([]);
  const [showFavorites, setShowFavorites] = useState(false);

  const handleBookNow = (serviceId, barberId) => {
    if (serviceId) {
      setSelectedService(serviceId);
    }
    if (barberId) {
      setSelectedBarber(barberId);
    }
    setIsBookingOpen(true);
  };

  const toggleFavorite = (id, type) => {
    setFavorites(prev => {
      const exists = prev.find(fav => fav.id === id && fav.type === type);
      if (exists) {
        return prev.filter(fav => !(fav.id === id && fav.type === type));
      }
      return [...prev, { id, type }];
    });
  };

  const isFavorite = (id, type) => {
    return favorites.some(fav => fav.id === id && fav.type === type);
  };

  return (
    <div className="min-h-screen bg-amber-50">
      <Header 
        onBookNow={() => handleBookNow()} 
        onToggleFavorites={() => setShowFavorites(!showFavorites)}
        favoritesCount={favorites.length}
      />
      <HeroSection onBookNow={() => handleBookNow()} />
      <ServicesSection 
        onBookService={handleBookNow} 
        toggleFavorite={toggleFavorite}
        isFavorite={isFavorite}
      />
      <StaffSection 
        onBookBarber={handleBookNow}
        toggleFavorite={toggleFavorite}
        isFavorite={isFavorite}
      />
      <ReviewsSection />
      
      <BookingDialog 
        open={isBookingOpen} 
        onOpenChange={setIsBookingOpen}
        selectedServiceId={selectedService}
        selectedBarberId={selectedBarber}
      />

      <FavoritesPanel 
        show={showFavorites}
        onClose={() => setShowFavorites(false)}
        favorites={favorites}
        onBook={handleBookNow}
        toggleFavorite={toggleFavorite}
      />
    </div>
  );
}
