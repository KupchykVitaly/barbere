import React, { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Card, CardContent, CardHeader } from '../components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { useAuth } from '../lib/auth-context';
import { services, barbers } from '../lib/mock-data';
import { Clock, Calendar, User, X } from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '../components/ui/alert-dialog';

export const AccountPage: React.FC = () => {
  const { user, bookings, cancelBooking, updateProfile } = useAuth();
  
  const [name, setName] = useState(user?.name || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [email, setEmail] = useState(user?.email || '');

  if (!user) {
    return <Navigate to="/login" />;
  }

  const upcomingBookings = bookings.filter(b => b.status === 'upcoming');
  const pastBookings = bookings.filter(b => b.status === 'completed' || b.status === 'cancelled');

  const handleUpdateProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({ name, phone, email });
    toast.success('Профіль оновлено');
  };

  const handleCancelBooking = (bookingId: string) => {
    cancelBooking(bookingId);
    toast.success('Бронювання скасовано');
  };

  const BookingCard = ({ booking, showActions = true }: { booking: any; showActions?: boolean }) => {
    const service = services.find(s => s.id === booking.serviceId);
    const barber = barbers.find(b => b.id === booking.barberId);

    return (
      <Card>
        <CardContent className="p-6">
          <div className="flex justify-between items-start">
            <div className="space-y-3 flex-1">
              <div className="flex items-center gap-3">
                <User className="w-5 h-5 text-zinc-600" />
                <div>
                  <p className="text-sm text-zinc-600">Барбер</p>
                  <p>{barber?.name}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-zinc-600" />
                <div>
                  <p className="text-sm text-zinc-600">Послуга</p>
                  <p>{service?.name}</p>
                  <p className="text-sm text-zinc-600">
                    {service?.duration} хв • {service?.price} грн
                  </p>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <Calendar className="w-5 h-5 text-zinc-600" />
                <div>
                  <p className="text-sm text-zinc-600">Дата і час</p>
                  <p>
                    {new Date(booking.date).toLocaleDateString('uk-UA', { 
                      day: 'numeric', 
                      month: 'long', 
                      year: 'numeric' 
                    })} о {booking.time}
                  </p>
                </div>
              </div>

              {booking.status === 'cancelled' && (
                <div className="inline-block px-3 py-1 bg-red-100 text-red-700 rounded text-sm">
                  Скасовано
                </div>
              )}
            </div>

            {showActions && booking.status === 'upcoming' && (
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button variant="ghost" size="sm">
                    <X className="w-4 h-4" />
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>Скасувати бронювання?</AlertDialogTitle>
                    <AlertDialogDescription>
                      Ви впевнені, що хочете скасувати це бронювання? Цю дію неможливо скасувати.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Ні</AlertDialogCancel>
                    <AlertDialogAction onClick={() => handleCancelBooking(booking.id)}>
                      Так, скасувати
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            )}
          </div>
        </CardContent>
      </Card>
    );
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <h1 className="mb-8">Мій акаунт</h1>

        <Tabs defaultValue="bookings">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="bookings">Мої бронювання</TabsTrigger>
            <TabsTrigger value="profile">Профіль</TabsTrigger>
          </TabsList>

          <TabsContent value="bookings" className="space-y-6 mt-6">
            <div>
              <h2 className="mb-4">Майбутні візити</h2>
              {upcomingBookings.length > 0 ? (
                <div className="space-y-4">
                  {upcomingBookings.map((booking) => (
                    <BookingCard key={booking.id} booking={booking} />
                  ))}
                </div>
              ) : (
                <Card>
                  <CardContent className="p-12 text-center">
                    <p className="text-zinc-600 mb-4">У вас немає майбутніх бронювань</p>
                    <Button onClick={() => window.location.href = '/booking'}>
                      Записатися зараз
                    </Button>
                  </CardContent>
                </Card>
              )}
            </div>

            {pastBookings.length > 0 && (
              <div>
                <h2 className="mb-4">Історія візитів</h2>
                <div className="space-y-4">
                  {pastBookings.map((booking) => (
                    <BookingCard key={booking.id} booking={booking} showActions={false} />
                  ))}
                </div>
              </div>
            )}
          </TabsContent>

          <TabsContent value="profile" className="mt-6">
            <Card>
              <CardHeader>
                <h2>Редагувати профіль</h2>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleUpdateProfile} className="space-y-4">
                  <div>
                    <Label htmlFor="name">Ім'я</Label>
                    <Input 
                      id="name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                  </div>
                  <div>
                    <Label htmlFor="phone">Телефон</Label>
                    <Input 
                      id="phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                    />
                  </div>
                  <div>
                    <Label htmlFor="email">Email</Label>
                    <Input 
                      id="email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>
                  <Button type="submit">Зберегти зміни</Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};
