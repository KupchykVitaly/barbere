import React, { useState } from 'react';
import { Button } from '../components/ui/button';
import { galleryImages, barbers, services } from '../lib/mock-data';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import Masonry from 'react-responsive-masonry';

export const GalleryPage: React.FC = () => {
  const [filter, setFilter] = useState<string>('all');

  // Create extended gallery with metadata for filtering
  const galleryWithMetadata = galleryImages.map((image, index) => ({
    src: image,
    barberId: barbers[index % barbers.length].id,
    serviceType: services[index % services.length].name,
  }));

  const filteredImages = filter === 'all' 
    ? galleryWithMetadata 
    : galleryWithMetadata.filter(img => 
        filter.startsWith('barber-') 
          ? img.barberId === filter.replace('barber-', '')
          : img.serviceType.toLowerCase().includes(filter.toLowerCase())
      );

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="mb-4">Галерея робіт</h1>
        <p className="text-zinc-600">Найкращі стрижки та догляд за бородою</p>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-2 justify-center mb-8">
        <Button 
          variant={filter === 'all' ? 'default' : 'outline'}
          onClick={() => setFilter('all')}
        >
          Всі роботи
        </Button>
        <Button 
          variant={filter === 'стрижка' ? 'default' : 'outline'}
          onClick={() => setFilter('стрижка')}
        >
          Стрижки
        </Button>
        <Button 
          variant={filter === 'борода' ? 'default' : 'outline'}
          onClick={() => setFilter('борода')}
        >
          Бороди
        </Button>
        {barbers.map(barber => (
          <Button 
            key={barber.id}
            variant={filter === `barber-${barber.id}` ? 'default' : 'outline'}
            onClick={() => setFilter(`barber-${barber.id}`)}
          >
            {barber.name.split(' ')[0]}
          </Button>
        ))}
      </div>

      {/* Masonry Gallery */}
      <Masonry columnsCount={3} gutter="16px">
        {filteredImages.map((image, index) => (
          <div key={index} className="overflow-hidden rounded-lg">
            <ImageWithFallback 
              src={image.src}
              alt={`Gallery image ${index + 1}`}
              className="w-full hover:scale-110 transition-transform duration-300"
            />
          </div>
        ))}
      </Masonry>
    </div>
  );
};
