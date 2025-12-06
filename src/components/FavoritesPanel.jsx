import { X, Heart } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { services } from './ServicesSection';
import { barbers } from './StaffSection';

export function FavoritesPanel({ show, onClose, favorites, onBook, toggleFavorite }) {
  const favoriteServices = favorites
    .filter(fav => fav.type === 'service')
    .map(fav => services.find(s => s.id === fav.id))
    .filter(Boolean);

  const favoriteBarbers = favorites
    .filter(fav => fav.type === 'barber')
    .map(fav => barbers.find(b => b.id === fav.id))
    .filter(Boolean);

  if (!show) return null;

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-hidden flex flex-col">
        <div className="flex items-center justify-between p-6 border-b border-amber-200">
          <div className="flex items-center gap-2">
            <Heart className="w-6 h-6 fill-amber-600 text-amber-600" />
            <h2 className="text-2xl text-amber-950">Your Favorites</h2>
          </div>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="w-6 h-6" />
          </Button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {favorites.length === 0 ? (
            <div className="text-center py-12">
              <Heart className="w-16 h-16 mx-auto mb-4 text-amber-300" />
              <p className="text-amber-700">No favorites yet. Start adding your preferred services and barbers!</p>
            </div>
          ) : (
            <div className="space-y-6">
              {favoriteServices.length > 0 && (
                <div>
                  <h3 className="text-xl mb-4 text-amber-950">Favorite Services</h3>
                  <div className="grid gap-4">
                    {favoriteServices.map((service) => (
                      <Card key={service.id} className="border-amber-200">
                        <CardHeader>
                          <div className="flex items-start justify-between">
                            <div>
                              <CardTitle className="text-amber-950">{service.name}</CardTitle>
                              <p className="text-sm text-amber-700 mt-1">{service.description}</p>
                            </div>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => toggleFavorite(service.id, 'service')}
                              className="text-amber-600"
                            >
                              <Heart className="w-5 h-5 fill-amber-600" />
                            </Button>
                          </div>
                        </CardHeader>
                        <CardContent className="flex items-center justify-between">
                          <span className="text-xl text-amber-900">${service.price}</span>
                          <Button 
                            onClick={() => {
                              onBook(service.id);
                              onClose();
                            }}
                            className="bg-amber-700 hover:bg-amber-800"
                          >
                            Book Now
                          </Button>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              )}

              {favoriteBarbers.length > 0 && (
                <div>
                  <h3 className="text-xl mb-4 text-amber-950">Favorite Barbers</h3>
                  <div className="grid gap-4">
                    {favoriteBarbers.map((barber) => (
                      <Card key={barber.id} className="border-amber-200">
                        <CardContent className="pt-6">
                          <div className="flex items-center gap-4">
                            <img 
                              src={barber.image} 
                              alt={barber.name}
                              className="w-16 h-16 rounded-full object-cover"
                            />
                            <div className="flex-1">
                              <h4 className="text-amber-950">{barber.name}</h4>
                              <p className="text-sm text-amber-700">{barber.specialty}</p>
                            </div>
                            <div className="flex items-center gap-2">
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => toggleFavorite(barber.id, 'barber')}
                                className="text-amber-600"
                              >
                                <Heart className="w-5 h-5 fill-amber-600" />
                              </Button>
                              <Button 
                                onClick={() => {
                                  onBook(null, barber.id);
                                  onClose();
                                }}
                                className="bg-amber-700 hover:bg-amber-800"
                                disabled={!barber.available}
                              >
                                Book
                              </Button>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
