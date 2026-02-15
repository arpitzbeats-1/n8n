"use client";

import { useState, useRef, useCallback } from "react";

type AppState = "upload" | "processing" | "success";

interface FileData {
  name: string;
  size: number;
  type: string;
}

export default function SkyPDFTools() {
  const [appState, setAppState] = useState<AppState>("upload");
  const [selectedTool, setSelectedTool] = useState<string>("");
  const [selectedFile, setSelectedFile] = useState<FileData | null>(null);
  const [outputFileName, setOutputFileName] = useState<string>("");
  const fileInputRef = useRef<HTMLInputElement>(null);
  const dropZoneRef = useRef<HTMLDivElement>(null);

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
  };

  const handleFileSelect = useCallback((file: File) => {
    if (file) {
      setSelectedFile({
        name: file.name,
        size: file.size,
        type: file.type,
      });
      setSelectedTool("");
    }
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFileSelect(file);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    dropZoneRef.current?.classList.add("dragover");
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    dropZoneRef.current?.classList.remove("dragover");
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    dropZoneRef.current?.classList.remove("dragover");

    const files = e.dataTransfer.files;
    if (files.length > 0) {
      handleFileSelect(files[0]);
    }
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleRemoveFile = () => {
    setSelectedFile(null);
    setSelectedTool("");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleProcess = () => {
    if (!selectedFile || !selectedTool) return;

    // Simulate file processing (in production, connect to actual API)
    setAppState("processing");

    // Generate output filename
    const baseName = selectedFile.name.replace(/\.[^/.]+$/, "");
    let extension = "";
    
    switch (selectedTool) {
      case "compress":
        extension = "_compressed.pdf";
        break;
      case "pdf-to-jpg":
        extension = ".jpg";
        break;
      case "pdf-to-png":
        extension = ".png";
        break;
      case "pdf-to-word":
        extension = ".docx";
        break;
      case "jpg-to-pdf":
        extension = ".pdf";
        break;
      default:
        extension = ".pdf";
    }
    
    const outputName = baseName + extension;
    setOutputFileName(outputName);

    // Simulate processing time (2-3 seconds)
    setTimeout(() => {
      setAppState("success");
    }, 2500);
  };

  const handleStartOver = () => {
    setAppState("upload");
    setSelectedFile(null);
    setSelectedTool("");
    setOutputFileName("");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const tools = [
    { id: "compress", label: "Compress PDF", icon: "📦" },
    { id: "pdf-to-jpg", label: "PDF to JPG", icon: "🖼️" },
    { id: "pdf-to-png", label: "PDF to PNG", icon: "🖼️" },
    { id: "pdf-to-word", label: "PDF to Word", icon: "📝" },
    { id: "jpg-to-pdf", label: "JPG to PDF", icon: "📄" },
  ];

  const isFileCompatible = (file: FileData | null, toolId: string): boolean => {
    if (!file) return false;
    
    const extension = file.name.split(".").pop()?.toLowerCase();
    
    switch (toolId) {
      case "compress":
        return extension === "pdf";
      case "pdf-to-jpg":
      case "pdf-to-png":
      case "pdf-to-word":
        return extension === "pdf";
      case "jpg-to-pdf":
        return ["jpg", "jpeg", "png"].includes(extension || "");
      default:
        return false;
    }
  };

  return (
    <>
      <div className="container">
        {/* Header */}
        <header className="header">
          <h1 className="logo">SkyPDF Tools</h1>
          <p className="tagline">Fast & Free PDF Converter and Compressor</p>
        </header>

        {/* Main Card */}
        <main className="main-card">
          {/* Upload Section */}
          {appState === "upload" && (
            <div className="fade-in">
              <div
                ref={dropZoneRef}
                className="upload-section"
                onClick={handleUploadClick}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
              >
                <svg className="upload-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="17 8 12 3 7 8" />
                  <line x1="12" y1="3" x2="12" y2="15" />
                </svg>
                <p className="upload-text">Upload your PDF file</p>
                <p className="upload-formats">Supported formats: PDF, JPG, PNG, DOCX</p>
                <input
                  ref={fileInputRef}
                  type="file"
                  className="file-input"
                  accept=".pdf,.jpg,.jpeg,.png,.docx"
                  onChange={handleInputChange}
                />
              </div>

              {/* Selected File Display */}
              {selectedFile && (
                <div className="selected-file fade-in">
                  <div className="file-info">
                    <div className="file-icon">
                      {selectedFile.name.split(".").pop()?.toUpperCase().substring(0, 3)}
                    </div>
                    <div>
                      <p className="file-name">{selectedFile.name}</p>
                      <p className="file-size">{formatFileSize(selectedFile.size)}</p>
                    </div>
                  </div>
                  <button className="remove-file" onClick={handleRemoveFile} aria-label="Remove file">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <line x1="18" y1="6" x2="6" y2="18" />
                      <line x1="6" y1="6" x2="18" y2="18" />
                    </svg>
                  </button>
                </div>
              )}

              {/* Tool Options */}
              {selectedFile && (
                <div className="tools-section fade-in">
                  <p className="tools-label">Choose a tool:</p>
                  <div className="tools-grid">
                    {tools.map((tool) => (
                      <button
                        key={tool.id}
                        className={`tool-btn ${selectedTool === tool.id ? "selected" : ""}`}
                        onClick={() => setSelectedTool(tool.id)}
                        disabled={!isFileCompatible(selectedFile, tool.id)}
                      >
                        <span className="tool-icon">{tool.icon}</span>
                        <span>{tool.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Process Button */}
              {selectedFile && selectedTool && (
                <button
                  className="process-btn fade-in"
                  onClick={handleProcess}
                >
                  Process File
                </button>
              )}
            </div>
          )}

          {/* Processing Animation */}
          {appState === "processing" && (
            <div className="processing-section fade-in">
              <div className="spinner"></div>
              <p className="processing-text">Processing your file...</p>
            </div>
          )}

          {/* Success/Download Section */}
          {appState === "success" && (
            <div className="success-section fade-in">
              <div className="success-icon">
                <svg viewBox="0 0 24 24">
                  <polyline points="20 6 9 17 4 12" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <h2 className="success-title">Processing Complete!</h2>
              <p className="success-message">Your file has been processed successfully.</p>
              <a
                href="#"
                className="download-btn"
                onClick={(e) => {
                  e.preventDefault();
                  // In production, this would download the actual processed file
                  alert(`Download started: ${outputFileName}\n\nNote: This is a demo. Connect to a file processing API for actual functionality.`);
                }}
              >
                <svg viewBox="0 0 24 24">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" fill="none" stroke="currentColor" strokeWidth="2"/>
                  <polyline points="7 10 12 15 17 10" fill="none" stroke="currentColor" strokeWidth="2"/>
                  <line x1="12" y1="15" x2="12" y2="3" stroke="currentColor" strokeWidth="2"/>
                </svg>
                Download File
              </a>
              <button className="start-over-btn" onClick={handleStartOver}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="1 4 1 10 7 10" />
                  <path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10" />
                </svg>
                Start Over
              </button>
            </div>
          )}
        </main>

        {/* Footer */}
        <footer className="footer">
          <p className="footer-text">
            <span>✓ Free</span>
            <span>✓ No Login</span>
            <span>✓ Instant Processing</span>
          </p>
        </footer>
      </div>
    </>
  );
}
