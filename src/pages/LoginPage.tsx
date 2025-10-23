import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Card, CardContent, CardHeader, CardFooter } from '../components/ui/card';
import { useAuth } from '../lib/auth-context';
import { toast } from 'sonner@2.0.3';

export const LoginPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await login(email, password);
      toast.success('Успішно увійшли!');
      navigate('/account');
    } catch (error) {
      toast.error('Помилка входу. Спробуйте ще раз.');
    }
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-md mx-auto">
        <Card>
          <CardHeader>
            <h1 className="text-center">Вхід</h1>
            <p className="text-center text-zinc-600 text-sm">
              Увійдіть до свого акаунту
            </p>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label htmlFor="email">Email або телефон</Label>
                <Input 
                  id="email"
                  type="text"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <div>
                <Label htmlFor="password">Пароль</Label>
                <Input 
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
              <div className="text-right">
                <Link to="/reset-password" className="text-sm hover:underline">
                  Забули пароль?
                </Link>
              </div>
              <Button type="submit" className="w-full">Увійти</Button>
            </form>
          </CardContent>
          <CardFooter className="justify-center">
            <p className="text-sm text-zinc-600">
              Немає акаунту?{' '}
              <Link to="/register" className="hover:underline">
                Зареєструватися
              </Link>
            </p>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
};
