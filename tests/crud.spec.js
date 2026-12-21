const { test, expect } = require('@playwright/test');

const url = 'https://jsonplaceholder.typicode.com/posts';

test('CREATE - POST', async ({ request }) => {
    const data = {
        title: 'New post',
        body: 'Test content',
        userId: 1
    };

    const response = await request.post(url, { data });

    expect(response.status()).toBe(201);
    expect(await response.json()).toMatchObject({
        ...data,
        id: 101
    });
});

test('READ - GET', async ({ request }) => {
    const response = await request.get(`${url}/1`);

    expect(response.status()).toBe(200);

    const body = await response.json();

    expect(body.id).toBe(1);
    expect(body.title).toBeTruthy();
    expect(body.body).toBeTruthy();
});

test('UPDATE - PUT', async ({ request }) => {
    const data = {
        id: 1,
        title: 'Updated post',
        body: 'Updated content',
        userId: 1
    };

    const response = await request.put(`${url}/1`, { data });

    expect(response.status()).toBe(200);
    expect(await response.json()).toMatchObject(data);
});

test('UPDATE - PATCH', async ({ request }) => {
    const response = await request.patch(`${url}/1`, {
        data: { title: 'New title' }
    });

    expect(response.status()).toBe(200);
    expect(await response.json()).toMatchObject({
        id: 1,
        title: 'New title'
    });
});

test('DELETE - DELETE', async ({ request }) => {
    const response = await request.delete(`${url}/1`);

    expect(response.status()).toBe(200);
    expect(await response.json()).toEqual({});
});
