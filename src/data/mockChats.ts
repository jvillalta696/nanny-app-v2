import { Chat } from '@/types';

export const initialChats: Chat[] = [
  {
    id: 'c1',
    nannyId: 'n1',
    nannyName: 'Yaritza Gómez',
    nannyAvatar: '👩🏽',
    messages: [
      { id: 'm1', sender: 'them', text: 'Hola! Vi tu solicitud, con gusto puedo ayudar el sábado.', timestamp: '09:12' },
      { id: 'm2', sender: 'me', text: 'Perfecto, serían de 2pm a 6pm. ¿Te funciona?', timestamp: '09:15' },
      { id: 'm3', sender: 'them', text: 'Sí, sin problema. Llego 10 min antes para conocer a los niños.', timestamp: '09:16' },
    ],
  },
];
