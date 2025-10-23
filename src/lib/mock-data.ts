import { Service, Barber, Testimonial } from '../types';

export const services: Service[] = [
  {
    id: '1',
    name: 'Стрижка',
    description: 'Класична чоловіча стрижка з укладанням',
    price: 350,
    duration: 45,
  },
  {
    id: '2',
    name: 'Гоління',
    description: 'Королівське гоління небезпечною бритвою',
    price: 250,
    duration: 30,
  },
  {
    id: '3',
    name: 'Догляд за бородою',
    description: 'Моделювання та догляд за бородою',
    price: 300,
    duration: 40,
  },
  {
    id: '4',
    name: 'Стрижка + Борода',
    description: 'Комплексний догляд: стрижка та борода',
    price: 600,
    duration: 75,
  },
  {
    id: '5',
    name: 'Дитяча стрижка',
    description: 'Стрижка для дітей до 12 років',
    price: 250,
    duration: 30,
  },
  {
    id: '6',
    name: 'Камуфляж сивини',
    description: 'Фарбування для маскування сивини',
    price: 400,
    duration: 60,
  },
];

export const barbers: Barber[] = [
  {
    id: '1',
    name: 'Олексій Коваленко',
    specialization: 'Майстер класичних стрижок',
    bio: 'Досвід роботи 8 років. Спеціалізуюсь на класичних чоловічих стрижках та догляді за бородою. Мій підхід - поєднання традицій барберингу та сучасних трендів.',
    photo: 'https://images.unsplash.com/photo-1480455624313-e29b44bbfde1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWxlJTIwaGFpcnN0eWxlfGVufDF8fHx8MTc2MTIxMTY0NXww&ixlib=rb-4.1.0&q=80&w=1080',
    galleryImages: [
      'https://images.unsplash.com/photo-1619216313450-866406ac6bb9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBoYWlyY3V0fGVufDF8fHx8MTc2MTE3MTUxN3ww&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1599447068894-089fabc9876c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWFyZCUyMGdyb29taW5nfGVufDF8fHx8MTc2MTE5MjcxNHww&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1629881544138-c45fc917eb81?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYXJiZXJzaG9wJTIwY2hhaXJ8ZW58MXx8fHwxNzYxMTM2NDAyfDA&ixlib=rb-4.1.0&q=80&w=1080',
    ],
  },
  {
    id: '2',
    name: 'Дмитро Петренко',
    specialization: 'Експерт сучасних стилів',
    bio: 'Працюю барбером 5 років. Обожнюю створювати сучасні та стильні образи. Постійно слідкую за новими трендами та вдосконалюю свої навички.',
    photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1710367847973-152d445b23a6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBiYXJiZXIlMjB3b3JrfGVufDF8fHx8MTc2MTE1NDMyM3ww&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1667539916671-b9e7039ccee5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYXJiZXJzaG9wJTIwaW50ZXJpb3J8ZW58MXx8fHwxNzYxMTI3MDU5fDA&ixlib=rb-4.1.0&q=80&w=1080',
    ],
  },
  {
    id: '3',
    name: 'Ігор Мельник',
    specialization: 'Майстер гоління та бороди',
    bio: '10 років досвіду. Спеціалізуюсь на королівському голінні та моделюванні бороди. Використовую тільки професійні засоби преміум-класу.',
    photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1599447068894-089fabc9876c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWFyZCUyMGdyb29taW5nfGVufDF8fHx8MTc2MTE5MjcxNHww&ixlib=rb-4.1.0&q=80&w=1080',
    ],
  },
];

export const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Андрій К.',
    text: 'Найкраща барбершоп у місті! Олексій завжди розуміє, що мені потрібно. Відмінний сервіс!',
    rating: 5,
  },
  {
    id: '2',
    name: 'Максим С.',
    text: 'Ходжу сюди вже рік. Професіонали своєї справи. Атмосфера чудова, завжди приємно відвідувати.',
    rating: 5,
  },
  {
    id: '3',
    name: 'Володимир П.',
    text: 'Дмитро - чудовий майстер! Зробив мені саме ту стрижку, про яку я мріяв. Рекомендую всім!',
    rating: 5,
  },
  {
    id: '4',
    name: 'Сергій Л.',
    text: 'Королівське гоління у Ігоря - це щось неймовірне. Відчуваєш себе справжнім джентльменом!',
    rating: 5,
  },
];

export const galleryImages = [
  'https://images.unsplash.com/photo-1619216313450-866406ac6bb9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBoYWlyY3V0fGVufDF8fHx8MTc2MTE3MTUxN3ww&ixlib=rb-4.1.0&q=80&w=1080',
  'https://images.unsplash.com/photo-1599447068894-089fabc9876c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWFyZCUyMGdyb29taW5nfGVufDF8fHx8MTc2MTE5MjcxNHww&ixlib=rb-4.1.0&q=80&w=1080',
  'https://images.unsplash.com/photo-1710367847973-152d445b23a6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBiYXJiZXIlMjB3b3JrfGVufDF8fHx8MTc2MTE1NDMyM3ww&ixlib=rb-4.1.0&q=80&w=1080',
  'https://images.unsplash.com/photo-1629881544138-c45fc917eb81?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYXJiZXJzaG9wJTIwY2hhaXJ8ZW58MXx8fHwxNzYxMTM2NDAyfDA&ixlib=rb-4.1.0&q=80&w=1080',
  'https://images.unsplash.com/photo-1667539916671-b9e7039ccee5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYXJiZXJzaG9wJTIwaW50ZXJpb3J8ZW58MXx8fHwxNzYxMTI3MDU5fDA&ixlib=rb-4.1.0&q=80&w=1080',
  'https://images.unsplash.com/photo-1480455624313-e29b44bbfde1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWxlJTIwaGFpcnN0eWxlfGVufDF8fHx8MTc2MTIxMTY0NXww&ixlib=rb-4.1.0&q=80&w=1080',
];
