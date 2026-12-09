import api from "./api";

export const getTags = async (params = {}) => {
  const { data } = await api.get("/tags", { params });
  return data;
};

export const getTagById = async (id) => {
  const { data } = await api.get(`/tags/${id}`);
  return data;
};

export const createTag = async (payload) => {
  const { data } = await api.post("/tags", payload);
  return data;
};

export const updateTag = async (id, payload) => {
  const { data } = await api.patch(`/tags/${id}`, payload);
  return data;
};

export const deleteTag = async (id) => {
  const { data } = await api.delete(`/tags/${id}`);
  return data;
};