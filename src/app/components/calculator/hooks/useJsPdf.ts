import { useState, useEffect } from "react";

// Declare window with jspdf property for TypeScript
declare global {
  interface Window {
    jspdf?: {
      jsPDF: new () => {
        internal: { pageSize: { height: number } };
        pages: any[];
        setFontSize: (size: number) => void;
        setFont: (font: string, style: string) => void;
        setTextColor: (r: number, g: number, b: number) => void;
        setFillColor: (r: number, g: number, b: number) => void;
        setDrawColor: (r: number, g: number, b: number) => void;
        rect: (x: number, y: number, w: number, h: number, style: string) => void;
        roundedRect: (x: number, y: number, w: number, h: number, rx: number, ry: number, style: string) => void;
        line: (x1: number, y1: number, x2: number, y2: number) => void;
        text: (text: string | string[], x: number, y: number, options?: any) => any;
        splitTextToSize: (text: string, maxWidth: number) => string[];
        save: (filename: string) => void;
        output: (type: string) => string;
        addPage: () => void;
      };
    };
  }
}

export function useJsPdf() {
  const [jsPdfLoaded, setJsPdfLoaded] = useState(false);
  const [isPdfGenerating, setIsPdfGenerating] = useState(false);

  useEffect(() => {
    // Load jsPDF from CDN
    const script = document.createElement("script");
    script.src = "https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js";
    script.async = true;
    script.onload = () => {
      console.log("jsPDF loaded successfully");
      setJsPdfLoaded(true);
    };
    script.onerror = () => {
      console.error("Failed to load jsPDF from CDN");
      setJsPdfLoaded(true);
    };
    document.head.appendChild(script);

    return () => {
      if (document.head.contains(script)) {
        document.head.removeChild(script);
      }
    };
  }, []);

  return {
    jsPdfLoaded,
    isPdfGenerating,
    setIsPdfGenerating,
  };
}

