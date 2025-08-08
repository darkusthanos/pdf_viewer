import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { uploadFile } from "../services/api";
import axios from "axios";
import { getFolders } from "../services/api";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { useEffect } from "react";

interface Folder {
  id: number;
  name: string;
}

const Topbar: React.FC = () => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [folderId, setFolderId] = useState<number | undefined>(1);
  const [newFolderName, setNewFolderName] = useState("");

  const [folders, setFolders] = useState<Folder[]>([]);

  useEffect(() => {
    getFolders()
      .then(setFolders)
      .catch((err) => {
        console.error("Error loading folders:", err);
        alert("Failed to load folders");
      });
  }, []);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files.length > 0) {
      setSelectedFile(event.target.files[0]);
    }
  };

  const handleUpload = async () => {
    if (!selectedFile) {
      console.log("No file selected for upload");
      alert("Please select a file first!");
      return;
    }

    console.log(
      "Attempting to upload:",
      selectedFile.name,
      "to folderId:",
      folderId
    );

    try {
      const result = await uploadFile(selectedFile, folderId);
      console.log("Upload result:", result);
      alert("File uploaded successfully!");
    } catch (error) {
      let errorMessage = "Failed to upload file: Unknown error";

      if (axios.isAxiosError(error)) {
        const responseData = error.response?.data;

        if (responseData && typeof responseData === "object") {
          errorMessage = `Failed to upload file: ${
            responseData.message || responseData.error || "Unknown error"
          }`;
        } else {
          errorMessage = `Failed to upload file: ${error.message}`;
        }
      } else if (error instanceof Error) {
        errorMessage = `Failed to upload file: ${error.message}`;
      }

      console.error("Upload error:", error);
      alert(errorMessage);
    }
  };
  const handleAddFolder = async () => {
    if (!newFolderName.trim()) {
      alert("Please enter a folder name!");
      return;
    }
    try {
      const response = await fetch("http://localhost:3000/file/folders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: newFolderName }),
      });
      if (!response.ok) throw new Error("Failed to create folder");
      const newFolder = await response.json();
      console.log("New folder created:", newFolder);
      setNewFolderName(""); // Сброс формы
      alert("Folder created successfully!");
    } catch (error) {
      console.error("Error creating folder:", error);
      alert("Failed to create folder: " + (error as Error).message);
    }
  };

  return (
    <div className="bg-gray-200 p-4 flex justify-end items-center">
      <input type="file" onChange={handleFileChange} className="mr-2" />
      <select
        value={folderId}
        onChange={(e) => setFolderId(Number(e.target.value))}
        className="mr-2 p-1 border rounded"
      >
        <option value="" disabled>
          Выберите папку
        </option>
        {folders.map((folder) => (
          <option key={folder.id} value={folder.id}>
            {folder.name}
          </option>
        ))}
      </select>

      <Button onClick={handleUpload}>Загрузить файл</Button>
      <Dialog>
        <DialogTrigger asChild>
          <Button className="ml-2">Добавить папку</Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Создать новую папку</DialogTitle>
          </DialogHeader>
          <Input
            value={newFolderName}
            onChange={(e) => setNewFolderName(e.target.value)}
            placeholder="Введите имя папки"
            className="mt-2"
          />
          <Button onClick={handleAddFolder} className="mt-2">
            Создать
          </Button>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Topbar;
