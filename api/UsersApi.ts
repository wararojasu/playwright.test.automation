import { APIRequestContext } from '@playwright/test';

export class UsersApi {

    constructor(private request: APIRequestContext) {}

    async getUsers() {
        return await this.request.get(`${process.env.API_BASE_URL}/users`);
    }

    async getUser(userId: number) {
        return await this.request.get(`${process.env.API_BASE_URL}/users/${userId}`);
    }

    async createUser(userData: object) {
        return await this.request.post(`${process.env.API_BASE_URL}/users`, 
            {
                data: userData,
                headers: {
                    Authorization: `Bearer ${process.env.GOREST_TOKEN}`
                }
            }
        );
    }

    async updateUser(userId: number, userData: object) {
        return await this.request.patch(`${process.env.API_BASE_URL}/users/${userId}`, {
            data: userData
        });
    }

    async deleteUser(userId: number) {
        return await this.request.delete(`${process.env.API_BASE_URL}/users/${userId}`);
    }
}