import axios, { AxiosError } from "axios";

const api = axios.create({
  baseURL: "http://localhost:3000",
});

export const uploadFile = async (file: File, folderId?: number) => {
  const formData = new FormData();
  formData.append("file", file);
  if (folderId) formData.append("folderId", folderId.toString());
  console.log("Sending request with:", { file: file.name, folderId });

  try {
    const response = await api.post("/file/upload", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    console.log("Response status:", response.status);
    console.log("Response data:", response.data);
    return response.data;
  } catch (error) {
    const axiosError = error as AxiosError;
    console.error(
      "API error:",
      axiosError.response?.data || axiosError.message || "Network error"
    );
    throw axiosError;
  }
};

export const getFolders = async () => {
  try {
    const response = await api.get("/file/folders");
    console.log("Folders response:", response.data);
    return response.data;
  } catch (error) {
    const axiosError = error as AxiosError;
    console.error(
      "API error (folders):",
      axiosError.response?.data || axiosError.message
    );
    throw axiosError.response?.data || new Error("Failed to fetch folders");
  }
};

export const getFiles = async (folderId?: number) => {
  try {
    const response = await api.get("/file/files", { params: { folderId } });
    console.log("Files response:", response.data);
    return response.data;
  } catch (error) {
    const axiosError = error as AxiosError;
    console.error(
      "API error (files):",
      axiosError.response?.data || axiosError.message
    );
    throw axiosError.response?.data || new Error("Failed to fetch files");
  }
};

export default api;
