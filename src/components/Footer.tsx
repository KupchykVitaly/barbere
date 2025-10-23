import React from 'react';
import { Link } from 'react-router-dom';
import { Scissors, Instagram, Facebook, Phone, Mail, MapPin } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-zinc-900 text-white mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Scissors className="w-6 h-6" />
              <span>BarberShop</span>
            </div>
            <p className="text-zinc-400 text-sm">
              Мистецтво ідеальної стрижки з 2015 року
            </p>
          </div>

          <div>
            <h3 className="mb-4">Навігація</h3>
            <div className="flex flex-col gap-2 text-sm">
              <Link to="/" className="text-zinc-400 hover:text-white">Головна</Link>
              <Link to="/services" className="text-zinc-400 hover:text-white">Послуги</Link>
              <Link to="/barbers" className="text-zinc-400 hover:text-white">Барбери</Link>
              <Link to="/gallery" className="text-zinc-400 hover:text-white">Галерея</Link>
            </div>
          </div>

          <div>
            <h3 className="mb-4">Контакти</h3>
            <div className="flex flex-col gap-2 text-sm text-zinc-400">
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                <span>+380 XX XXX XX XX</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                <span>info@barbershop.ua</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                <span>вул. Хрещатик, 1, Київ</span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="mb-4">Графік роботи</h3>
            <div className="text-sm text-zinc-400">
              <p>Пн-Пт: 9:00 - 21:00</p>
              <p>Сб-Нд: 10:00 - 20:00</p>
            </div>
            <div className="flex gap-4 mt-4">
              <a href="#" className="text-zinc-400 hover:text-white">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-zinc-400 hover:text-white">
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-zinc-800 mt-8 pt-8 text-center text-sm text-zinc-400">
          <p>&copy; 2025 BarberShop. Всі права захищені.</p>
        </div>
      </div>
    </footer>
  );
};
