import api from "./api";

// Get Job Openings
export const getJobOpenings = async (params = {}) => {
  const { data } = await api.get("/jobs", { params });
  return data;
};

// Get Job Opening by ID
export const getJobOpeningById = async (id) => {
  const { data } = await api.get(`/jobs/${id}`);
  return data;
};

// Create Job Opening
export const createJobOpening = async (payload) => {
  const { data } = await api.post("/jobs", payload);
  return data;
};

// Update Job Opening
export const updateJobOpening = async (id, payload) => {
  const { data } = await api.patch(`/jobs/${id}`, payload);
  return data;
};

// Delete Job Opening
export const deleteJobOpening = async (id) => {
  const { data } = await api.delete(`/jobs/${id}`);
  return data;
};

// Publish Job Opening
export const publishJobOpening = async (id) => {
  const { data } = await api.patch(`/jobs/${id}/publish`);
  return data;
};

// Close Job Opening
export const closeJobOpening = async (id) => {
  const { data } = await api.patch(`/jobs/${id}/close`);
  return data;
};