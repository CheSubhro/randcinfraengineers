import api from "./api";

// Get Job Applications
export const getJobApplications = async (params = {}) => {
  const { data } = await api.get("/applications", { params });
  return data;
};

// Get Job Application by ID
export const getJobApplicationById = async (id) => {
  const { data } = await api.get(`/applications/${id}`);
  return data;
};

// Update Job Application Status
export const updateJobApplicationStatus = async (id, status) => {
  const { data } = await api.patch(`/applications/${id}/status`, {
    status,
  });
  return data;
};

// Update Job Application Notes
export const updateJobApplicationNotes = async (id, adminNotes) => {
  const { data } = await api.patch(`/applications/${id}/notes`, {
    adminNotes,
  });
  return data;
};

// Get Job Application Resume Download URL
export const getJobApplicationResume = async (id) => {
  const { data } = await api.get(`/applications/${id}/resume`);
  return data;
};

// Delete Job Application
export const deleteJobApplication = async (id) => {
  const { data } = await api.delete(`/applications/${id}`);
  return data;
};