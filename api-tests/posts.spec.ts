import { test, expect } from '@playwright/test';

test.describe('Posts API', () => {
    test('GET a post returns 200 and the right shape', async ({ request }) => {
        const res = await request.get('/posts/1');
        await expect(res).toBeOK();                       // status 200–299

        const body = await res.json();
        expect(body).toEqual(expect.objectContaining({    // plain value: no await
            id: 1,
            userId: expect.any(Number),
            title: expect.any(String),
        }));
    });

    test('missing post returns 404', async ({ request }) => {
        const res = await request.get('/posts/99999');
        expect(res.status()).toBe(404);
    });

    test('POST creates a post', async ({ request }) => {
        const res = await request.post('/posts', {
            data: { title: 'FT-101', body: 'flow transmitter', userId: 1 },
        });
        expect(res.status()).toBe(201);

        const body = await res.json();
        expect(body.title).toBe('FT-101');
        expect(body.id).toBeDefined();
    });
});