import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Card, CardContent, CardHeader, CardFooter } from '../components/ui/card';
import { toast } from 'sonner@2.0.3';

export const ResetPasswordPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // Mock password reset
    setSubmitted(true);
    toast.success('Лист для відновлення паролю надіслано на ваш email');
  };

  if (submitted) {
    return (
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-md mx-auto">
          <Card>
            <CardContent className="pt-6 text-center">
              <h2 className="mb-4">Перевірте свій email</h2>
              <p className="text-zinc-600 mb-6">
                Ми надіслали інструкції для відновлення паролю на {email}
              </p>
              <Link to="/login">
                <Button>Повернутися до входу</Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-md mx-auto">
        <Card>
          <CardHeader>
            <h1 className="text-center">Відновлення паролю</h1>
            <p className="text-center text-zinc-600 text-sm">
              Введіть свій email для відновлення паролю
            </p>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label htmlFor="email">Email</Label>
                <Input 
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <Button type="submit" className="w-full">Надіслати</Button>
            </form>
          </CardContent>
          <CardFooter className="justify-center">
            <Link to="/login" className="text-sm hover:underline">
              Повернутися до входу
            </Link>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
};
