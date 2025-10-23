import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { barbers } from '../lib/mock-data';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export const BarbersPage: React.FC = () => {
  const { id } = useParams();

  if (id) {
    const barber = barbers.find(b => b.id === id);
    
    if (!barber) {
      return (
        <div className="container mx-auto px-4 py-12">
          <p>Барбера не знайдено</p>
        </div>
      );
    }

    return (
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <div>
              <ImageWithFallback 
                src={barber.photo}
                alt={barber.name}
                className="w-full h-[500px] object-cover rounded-lg"
              />
            </div>
            <div>
              <h1 className="mb-4">{barber.name}</h1>
              <p className="text-zinc-600 mb-6">{barber.specialization}</p>
              <p className="text-zinc-700 mb-8">{barber.bio}</p>
              <Link to={`/booking?barber=${barber.id}`}>
                <Button size="lg">Записатися до {barber.name.split(' ')[0]}</Button>
              </Link>
            </div>
          </div>

          <div>
            <h2 className="mb-6">Роботи майстра</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {barber.galleryImages.map((image, index) => (
                <div key={index} className="aspect-square overflow-hidden rounded-lg">
                  <ImageWithFallback 
                    src={image}
                    alt={`Work ${index + 1}`}
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="mb-4">Наші барбери</h1>
        <p className="text-zinc-600">Познайомтеся з нашою командою професіоналів</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {barbers.map((barber) => (
          <Card key={barber.id} className="overflow-hidden">
            <ImageWithFallback 
              src={barber.photo}
              alt={barber.name}
              className="w-full h-80 object-cover"
            />
            <CardContent className="p-6">
              <h3 className="mb-2">{barber.name}</h3>
              <p className="text-sm text-zinc-600 mb-4">{barber.specialization}</p>
              <p className="text-sm text-zinc-700 mb-6 line-clamp-3">{barber.bio}</p>
              <div className="flex flex-col gap-2">
                <Link to={`/barbers/${barber.id}`}>
                  <Button variant="outline" className="w-full">Профіль майстра</Button>
                </Link>
                <Link to={`/booking?barber=${barber.id}`}>
                  <Button className="w-full">Записатися</Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};
