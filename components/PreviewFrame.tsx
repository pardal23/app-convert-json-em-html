import React, { useEffect, useRef } from 'react';

interface PreviewFrameProps {
  htmlContent: string;
}

export const PreviewFrame: React.FC<PreviewFrameProps> = ({ htmlContent }) => {
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    const iframe = iframeRef.current;
    if (iframe) {
      // We write to the document directly to ensure scripts and styles load properly
      const doc = iframe.contentDocument || iframe.contentWindow?.document;
      if (doc) {
        doc.open();
        doc.write(htmlContent);
        doc.close();
      }
    }
  }, [htmlContent]);

  if (!htmlContent) {
    return (
      <div className="h-full flex flex-col items-center justify-center text-slate-400 bg-slate-50 rounded-xl border border-slate-200 border-dashed">
        <p>Waiting for valid JSON input...</p>
      </div>
    );
  }

  return (
    <div className="h-full bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="w-full h-full bg-slate-100">
            <iframe
                ref={iframeRef}
                title="Live Preview"
                className="w-full h-full border-none"
                sandbox="allow-scripts allow-popups allow-same-origin"
            />
        </div>
    </div>
  );
};