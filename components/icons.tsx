import React from 'react';

export const SearchIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
    />
  </svg>
);

export const LoadingSpinner: React.FC = () => (
    <div className="flex items-center justify-center space-x-2">
        <div className="w-3 h-3 bg-brand-primary rounded-full animate-pulse-slow [animation-delay:-0.3s]"></div>
        <div className="w-3 h-3 bg-brand-primary rounded-full animate-pulse-slow [animation-delay:-0.15s]"></div>
        <div className="w-3 h-3 bg-brand-primary rounded-full animate-pulse-slow"></div>
    </div>
);


export const UploadIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"
    />
  </svg>
);

export const XIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg 
        xmlns="http://www.w3.org/2000/svg" 
        className={className}
        fill="none" 
        viewBox="0 0 24 24" 
        stroke="currentColor" 
        strokeWidth={2}
    >
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
);

export const DocumentIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
    </svg>
);

export const LocationIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
);

export const JobSearchIllustration: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M66.6667 116.667H133.333" stroke="#94A3B8" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M66.6667 83.3333H133.333" stroke="#94A3B8" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M175 58.3333V141.667C175 146.269 171.269 150 166.667 150H33.3333C28.731 150 25 146.269 25 141.667V58.3333C25 53.731 28.731 50 33.3333 50H166.667C171.269 50 175 53.731 175 58.3333Z" stroke="#334155" strokeWidth="8"/>
        <circle cx="141.667" cy="116.667" r="33.3333" fill="#1E293B"/>
        <path d="M159.042 134.042L175 150" stroke="#4F46E5" strokeWidth="8" strokeLinecap="round"/>
        <circle cx="141.667" cy="116.667" r="25" stroke="#4F46E5" strokeWidth="8"/>
    </svg>
);