"use client";

import { useState, useRef, useCallback } from "react";

type AppState = "tools" | "upload" | "processing" | "success";

interface FileData {
  name: string;
  size: number;
  type: string;
}

const tools = [
  { id: "compress", label: "Compress PDF", icon: "📦", description: "Reduce PDF file size" },
  { id: "pdf-to-jpg", label: "PDF to JPG", icon: "🖼️", description: "Convert PDF to images" },
  { id: "jpg-to-pdf", label: "JPG to PDF", icon: "📄", description: "Images to PDF" },
  { id: "pdf-to-word", label: "PDF to Word", icon: "📝", description: "Extract text from PDF" },
  { id: "word-to-pdf", label: "Word to PDF", icon: "📋", description: "Convert DOCX to PDF" },
  { id: "merge", label: "Merge PDFs", icon: "🔗", description: "Combine multiple files" },
  { id: "split", label: "Split PDF", icon: "✂️", description: "Extract pages" },
  { id: "rotate", label: "Rotate PDF", icon: "🔄", description: "Rotate pages" },
  { id: "protect", label: "Protect PDF", icon: "🔒", description: "Add password" },
  { id: "unlock", label: "Unlock PDF", icon: "🔓", description: "Remove password" },
];

export default function SkyPDFPro() {
  const [appState, setAppState] = useState<AppState>("tools");
  const [selectedTool, setSelectedTool] = useState<typeof tools[0] | null>(null);
  const [selectedFile, setSelectedFile] = useState<FileData | null>(null);
  const [outputFileName, setOutputFileName] = useState<string>("");
  const [progress, setProgress] = useState(0);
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
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleToolSelect = (tool: typeof tools[0]) => {
    setSelectedTool(tool);
    setAppState("upload");
    setSelectedFile(null);
  };

  const handleProcess = () => {
    if (!selectedFile || !selectedTool) return;

    setAppState("processing");
    setProgress(0);

    // Generate output filename
    const baseName = selectedFile.name.replace(/\.[^/.]+$/, "");
    let extension = "";

    switch (selectedTool.id) {
      case "compress":
        extension = "_compressed.pdf";
        break;
      case "pdf-to-jpg":
        extension = ".jpg";
        break;
      case "jpg-to-pdf":
      case "word-to-pdf":
      case "merge":
        extension = ".pdf";
        break;
      case "pdf-to-word":
        extension = ".docx";
        break;
      case "split":
      case "rotate":
      case "protect":
      case "unlock":
        extension = ".pdf";
        break;
      default:
        extension = ".pdf";
    }

    const outputName = baseName + extension;
    setOutputFileName(outputName);

    // Simulate progress
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setAppState("success");
          }, 300);
          return 100;
        }
        return prev + Math.random() * 15 + 5;
      });
    }, 200);
  };

  const handleStartOver = () => {
    setAppState("tools");
    setSelectedTool(null);
    setSelectedFile(null);
    setOutputFileName("");
    setProgress(0);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleDonate = () => {
    // Open UPI payment link
    window.location.href = "upi://pay?pa=itsarpita@fam";
  };

  const getAcceptedFormats = () => {
    if (!selectedTool) return ".pdf,.jpg,.jpeg,.png,.docx";
    switch (selectedTool.id) {
      case "jpg-to-pdf":
        return ".jpg,.jpeg,.png";
      case "word-to-pdf":
        return ".docx,.doc";
      default:
        return ".pdf";
    }
  };

  return (
    <>
      <div className="container">
        {/* Floating background shapes */}
        <div className="floating-shapes">
          <div className="shape shape-1"></div>
          <div className="shape shape-2"></div>
          <div className="shape shape-3"></div>
        </div>

        {/* Header */}
        <header className="header">
          <h1 className="logo">
            <span className="logo-icon">☁️</span>
            SkyPDF Pro
          </h1>
          <p className="tagline">All-in-One PDF Tools</p>
        </header>

        {/* Top Badge */}
        <div className="top-badge fade-in">
          <span className="badge-icon">✨</span>
          <span>100% Free — No Signup Required</span>
        </div>

        {/* Donation Box - Enhanced */}
        <div className="donation-box-enhanced fade-in" style={{ animationDelay: "0.1s" }}>
          <div className="donation-header">
            <span className="donation-heart">💖</span>
            <h3>Support This Free Tool</h3>
          </div>
          <p className="donation-subtitle">Your support keeps this tool free for everyone! 🙏</p>
          
          <div className="upi-payment-section">
            <div className="upi-display">
              <span className="upi-label">Pay via UPI</span>
              <div className="upi-id-box">
                <span className="upi-id-text">itsarpita@fam</span>
                <button 
                  className="copy-upi-btn"
                  onClick={() => {
                    navigator.clipboard.writeText("itsarpita@fam");
                    alert("UPI ID copied!");
                  }}
                  title="Copy UPI ID"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
                    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
                  </svg>
                </button>
              </div>
            </div>
            
            <button className="donate-btn-large" onClick={handleDonate}>
              <span className="donate-icon">💰</span>
              <span className="donate-text">Donate Now</span>
              <span className="donate-arrow">→</span>
            </button>
            
            <p className="donate-note">Click to open your UPI app</p>
          </div>
        </div>

        {/* Main Content */}
        <main className="main-content">
          {/* Tool Selection Grid */}
          {appState === "tools" && (
            <div className="tools-section fade-in">
              <div className="hero-text">
                <h2>All-in-One PDF Tools</h2>
                <p>Compress, Convert, and Manage PDFs in Seconds</p>
              </div>
              
              <div className="upload-prompt" onClick={() => {}}>
                <p>Select a tool below to get started</p>
              </div>

              <div className="tools-grid">
                {tools.map((tool, index) => (
                  <button
                    key={tool.id}
                    className="tool-card"
                    onClick={() => handleToolSelect(tool)}
                    style={{ animationDelay: `${index * 0.05}s` }}
                  >
                    <div className="tool-card-icon">{tool.icon}</div>
                    <div className="tool-card-content">
                      <h3>{tool.label}</h3>
                      <p>{tool.description}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Upload Section */}
          {appState === "upload" && selectedTool && (
            <div className="upload-section fade-in">
              <button className="back-btn" onClick={() => setAppState("tools")}>
                ← Back to Tools
              </button>

              <div className="selected-tool-display">
                <span className="selected-tool-icon">{selectedTool.icon}</span>
                <span className="selected-tool-label">{selectedTool.label}</span>
              </div>

              <div
                ref={dropZoneRef}
                className="drop-zone"
                onClick={handleUploadClick}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
              >
                <div className="drop-zone-content">
                  <svg className="upload-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <polyline points="17 8 12 3 7 8" />
                    <line x1="12" y1="3" x2="12" y2="15" />
                  </svg>
                  <p className="upload-text">Drop your file here or click to browse</p>
                  <p className="upload-hint">
                    {selectedTool.id === "jpg-to-pdf" && "Supports JPG, PNG images"}
                    {selectedTool.id === "word-to-pdf" && "Supports DOCX, DOC files"}
                    {["compress", "pdf-to-jpg", "pdf-to-word", "split", "rotate", "protect", "unlock", "merge"].includes(selectedTool.id) && "Supports PDF files"}
                  </p>
                </div>
                <input
                  ref={fileInputRef}
                  type="file"
                  className="file-input"
                  accept={getAcceptedFormats()}
                  onChange={handleInputChange}
                />
              </div>

              {/* Selected File Display */}
              {selectedFile && (
                <div className="selected-file">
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

              {/* Process Button */}
              {selectedFile && (
                <button className="process-btn" onClick={handleProcess}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polygon points="5 3 19 12 5 21 5 3" />
                  </svg>
                  Process File
                </button>
              )}
            </div>
          )}

          {/* Processing Animation */}
          {appState === "processing" && (
            <div className="processing-section fade-in">
              <div className="processing-card">
                <div className="processing-icon">
                  <div className="spinner"></div>
                </div>
                <h3 className="processing-title">Processing your file...</h3>
                <p className="processing-subtitle">
                  {selectedTool?.label} - {selectedFile?.name}
                </p>
                <div className="progress-container">
                  <div className="progress-bar">
                    <div className="progress-fill" style={{ width: `${Math.min(progress, 100)}%` }}></div>
                  </div>
                  <span className="progress-text">{Math.min(Math.round(progress), 100)}%</span>
                </div>
              </div>
            </div>
          )}

          {/* Success/Download Section */}
          {appState === "success" && (
            <div className="success-section fade-in">
              <div className="success-card">
                <div className="success-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <h2 className="success-title">Processing Complete!</h2>
                <p className="success-message">
                  Your file <strong>{outputFileName}</strong> is ready to download.
                </p>
                
                <div className="file-preview">
                  <div className="preview-icon">📄</div>
                  <div className="preview-info">
                    <p className="preview-name">{outputFileName}</p>
                    <p className="preview-size">{selectedFile && formatFileSize(selectedFile.size)}</p>
                  </div>
                </div>

                <a
                  href="#"
                  className="download-btn"
                  onClick={(e) => {
                    e.preventDefault();
                    alert(`Download started: ${outputFileName}\n\nNote: This is a demo. Connect to a PDF processing API for actual functionality.`);
                  }}
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <polyline points="7 10 12 15 17 10" />
                    <line x1="12" y1="15" x2="12" y2="3" />
                  </svg>
                  Download File
                </a>
                
                <button className="another-btn" onClick={handleStartOver}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="12" y1="5" x2="12" y2="19" />
                    <line x1="5" y1="12" x2="19" y2="12" />
                  </svg>
                  Process Another File
                </button>
              </div>
            </div>
          )}
        </main>

        {/* Footer */}
        <footer className="footer">
          <p className="footer-text">
            <span>✓ Free</span>
            <span>•</span>
            <span>✓ Secure</span>
            <span>•</span>
            <span>✓ No Login Required</span>
          </p>
        </footer>
      </div>
    </>
  );
}
