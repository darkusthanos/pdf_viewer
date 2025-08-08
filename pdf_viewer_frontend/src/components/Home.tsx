import React, { useState } from "react";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import { Document, Page } from "react-pdf";
import { pdfjs } from "react-pdf";
import pdfWorker from "pdfjs-dist/build/pdf.worker.min.mjs?url";

pdfjs.GlobalWorkerOptions.workerSrc = pdfWorker;

const Home: React.FC = () => {
  const [selectedFile, setSelectedFile] = useState<{
    path: string;
    name: string;
  } | null>(null);
  const [fileBlob, setFileBlob] = useState<Blob | null>(null);

  const handleFileSelect = async (file: {
    id: number;
    name: string;
    path: string;
    folderId: number;
    uploadedAt: string;
  }) => {
    console.log("Selected file:", file);

    const fullPath = `http://localhost:3000${file.path}`;

    try {
      const response = await fetch(fullPath);
      const blob = await response.blob();

      setSelectedFile(file);
      setFileBlob(blob);
    } catch (err) {
      console.error("Failed to fetch PDF as blob:", err);
    }
  };
  const handleFoldersUpdate = () => {
    console.log("Updating folders...");
  };

  return (
    <div style={{ display: "flex" }}>
      <Sidebar
        onFoldersUpdate={handleFoldersUpdate}
        onFileSelect={handleFileSelect}
      />
      <div style={{ flex: 1 }}>
        <Topbar />
        {selectedFile && fileBlob && (
          <div style={{ padding: "20px" }}>
            <h3>Просмотр файла: {selectedFile.name}</h3>
            <Document
              file={fileBlob}
              onLoadError={(error) =>
                console.error("PDF load error:", error.message)
              }
              onLoadSuccess={() => console.log("PDF loaded successfully")}
            >
              <Page
                pageNumber={1}
                width={600}
                renderTextLayer={false}
                renderAnnotationLayer={false}
              />
            </Document>
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;
