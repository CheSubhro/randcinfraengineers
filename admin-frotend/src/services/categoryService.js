import api from "./api";

// Get Categories Tree
export const getCategories = async () => {
  const { data } = await api.get("/categories", {
    params: { tree: true },
  });
  return data;
};

// Create Category
export const createCategory = async (formData) => {
  const { data } = await api.post("/categories", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return data;
};

// Update Category
export const updateCategory = async (categoryId, formData) => {
  const { data } = await api.patch(
    `/categories/${categoryId}`,
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );
  return data;
};

// Delete Category
export const deleteCategory = async (categoryId) => {
  const { data } = await api.delete(`/categories/${categoryId}`);
  return data;
};