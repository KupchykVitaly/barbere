import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader } from '../components/ui/card';
import { Calendar } from '../components/ui/calendar';
import { RadioGroup, RadioGroupItem } from '../components/ui/radio-group';
import { Label } from '../components/ui/label';
import { services, barbers } from '../lib/mock-data';
import { useAuth } from '../lib/auth-context';
import { Clock, Calendar as CalendarIcon, User } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

export const BookingPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const { user, addBooking } = useAuth();
  const navigate = useNavigate();

  const [step, setStep] = useState(1);
  const [selectedServiceId, setSelectedServiceId] = useState(searchParams.get('service') || '');
  const [selectedBarberId, setSelectedBarberId] = useState(searchParams.get('barber') || 'any');
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
  const [selectedTime, setSelectedTime] = useState('');

  const timeSlots = [
    '09:00', '10:00', '11:00', '12:00', '13:00', '14:00',
    '15:00', '16:00', '17:00', '18:00', '19:00', '20:00'
  ];

  const selectedService = services.find(s => s.id === selectedServiceId);
  const selectedBarber = barbers.find(b => b.id === selectedBarberId);

  const handleConfirm = () => {
    if (!user) {
      toast.error('Будь ласка, увійдіть або зареєструйтеся для бронювання');
      navigate('/login');
      return;
    }

    if (!selectedServiceId || !selectedDate || !selectedTime) {
      toast.error('Будь ласка, заповніть всі поля');
      return;
    }

    addBooking({
      serviceId: selectedServiceId,
      barberId: selectedBarberId === 'any' ? barbers[0].id : selectedBarberId,
      date: selectedDate.toISOString().split('T')[0],
      time: selectedTime,
      status: 'upcoming',
    });

    toast.success('Бронювання успішно створено!');
    navigate('/account');
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-center mb-8">Онлайн запис</h1>

        {/* Progress Steps */}
        <div className="flex justify-between mb-12">
          {[1, 2, 3, 4].map((s) => (
            <div key={s} className="flex items-center flex-1">
              <div 
                className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  step >= s ? 'bg-black text-white' : 'bg-zinc-200 text-zinc-500'
                }`}
              >
                {s}
              </div>
              {s < 4 && (
                <div 
                  className={`flex-1 h-1 mx-2 ${
                    step > s ? 'bg-black' : 'bg-zinc-200'
                  }`}
                />
              )}
            </div>
          ))}
        </div>

        {/* Step 1: Choose Service */}
        {step === 1 && (
          <Card>
            <CardHeader>
              <h2>Крок 1: Оберіть послугу</h2>
            </CardHeader>
            <CardContent>
              <RadioGroup value={selectedServiceId} onValueChange={setSelectedServiceId}>
                <div className="space-y-3">
                  {services.map((service) => (
                    <div 
                      key={service.id} 
                      className="flex items-center space-x-3 p-4 border rounded-lg hover:bg-zinc-50"
                    >
                      <RadioGroupItem value={service.id} id={service.id} />
                      <Label htmlFor={service.id} className="flex-1 cursor-pointer">
                        <div className="flex justify-between items-start">
                          <div>
                            <p>{service.name}</p>
                            <p className="text-sm text-zinc-600">{service.description}</p>
                          </div>
                          <div className="text-right">
                            <p>{service.price} грн</p>
                            <p className="text-sm text-zinc-600">{service.duration} хв</p>
                          </div>
                        </div>
                      </Label>
                    </div>
                  ))}
                </div>
              </RadioGroup>
              <Button 
                className="w-full mt-6" 
                onClick={() => setStep(2)}
                disabled={!selectedServiceId}
              >
                Далі
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Step 2: Choose Barber */}
        {step === 2 && (
          <Card>
            <CardHeader>
              <h2>Крок 2: Оберіть барбера</h2>
            </CardHeader>
            <CardContent>
              <RadioGroup value={selectedBarberId} onValueChange={setSelectedBarberId}>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3 p-4 border rounded-lg hover:bg-zinc-50">
                    <RadioGroupItem value="any" id="any" />
                    <Label htmlFor="any" className="flex-1 cursor-pointer">
                      <p>Будь-який вільний майстер</p>
                      <p className="text-sm text-zinc-600">Перший доступний барбер</p>
                    </Label>
                  </div>
                  {barbers.map((barber) => (
                    <div 
                      key={barber.id} 
                      className="flex items-center space-x-3 p-4 border rounded-lg hover:bg-zinc-50"
                    >
                      <RadioGroupItem value={barber.id} id={barber.id} />
                      <Label htmlFor={barber.id} className="flex-1 cursor-pointer">
                        <p>{barber.name}</p>
                        <p className="text-sm text-zinc-600">{barber.specialization}</p>
                      </Label>
                    </div>
                  ))}
                </div>
              </RadioGroup>
              <div className="flex gap-4 mt-6">
                <Button variant="outline" className="w-full" onClick={() => setStep(1)}>
                  Назад
                </Button>
                <Button className="w-full" onClick={() => setStep(3)}>
                  Далі
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step 3: Choose Date & Time */}
        {step === 3 && (
          <Card>
            <CardHeader>
              <h2>Крок 3: Оберіть дату і час</h2>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h3 className="mb-4">Оберіть дату</h3>
                  <Calendar
                    mode="single"
                    selected={selectedDate}
                    onSelect={setSelectedDate}
                    disabled={(date) => date < new Date()}
                    className="rounded-md border"
                  />
                </div>
                <div>
                  <h3 className="mb-4">Оберіть час</h3>
                  <div className="grid grid-cols-3 gap-2">
                    {timeSlots.map((time) => (
                      <Button
                        key={time}
                        variant={selectedTime === time ? 'default' : 'outline'}
                        onClick={() => setSelectedTime(time)}
                        className="w-full"
                      >
                        {time}
                      </Button>
                    ))}
                  </div>
                </div>
              </div>
              <div className="flex gap-4 mt-6">
                <Button variant="outline" className="w-full" onClick={() => setStep(2)}>
                  Назад
                </Button>
                <Button 
                  className="w-full" 
                  onClick={() => setStep(4)}
                  disabled={!selectedDate || !selectedTime}
                >
                  Далі
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step 4: Confirmation */}
        {step === 4 && (
          <Card>
            <CardHeader>
              <h2>Крок 4: Підтвердження</h2>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="p-6 bg-zinc-50 rounded-lg space-y-4">
                  <div className="flex items-start gap-3">
                    <User className="w-5 h-5 mt-1" />
                    <div>
                      <p className="text-sm text-zinc-600">Барбер</p>
                      <p>
                        {selectedBarberId === 'any' 
                          ? 'Будь-який вільний майстер' 
                          : selectedBarber?.name}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 mt-1" />
                    <div>
                      <p className="text-sm text-zinc-600">Послуга</p>
                      <p>{selectedService?.name}</p>
                      <p className="text-sm text-zinc-600">
                        {selectedService?.duration} хв • {selectedService?.price} грн
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3">
                    <CalendarIcon className="w-5 h-5 mt-1" />
                    <div>
                      <p className="text-sm text-zinc-600">Дата і час</p>
                      <p>
                        {selectedDate?.toLocaleDateString('uk-UA', { 
                          day: 'numeric', 
                          month: 'long', 
                          year: 'numeric' 
                        })}
                      </p>
                      <p>{selectedTime}</p>
                    </div>
                  </div>
                </div>

                {!user && (
                  <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                    <p className="text-sm">
                      Для підтвердження бронювання необхідно увійти або зареєструватися
                    </p>
                  </div>
                )}

                <div className="flex gap-4">
                  <Button variant="outline" className="w-full" onClick={() => setStep(3)}>
                    Назад
                  </Button>
                  <Button className="w-full" onClick={handleConfirm}>
                    Підтвердити бронювання
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};
