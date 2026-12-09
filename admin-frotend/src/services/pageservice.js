import api from "./api";

export const getPages = async (params = {}) => {
  const response = await api.get("/pages", { params });

  return response?.data ?? response;
};

export const deletePage = async (id) => {
  const response = await api.delete(`/pages/${id}`);
  return response?.data ?? response;
};

export const publishPage = async (id) => {
  const response = await api.patch(`/pages/${id}/publish`);
  return response?.data ?? response;
};

export const unpublishPage = async (id) => {
  const response = await api.patch(`/pages/${id}/unpublish`);
  return response?.data ?? response;
};