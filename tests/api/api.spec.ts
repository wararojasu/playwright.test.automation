//import { test, expect } from "@playwright/test";
import { test, expect } from '../../fixtures/api.fixture';
import { UsersApi } from '../../api/UsersApi';

test.describe('Users API Tests', () => {

    test('user can be created', async ({ apiRequest }) => {

        const usersApi = new UsersApi(apiRequest);

        const response = await usersApi.createUser({
            name: 'John Doe Testter',
            email: 'john.tester@test.com',
            gender: 'male',
            status: 'active'
        });
        console.log('Status:', response.status());
        console.log('Body:', await response.text());
        console.log('Headers:', await response.headers());
        expect(response.status()).toBe(201);
    });

});
