import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Scissors, User, LogOut } from 'lucide-react';
import { useAuth } from '../lib/auth-context';
import { Button } from './ui/button';

export const Header: React.FC = () => {
  const location = useLocation();
  const { user, logout } = useAuth();

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="sticky top-0 z-50 bg-white border-b">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="flex items-center gap-2">
            <Scissors className="w-8 h-8" />
            <span>BarberShop</span>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            <Link 
              to="/" 
              className={isActive('/') ? 'opacity-100' : 'opacity-60 hover:opacity-100'}
            >
              Головна
            </Link>
            <Link 
              to="/services" 
              className={isActive('/services') ? 'opacity-100' : 'opacity-60 hover:opacity-100'}
            >
              Послуги
            </Link>
            <Link 
              to="/barbers" 
              className={isActive('/barbers') ? 'opacity-100' : 'opacity-60 hover:opacity-100'}
            >
              Барбери
            </Link>
            <Link 
              to="/gallery" 
              className={isActive('/gallery') ? 'opacity-100' : 'opacity-60 hover:opacity-100'}
            >
              Галерея
            </Link>
          </nav>

          <div className="flex items-center gap-4">
            {user ? (
              <>
                <Link to="/account">
                  <Button variant="ghost" className="gap-2">
                    <User className="w-4 h-4" />
                    {user.name}
                  </Button>
                </Link>
                <Button variant="ghost" onClick={logout} className="gap-2">
                  <LogOut className="w-4 h-4" />
                  Вийти
                </Button>
              </>
            ) : (
              <>
                <Link to="/login">
                  <Button variant="ghost">Увійти</Button>
                </Link>
                <Link to="/booking">
                  <Button>Записатися</Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
