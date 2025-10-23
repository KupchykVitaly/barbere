import React from 'react';
import { Link } from 'react-router-dom';
import { Scissors, Wind, Sparkles, Star } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { services, barbers, testimonials, galleryImages } from '../lib/mock-data';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export const HomePage: React.FC = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center">
        <div className="absolute inset-0">
          <ImageWithFallback 
            src="https://images.unsplash.com/photo-1667539916671-b9e7039ccee5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYXJiZXJzaG9wJTIwaW50ZXJpb3J8ZW58MXx8fHwxNzYxMTI3MDU5fDA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Barbershop interior"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/50" />
        </div>
        
        <div className="relative z-10 text-center text-white px-4">
          <h1 className="mb-6">Мистецтво ідеальної стрижки</h1>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Професійний догляд за волоссям та бородою від досвідчених майстрів
          </p>
          <Link to="/booking">
            <Button size="lg" className="bg-white text-black hover:bg-white/90">
              Записатися онлайн
            </Button>
          </Link>
        </div>
      </section>

      {/* About Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="mb-6">Про нас</h2>
          <p className="text-lg text-zinc-600">
            Ми створили простір, де традиційне мистецтво барберингу зустрічається з сучасними трендами. 
            Наша команда професіоналів з багаторічним досвідом готова подарувати вам ідеальний образ та 
            незабутні враження від відвідування.
          </p>
        </div>
      </section>

      {/* Featured Services */}
      <section className="container mx-auto px-4 py-20 bg-zinc-50">
        <div className="text-center mb-12">
          <h2 className="mb-4">Наші послуги</h2>
          <p className="text-zinc-600">Обирайте з широкого спектру професійних послуг</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {services.slice(0, 3).map((service, index) => {
            const icons = [Scissors, Wind, Sparkles];
            const Icon = icons[index];
            
            return (
              <Card key={service.id} className="text-center">
                <CardContent className="pt-8">
                  <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="mb-2">{service.name}</h3>
                  <p className="text-sm text-zinc-600 mb-4">{service.description}</p>
                  <p className="mb-4">{service.price} грн</p>
                  <Link to="/services">
                    <Button variant="outline" className="w-full">Детальніше</Button>
                  </Link>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="text-center mt-8">
          <Link to="/services">
            <Button variant="outline">Всі послуги</Button>
          </Link>
        </div>
      </section>

      {/* Our Barbers */}
      <section className="container mx-auto px-4 py-20">
        <div className="text-center mb-12">
          <h2 className="mb-4">Наші майстри</h2>
          <p className="text-zinc-600">Команда професіоналів своєї справи</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {barbers.map((barber) => (
            <Link key={barber.id} to={`/barbers/${barber.id}`}>
              <Card className="overflow-hidden hover:shadow-lg transition-shadow">
                <ImageWithFallback 
                  src={barber.photo}
                  alt={barber.name}
                  className="w-full h-80 object-cover"
                />
                <CardContent className="p-6">
                  <h3 className="mb-2">{barber.name}</h3>
                  <p className="text-sm text-zinc-600">{barber.specialization}</p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="container mx-auto px-4 py-20 bg-zinc-50">
        <div className="text-center mb-12">
          <h2 className="mb-4">Відгуки клієнтів</h2>
          <p className="text-zinc-600">Що кажуть про нас наші клієнти</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.id}>
              <CardContent className="p-6">
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-zinc-700 mb-4">{testimonial.text}</p>
                <p className="text-sm">{testimonial.name}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Gallery Preview */}
      <section className="container mx-auto px-4 py-20">
        <div className="text-center mb-12">
          <h2 className="mb-4">Наші роботи</h2>
          <p className="text-zinc-600">Портфоліо найкращих стрижок</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-5xl mx-auto">
          {galleryImages.slice(0, 6).map((image, index) => (
            <div key={index} className="aspect-square overflow-hidden rounded-lg">
              <ImageWithFallback 
                src={image}
                alt={`Gallery image ${index + 1}`}
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
              />
            </div>
          ))}
        </div>

        <div className="text-center mt-8">
          <Link to="/gallery">
            <Button variant="outline">Дивитися всю галерею</Button>
          </Link>
        </div>
      </section>
    </div>
  );
};
