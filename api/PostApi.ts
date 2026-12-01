import { APIRequestContext } from '@playwright/test';

export class PostsApi {
    constructor(private request: APIRequestContext) {}

    async getPosts() {
        return await this.request.get('/posts');
    }

    async getPost(postId: number) {
        return await this.request.get(`/posts/${postId}`);
    }

    async createPost(postData: object) {
        return await this.request.post('/posts', {
            data: postData
        });
    }

    async updatePost(postId: number, postData: object) {
        return await this.request.patch(`/posts/${postId}`, {
            data: postData
        });
    }

    async deletePost(postId: number) {
        return await this.request.delete(`/posts/${postId}`);
    }
}
