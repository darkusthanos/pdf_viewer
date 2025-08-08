import React from "react";
import { Document, Page } from "react-pdf";

const PDFViewer: React.FC<{ filePath: string }> = ({ filePath }) => {
  return (
    <Document file={filePath}>
      <Page pageNumber={1} />
    </Document>
  );
};

export default PDFViewer;
