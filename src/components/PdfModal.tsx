import React, { useEffect, useState } from 'react';
import { X, FileText, Download } from 'lucide-react';
import { Certificate } from '../types';

interface PdfModalProps {
  certificate: Certificate | null;
  onClose: () => void;
}

export const PdfModal: React.FC<PdfModalProps> = ({ certificate, onClose }) => {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [certificate]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && certificate) {
        onClose();
      }
    };
    if (certificate) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [certificate, onClose]);

  if (!certificate) return null;

  const pdfUrl = `/certificates/${encodeURIComponent(certificate.pdfFileName)}`;
  const previewFileName = certificate.pdfFileName.replace(/\.pdf$/i, '.png');
  const previewUrl = `/certificates/previews/${encodeURIComponent(previewFileName)}`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-black/90 backdrop-blur-md"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={certificate.title}
    >
      <div
        className="relative inline-flex items-center justify-center max-w-[92vw] max-h-[90vh] animate-modal-in"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close certificate"
          className="absolute top-3 right-3 z-10 p-2 rounded-full bg-black/70 hover:bg-black/90 text-white border border-white/20 shadow-lg backdrop-blur-sm transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {!imgFailed ? (
          <img
            src={previewUrl}
            alt={certificate.title}
            onError={() => setImgFailed(true)}
            className="max-w-[92vw] max-h-[90vh] w-auto h-auto object-contain rounded-xl shadow-2xl"
          />
        ) : (
          <div className="p-8 rounded-2xl bg-slate-950 border border-slate-800 flex flex-col items-center text-center max-w-sm">
            <FileText className="w-10 h-10 text-slate-300 mb-3" />
            <p className="text-sm text-slate-200 font-medium mb-4">{certificate.title}</p>
            <a
              href={pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-white text-slate-950 hover:bg-slate-200 transition-colors"
            >
              <Download className="w-4 h-4" />
              <span>Open Certificate PDF</span>
            </a>
          </div>
        )}
      </div>
    </div>
  );
};
