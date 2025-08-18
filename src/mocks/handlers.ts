// src/mocks/handlers.ts
import { http, HttpResponse } from 'msw';

export const handlers = [
  http.get('http://localhost:5173/get_item', () => {
    return HttpResponse.json({
      itemData: {
        label: 'Sales region',
        required: true,
        defaultValue: 'Asia',
        order: 'alphabetical',
        choices: ['Africa', 'Asia'],
      },
    });
  }),
  http.post('http://localhost:5173/save_item', async ({ request }) => {
    const body = await request.json();
    return HttpResponse.json({ status: 200, body });
  }),
];
