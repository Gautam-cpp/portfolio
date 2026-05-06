"use client";

import { Document, Page, pdfjs } from 'react-pdf';

pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

export default function ResumeViewer() {
    return (
        <Document file="/resume.pdf" className="flex justify-center w-full">
            <Page 
                pageNumber={1} 
                scale={1.5} 
                renderTextLayer={false} 
                renderAnnotationLayer={false} 
            />
        </Document>
    );
}
