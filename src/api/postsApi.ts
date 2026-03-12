import axios from "axios";
import type { Post, Comment } from "../types";

const API_BASE = "https://jsonplaceholder.typicode.com";

export const postsApi = {
  getPosts: async (): Promise<Post[]> => {
    const response = await axios.get(`${API_BASE}/posts`);
    return response.data;
  },

  getPostById: async (id: number): Promise<Post> => {
    const response = await axios.get(`${API_BASE}/posts/${id}`);
    return response.data;
  },

  getCommentsForPost: async (postId: number): Promise<Comment[]> => {
    const response = await axios.get(`${API_BASE}/posts/${postId}/comments`);
    return response.data;
  },
};
