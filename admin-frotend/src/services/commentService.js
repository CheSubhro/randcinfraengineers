import api from "./api";

export const getComments = async (params = {}) => {
  const { data } = await api.get("/comments", { params });
  return data;
};

export const getCommentById = async (id) => {
  const { data } = await api.get(`/comments/${id}`);
  return data;
};

export const createComment = async (payload) => {
  const { data } = await api.post("/comments", payload);
  return data;
};

export const updateCommentStatus = async (id, status) => {
  const { data } = await api.patch(`/comments/${id}/status`, { status });
  return data;
};

export const createCommentReply = async (id, content) => {
  const { data } = await api.post(`/comments/${id}/reply`, { content });
  return data;
};

export const deleteComment = async (id) => {
  const { data } = await api.delete(`/comments/${id}`);
  return data;
};