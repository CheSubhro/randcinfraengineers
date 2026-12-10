import api from "./api";

export const getSubscribers = async (params = {}) => {
  const { data } = await api.get("/subscribers", { params });
  return data;
};

export const getSubscriberById = async (id) => {
  const { data } = await api.get(`/subscribers/${id}`);
  return data;
};

export const updateSubscriberStatus = async (id, status) => {
  const { data } = await api.patch(`/subscribers/${id}/status`, { status });
  return data;
};

export const deleteSubscriber = async (id) => {
  const { data } = await api.delete(`/subscribers/${id}`);
  return data;
};