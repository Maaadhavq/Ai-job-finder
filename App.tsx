import React, { useState, useCallback, useRef, useEffect } from 'react';
import { Job } from './types';
import { findJobs } from './services/geminiService';
import JobCard from './components/JobCard';
import { SearchIcon, LoadingSpinner, UploadIcon, XIcon, DocumentIcon, JobSearchIllustration } from './components/icons';

const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      const base64String = (reader.result as string).split(',')[1];
      resolve(base64String);
    };
    reader.onerror = (error) => reject(error);
  });
};

const loadingMessages = [
    "Analyzing your resume...",
    "Identifying your key skills & experience...",
    "Scouring the web for matching roles...",
    "Cross-referencing preferred locations...",
    "Compiling your personalized job list...",
];

const App: React.FC = () => {
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [cities, setCities] = useState<string>('');
  const [jobs, setJobs] = useState<Job[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [loadingMessage, setLoadingMessage] = useState(loadingMessages[0]);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);

  // Fix: Refactored useEffect to correctly handle interval in a browser environment.
  // This avoids using Node.js specific types like `NodeJS.Timeout` and ensures
  // the interval is only set and cleared when isLoading is true.
  useEffect(() => {
    if (isLoading) {
      let i = 0;
      setLoadingMessage(loadingMessages[0]);
      const interval = setInterval(() => {
        i = (i + 1) % loadingMessages.length;
        setLoadingMessage(loadingMessages[i]);
      }, 2500);
      return () => clearInterval(interval);
    }
  }, [isLoading]);
  
  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setResumeFile(file);
      setError(null);
    }
  };

  const handleDragOver = (event: React.DragEvent<HTMLLabelElement>) => {
    event.preventDefault();
  };
  
  const handleDrop = (event: React.DragEvent<HTMLLabelElement>) => {
    event.preventDefault();
    const file = event.dataTransfer.files?.[0];
    if (file) {
        setResumeFile(file);
        setError(null);
    }
  };

  const removeFile = () => {
    setResumeFile(null);
    if(fileInputRef.current) {
        fileInputRef.current.value = "";
    }
  };

  const handleSubmit = useCallback(async () => {
    if (!resumeFile) {
      setError('Please upload your resume to get started.');
      return;
    }
    if (!cities.trim()) {
      setError('Tell us which cities you\'re interested in.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setJobs([]);
    
    // Smooth scroll to results area
    setTimeout(() => {
        resultsRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, 100);

    try {
      const resumeBase64 = await fileToBase64(resumeFile);
      const foundJobs = await findJobs(resumeBase64, resumeFile.type, cities);
      setJobs(foundJobs);
      if (foundJobs.length === 0) {
        setError("Couldn't find any exact matches. Try broadening your city search (e.g., add 'Remote') or updating your resume.");
      }
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : 'An unexpected error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }, [resumeFile, cities]);

  return (
    <div className="min-h-screen bg-dark-bg text-light-text font-sans selection:bg-brand-primary/50">
      <main className="container mx-auto px-4 py-12 md:py-20">
        <header className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight bg-gradient-to-r from-brand-primary via-brand-secondary to-purple-400 text-transparent bg-clip-text">
            Your AI Job Hunter
          </h1>
          <p className="mt-4 text-lg text-medium-text max-w-2xl mx-auto">
            Stop searching, start finding. Upload your resume and let our AI discover opportunities tailored just for you.
          </p>
        </header>

        <div className="max-w-3xl mx-auto bg-dark-card p-8 rounded-xl shadow-2xl border border-dark-border">
          <div className="space-y-6">
            
            <div className="flex flex-col sm:flex-row gap-6">
                <div className="flex-1">
                    <span className="text-sm font-semibold text-medium-text">STEP 1</span>
                    <h2 className="text-xl font-bold text-light-text">Upload Resume</h2>
                </div>
                <div className="sm:w-2/3">
                {resumeFile ? (
                    <div className="flex items-center justify-between bg-gray-800/50 border border-dark-border rounded-lg p-3 transition-all">
                        <div className="flex items-center gap-3">
                            <DocumentIcon className="h-6 w-6 text-brand-primary" />
                            <span className="text-light-text font-medium truncate">{resumeFile.name}</span>
                        </div>
                        <button onClick={removeFile} className="text-medium-text hover:text-light-text p-1 rounded-full hover:bg-gray-700">
                            <XIcon className="h-5 w-5" />
                        </button>
                    </div>
                ) : (
                    <label 
                        htmlFor="resume-upload" 
                        className="relative block w-full border-2 border-dashed border-dark-border rounded-lg p-8 text-center hover:border-brand-primary cursor-pointer transition-colors bg-dark-bg/20"
                        onDragOver={handleDragOver}
                        onDrop={handleDrop}
                    >
                        <UploadIcon className="mx-auto h-10 w-10 text-medium-text" />
                        <span className="mt-2 block text-sm font-semibold text-light-text">
                            Drag & drop or click to upload
                        </span>
                        <span className="mt-1 block text-xs text-medium-text">
                            PDF, DOC, DOCX
                        </span>
                        <input
                            id="resume-upload"
                            ref={fileInputRef}
                            type="file"
                            onChange={handleFileChange}
                            accept=".pdf,.doc,.docx,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                            className="sr-only"
                        />
                    </label>
                )}
                </div>
            </div>
            
            <div className="border-t border-dark-border"></div>

            <div className="flex flex-col sm:flex-row gap-6">
                <div className="flex-1">
                    <span className="text-sm font-semibold text-medium-text">STEP 2</span>
                    <h2 className="text-xl font-bold text-light-text">Enter Cities</h2>
                </div>
                <div className="sm:w-2/3">
                    <input
                        id="cities"
                        type="text"
                        value={cities}
                        onChange={(e) => setCities(e.target.value)}
                        placeholder="e.g., San Francisco, New York, Remote"
                        className="w-full bg-gray-800/50 border border-dark-border rounded-lg p-3 text-light-text focus:ring-2 focus:ring-brand-primary focus:border-brand-primary transition duration-200"
                    />
                </div>
            </div>

          </div>
          <div className="mt-8">
            <button
              onClick={handleSubmit}
              disabled={isLoading}
              className="w-full flex items-center justify-center gap-3 bg-brand-primary text-white font-bold py-3 px-6 rounded-lg hover:bg-brand-secondary transition-all duration-300 disabled:bg-gray-600/50 disabled:cursor-not-allowed shadow-lg hover:shadow-brand-primary/40 transform hover:-translate-y-0.5 disabled:transform-none"
            >
                <SearchIcon className="h-5 w-5" />
                <span>{isLoading ? 'Hunting for Jobs...' : 'Find My Jobs'}</span>
            </button>
          </div>
        </div>

        <div className="mt-16" ref={resultsRef}>
          {isLoading && (
            <div className="text-center flex flex-col items-center gap-4">
              <LoadingSpinner />
              <p className="text-medium-text font-medium">{loadingMessage}</p>
            </div>
          )}

          {error && !isLoading && (
            <div className="text-center bg-yellow-900/30 border border-yellow-700 text-yellow-300 p-6 rounded-lg max-w-3xl mx-auto flex flex-col items-center gap-4">
                <JobSearchIllustration className="h-24 w-24" />
                <p className="font-semibold">Oh, no matches!</p>
                <p className="text-sm">{error}</p>
            </div>
          )}

          {jobs.length > 0 && !isLoading && (
            <div className="space-y-6 max-w-4xl mx-auto">
                <h2 className="text-3xl font-bold text-center mb-8">Here Are Your Top Matches</h2>
              {jobs.map((job, index) => (
                <JobCard 
                  key={`${job.company}-${index}`} 
                  job={job} 
                  style={{ animation: `fadeInUp 0.5s ease-out ${index * 0.1}s forwards` }}
                />
              ))}
            </div>
          )}
        </div>
        
        <footer className="text-center mt-20 text-medium-text text-sm">
            <p>Powered by Google Gemini. Crafted with care.</p>
        </footer>
      </main>
    </div>
  );
};

export default App;
