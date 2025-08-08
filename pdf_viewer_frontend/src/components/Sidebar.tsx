import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { getFolders, getFiles } from "../services/api";

interface Folder {
  id: number;
  name: string;
}

interface File {
  id: number;
  name: string;
  path: string;
  folderId: number;
  uploadedAt: string;
}

const Sidebar: React.FC<{
  onFileSelect: (file: File) => void;
  onFoldersUpdate: () => void;
}> = ({ onFileSelect }) => {
  const [folders, setFolders] = useState<Folder[]>([]);
  const [files, setFiles] = useState<File[]>([]);
  const [sortMode, setSortMode] = useState<"date" | "folders">("date"); // Режим сортировки
  const [selectedFolderId, setSelectedFolderId] = useState<number | null>(null); // Выбранная папка

  useEffect(() => {
    const fetchData = async () => {
      try {
        const folderData = await getFolders();
        const fileData = await getFiles();

        console.log("Загруженные папки:", folderData);
        console.log("Загруженные файлы:", fileData);
        setFolders(folderData);
        setFiles(fileData);
      } catch (error) {
        console.error("Failed to fetch data:", error);
      }
    };
    fetchData();
  }, []);

  const filteredFiles =
    selectedFolderId !== null && sortMode === "folders"
      ? files.filter((file) => file.folderId === selectedFolderId)
      : files;

  const groupedByDate = filteredFiles.reduce((acc, file) => {
    const date = new Date(file.uploadedAt).toLocaleDateString();
    if (!acc[date]) acc[date] = [];
    acc[date].push(file);
    return acc;
  }, {} as Record<string, File[]>);

  return (
    <div className="w-64 bg-gray-100 p-4 h-screen overflow-y-auto">
      <h3 className="text-lg font-semibold mb-2">Сортировка</h3>

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" className="text-white hover:text-white">
            {sortMode === "date" ? "Дата" : "Папки"}
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem
            onClick={() => {
              setSortMode("date");
              setSelectedFolderId(null);
            }}
          >
            Дата
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={() => {
              setSortMode("folders");
              setSelectedFolderId(null);
            }}
          >
            Папки
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      {sortMode === "date" ? (
        <div className="mt-4">
          {Object.entries(groupedByDate).map(([date, files]) => (
            <div key={date}>
              <h4 className="text-md font-medium">{date}</h4>
              <ul>
                {files.map((file) => (
                  <li
                    key={file.id}
                    className="py-1 cursor-pointer text-blue-500 hover:underline"
                    onClick={() => onFileSelect(file)}
                  >
                    {file.name}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      ) : (
        <div className="mt-4">
          <h3 className="text-lg font-semibold mb-2 ">Папки</h3>
          <ul>
            {folders.map((folder) => (
              <li
                key={folder.id}
                className={`py-1 cursor-pointer hover:underline ${
                  selectedFolderId === folder.id
                    ? "text-black font-bold"
                    : "text-blue-500"
                }`}
                onClick={() => setSelectedFolderId(folder.id)}
              >
                {folder.name}
              </li>
            ))}
          </ul>

          {selectedFolderId !== null && (
            <>
              <h3 className="text-lg font-semibold mt-4 mb-2">
                Файлы в «{folders.find((f) => f.id === selectedFolderId)?.name}»
              </h3>
              <ul>
                {filteredFiles.length > 0 ? (
                  filteredFiles.map((file) => (
                    <li
                      key={file.id}
                      className="py-1 cursor-pointer text-blue-500 hover:underline"
                      onClick={() => onFileSelect(file)}
                    >
                      {file.name}
                    </li>
                  ))
                ) : (
                  <li className="text-gray-500">Нет файлов в этой папке</li>
                )}
              </ul>
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default Sidebar;
