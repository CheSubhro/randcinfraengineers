import api from "./api";

// Get Posts List
export const getPosts = async (params = {}) => {
  const { data } = await api.get("/posts", { params });
  return data;
};

// Get Single Post by ID
export const getPostById = async (id) => {
  const { data } = await api.get(`/posts/${id}`);
  return data;
};

// Create Post
export const createPost = async (formData) => {
  const { data } = await api.post("/posts", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return data;
};

// Update Post
export const updatePost = async (id, formData) => {
  const { data } = await api.patch(`/posts/${id}`, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return data;
};

// Delete Post
export const deletePost = async (id) => {
  const { data } = await api.delete(`/posts/${id}`);
  return data;
};

// Publish Post
export const publishPost = async (id) => {
  const { data } = await api.patch(`/posts/${id}/publish`);
  return data;
};

// Unpublish Post
export const unpublishPost = async (id) => {
  const { data } = await api.patch(`/posts/${id}/unpublish`);
  return data;
};