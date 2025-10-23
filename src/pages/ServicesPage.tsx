import React from 'react';
import { Link } from 'react-router-dom';
import { Clock } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardFooter, CardHeader } from '../components/ui/card';
import { services } from '../lib/mock-data';

export const ServicesPage: React.FC = () => {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="mb-4">Наші послуги</h1>
        <p className="text-zinc-600">Професійний догляд для справжніх чоловіків</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {services.map((service) => (
          <Card key={service.id} className="flex flex-col">
            <CardHeader>
              <h3>{service.name}</h3>
            </CardHeader>
            <CardContent className="flex-1">
              <p className="text-zinc-600 mb-4">{service.description}</p>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-2xl">{service.price} грн</p>
                </div>
                <div className="flex items-center gap-1 text-zinc-600">
                  <Clock className="w-4 h-4" />
                  <span className="text-sm">{service.duration} хв</span>
                </div>
              </div>
            </CardContent>
            <CardFooter>
              <Link to={`/booking?service=${service.id}`} className="w-full">
                <Button className="w-full">Записатися</Button>
              </Link>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
};
