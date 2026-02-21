const request = require('supertest');
const createApp = require('../app');

describe('Stories API', () => {
    let app;

    beforeAll(() => {
        app = createApp();
    });

    test('GET /api/stories should return a list of stories', async () => {
        const response = await request(app).get('/api/stories');
        expect(response.status).toBe(200);
        expect(response.body).toHaveProperty('stories');
        expect(Array.isArray(response.body.stories)).toBe(true);
        expect(response.body).toHaveProperty('totalCount');
    });

    test('GET /api/stories with search should filter stories', async () => {
        const response = await request(app).get('/api/stories?search=a');
        expect(response.status).toBe(200);
        expect(response.body).toHaveProperty('stories');
    });

    test('GET /api/stories with pagination should work', async () => {
        const response = await request(app).get('/api/stories?page=1&limit=5');
        expect(response.status).toBe(200);
        expect(response.body.stories.length).toBeLessThanOrEqual(5);
        expect(response.body.page).toBe(1);
        expect(response.body.limit).toBe(5);
    });
});
